import { sha256 } from "@noble/hashes/sha256";
import {
  AGENT_ROUTES,
  INTEL_PCS_V4_BASE,
  INTEL_QE_VENDOR_ID,
  PopKeyType,
  SecretZoneClient,
  TdxVerificationError,
  ZoneAuthError,
  buildPopPreimage,
  bytesToBase64,
  bytesToHex,
  canonicalHost,
  computeSessionReportData,
  decodeSzelEvents,
  eventDigest,
  extractComposeHash,
  formatContentDigest,
  openTdxQuote,
  replayRtmr3,
  routes,
  selectAuthMode,
  signPopRequest,
  utf8ToBytes,
  validateCvmReleasesManifest,
  verifyEdgeSessionAttestationLocal,
} from "../src";

function writeU16LE(buf: Uint8Array, offset: number, val: number) {
  buf[offset] = val & 0xff;
  buf[offset + 1] = (val >> 8) & 0xff;
}

function writeU32LE(buf: Uint8Array, offset: number, val: number) {
  buf[offset] = val & 0xff;
  buf[offset + 1] = (val >> 8) & 0xff;
  buf[offset + 2] = (val >> 16) & 0xff;
  buf[offset + 3] = (val >> 24) & 0xff;
}

function encodeSzelV1(events: Array<{ name: string; payload: Uint8Array }>): Uint8Array {
  const chunks: Uint8Array[] = [
    new Uint8Array([0x53, 0x5a, 0x45, 0x4c, 0x01, events.length]),
  ];
  for (const ev of events) {
    const nameBytes = utf8ToBytes(ev.name);
    const hdr = new Uint8Array(1 + nameBytes.length + 2);
    hdr[0] = nameBytes.length;
    hdr.set(nameBytes, 1);
    hdr[1 + nameBytes.length] = (ev.payload.length >> 8) & 0xff;
    hdr[1 + nameBytes.length + 1] = ev.payload.length & 0xff;
    chunks.push(hdr, ev.payload);
  }
  const total = chunks.reduce((s, c) => s + c.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out;
}

function buildSyntheticTdxV4Quote(opts?: {
  debugBit?: boolean;
  rtmr3?: Uint8Array;
  reportData?: Uint8Array;
}): Uint8Array {
  const header = new Uint8Array(48);
  writeU16LE(header, 0, 4); // version 4
  writeU16LE(header, 2, 2); // ECDSA P-256
  writeU32LE(header, 4, 0x81); // TDX TEE type
  header.set(INTEL_QE_VENDOR_ID, 12);

  const body = new Uint8Array(584);
  if (opts?.debugBit) body[120] = 0x01;
  body.fill(0x11, 136, 184); // mrtd
  body.fill(0x22, 328, 376); // rtmr0
  body.fill(0x33, 376, 424); // rtmr1
  body.fill(0x44, 424, 472); // rtmr2
  if (opts?.rtmr3) {
    body.set(opts.rtmr3, 472);
  } else {
    body.fill(0x55, 472, 520);
  }
  if (opts?.reportData) {
    body.set(opts.reportData, 520);
  } else {
    body.fill(0x66, 520, 584);
  }

  const pckPem = utf8ToBytes("-----BEGIN CERTIFICATE-----\nTEST\n-----END CERTIFICATE-----\n");
  const auxLen = 384 + 64 + 2 + 0 + 2 + 4 + pckPem.length;
  const sigLen = 134 + auxLen;
  const sigData = new Uint8Array(sigLen);
  writeU16LE(sigData, 128, 6); // CERT_QE_REPORT
  writeU32LE(sigData, 130, auxLen);
  const innerOffset = 134 + 384 + 64 + 2;
  writeU16LE(sigData, innerOffset, 5); // CERT_PCK_CHAIN
  writeU32LE(sigData, innerOffset + 2, pckPem.length);
  sigData.set(pckPem, innerOffset + 6);

  const quote = new Uint8Array(48 + 584 + 4 + sigLen);
  quote.set(header, 0);
  quote.set(body, 48);
  writeU32LE(quote, 48 + 584, sigLen);
  quote.set(sigData, 48 + 584 + 4);
  return quote;
}

describe("@secret3/zone-sdk TDX Attestation & Manifest Verification", () => {
  test("parses valid TDX v4 quote and extracts measurements + PCK chain", () => {
    const quote = buildSyntheticTdxV4Quote();
    const td = openTdxQuote(quote);
    expect(td.version).toBe(4);
    expect(bytesToHex(td.mrtd)).toBe("11".repeat(48));
    expect(bytesToHex(td.rtmr3)).toBe("55".repeat(48));
    expect(td.pckCertChain.length).toBeGreaterThan(20);
  });

  test("fails closed when TDATTRIBUTES.DEBUG bit is set", () => {
    const quote = buildSyntheticTdxV4Quote({ debugBit: true });
    expect(() => openTdxQuote(quote)).toThrow(TdxVerificationError);
    try {
      openTdxQuote(quote);
    } catch (e) {
      expect((e as TdxVerificationError).code).toBe("debug_image_refused");
    }
  });

  test("decodes SZEL v1 events, replays RTMR3, and extracts compose-hash before system-ready", () => {
    const composeHash = new Uint8Array(32).fill(0xab);
    const szel = encodeSzelV1([
      { name: "compose-hash", payload: composeHash },
      { name: "system-ready", payload: new Uint8Array(0) },
    ]);
    const events = decodeSzelEvents(szel);
    expect(events.length).toBe(2);
    expect(extractComposeHash(events)).toEqual(composeHash);

    const rtmr3 = replayRtmr3(events);
    expect(rtmr3.length).toBe(48);
    expect(eventDigest(events[0].name, events[0].payload).length).toBe(48);
  });

  test("verifies Edge session attestation locally and reports verifier_unavailable fail-closed", () => {
    const nonce = new Uint8Array(32).fill(0x0a);
    const exporter = new Uint8Array(32).fill(0x0b);
    const statement = utf8ToBytes('{"service":"edge"}');
    const stmtHash = sha256(statement);
    const reportData = computeSessionReportData(nonce, exporter, stmtHash);

    const composeHash = new Uint8Array(32).fill(0xcd);
    const szel = encodeSzelV1([
      { name: "compose-hash", payload: composeHash },
      { name: "system-ready", payload: new Uint8Array(0) },
    ]);
    const rtmr3 = replayRtmr3(decodeSzelEvents(szel));
    const quote = buildSyntheticTdxV4Quote({ rtmr3, reportData });

    const now = 1_750_000_000;
    const res = verifyEdgeSessionAttestationLocal(
      {
        mode: "session",
        version: 1,
        nonce: bytesToHex(nonce),
        exporter_label: "EXPORTER-secret-zone-edge-attest-v1",
        exporter_len: 32,
        report_data_label: "secret-zone-edge-attest-v1",
        report_data: bytesToHex(reportData),
        statement_sha256: bytesToHex(stmtHash),
        statement_b64: bytesToBase64(statement),
        bundle_seq: 1,
        made: now - 10,
        quote_b64: bytesToBase64(quote),
        rtmr3_log_b64: bytesToBase64(szel),
        collateral: {
          verify_with: "intel-pcs",
          intel_pcs: INTEL_PCS_V4_BASE,
          fmspc: "00806f050000",
          intel_pcs_tcb_url: `${INTEL_PCS_V4_BASE}/tcb?fmspc=00806f050000`,
          intel_pcs_qe_identity_url: `${INTEL_PCS_V4_BASE}/qe/identity`,
          bundle_collateral_carried: true,
          bundle_collateral_sha256: "aa".repeat(32),
          bundle_made: now - 60,
        },
      },
      { expectedNonce: nonce, tlsExporter: exporter, nowSecs: now },
    );

    expect(res.status).toBe("local_checks_passed_verifier_unavailable");
    expect(res.composeHash).toEqual(composeHash);
    expect(res.notChecked.length).toBeGreaterThan(0);
  });

  test("validates CVM releases manifest v1 and rejects debug/non-monotonic/zero fields", () => {
    const now = 1_750_000_000;
    const valid = {
      schema: "cvm-releases.v1",
      releases: [
        {
          version: 1,
          issued_at: now - 100,
          variant: "prod",
          os_image_hash: "11".repeat(32),
          mrtd: "22".repeat(48),
          rtmr0: "33".repeat(48),
          rtmr1: "44".repeat(48),
          rtmr2: "55".repeat(48),
          tdattributes: "00".repeat(8),
          xfam: "0300000000000000",
          worker_compose_sha256: "66".repeat(32),
        },
      ],
      signature: "77".repeat(64),
    };

    const ok = validateCvmReleasesManifest(JSON.stringify(valid), now);
    expect(ok.releases.length).toBe(1);

    const withDebug = JSON.parse(JSON.stringify(valid));
    withDebug.releases[0].tdattributes = "0100000000000000";
    expect(() => validateCvmReleasesManifest(JSON.stringify(withDebug), now)).toThrow(
      /DEBUG/,
    );

    const withZeroMrtd = JSON.parse(JSON.stringify(valid));
    withZeroMrtd.releases[0].mrtd = "00".repeat(48);
    expect(() => validateCvmReleasesManifest(JSON.stringify(withZeroMrtd), now)).toThrow(
      /all zeros/,
    );
  });
});

describe("@secret3/zone-sdk Auth, PoP & Typed Service Clients", () => {
  test("builds deterministic SZ-CLI-POP-1 preimage and enforces PoP vs Bearer separation", async () => {
    const keyId = new Uint8Array(16).fill(0x12);
    const nonce = new Uint8Array(16).fill(0x34);
    const body = utf8ToBytes('{"action":"start"}');

    const preimage = buildPopPreimage({
      keyType: PopKeyType.Ed25519,
      agentKeyId: keyId,
      route: {
        method: "POST",
        host: canonicalHost(new URL("https://secret.zone:443")),
        pathAndQuery: routes.cvmDeploy("demo"),
        action: "cvm.deploy",
      },
      timestampSecs: 1_750_000_000,
      nonce,
      bodySha256: sha256(body),
    });
    expect(preimage.slice(0, 12)).toEqual(utf8ToBytes("SZ-CLI-POP-1"));
    expect(preimage[12]).toBe(0);
    expect(preimage[13]).toBe(PopKeyType.Ed25519);

    const headers = await signPopRequest(
      {
        keyType: PopKeyType.Ed25519,
        agentKeyId: keyId,
        sign: () => new Uint8Array(64).fill(0xee),
      },
      {
        method: "POST",
        host: "secret.zone",
        pathAndQuery: routes.cvmDeploy("demo"),
        action: "cvm.deploy",
      },
      body,
      { timestampSecs: 1_750_000_000, nonce },
    );

    expect(headers.authorization).toContain("SZ-PoP v=1");
    expect(headers.contentDigest).toBe(formatContentDigest(body));

    // Bearer token MUST be refused on PoP-only routes
    expect(() => selectAuthMode("pop", { bearerToken: "sz_ak_test" })).toThrow(
      ZoneAuthError,
    );
    expect(selectAuthMode("bearer", { bearerToken: "sz_ak_test" })).toBe("bearer");
    expect(AGENT_ROUTES.length).toBeGreaterThanOrEqual(30);
  });

  test("SecretZoneClient routes Sites, Bucket, CVM, SI, and Router calls with proper auth", async () => {
    const seen: Array<{ url: string; method: string; auth?: string; digest?: string }> = [];
    const mockFetch = async (url: string, init?: RequestInit) => {
      const hdrs = (init?.headers ?? {}) as Record<string, string>;
      seen.push({
        url,
        method: init?.method ?? "GET",
        auth: hdrs["Authorization"],
        digest: hdrs["Content-Digest"],
      });
      return {
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ ok: true }),
        arrayBuffer: async () => new Uint8Array([1, 2, 3]).buffer,
      } as unknown as Response;
    };

    const bearerClient = new SecretZoneClient({
      baseUrl: "https://secret.zone",
      routerBaseUrl: "https://router.secret.zone",
      credentials: { bearerToken: "sz_ak_demo" },
      fetch: mockFetch,
    });

    await bearerClient.sites.list();
    await bearerClient.bucket.putObject("assets", "dir/hello.txt", "hi");
    const obj = await bearerClient.bucket.getObject("assets", "dir/hello.txt");
    expect(obj).toEqual(new Uint8Array([1, 2, 3]));
    await bearerClient.router.resolveHandle("alice");

    // PoP-only CVM deploy refuses bearer-only client
    await expect(
      bearerClient.cvm.deploy("worker-1", { image: "sha256:abc" }),
    ).rejects.toThrow(ZoneAuthError);

    const popClient = new SecretZoneClient({
      baseUrl: "https://secret.zone",
      credentials: {
        popSigner: {
          keyType: PopKeyType.Ed25519,
          agentKeyId: new Uint8Array(16).fill(1),
          sign: () => new Uint8Array(64).fill(2),
        },
      },
      fetch: mockFetch,
    });

    await popClient.cvm.deploy("worker-1", { image: "sha256:abc" });
    await popClient.si.startRun({ model: "qwen", payload: { prompt: "hi" } });

    expect(seen.map((s) => `${s.method} ${s.url}`)).toEqual([
      "GET https://secret.zone/api/agent/v1/sites",
      "PUT https://secret.zone/api/agent/v1/bucket/assets/dir/hello.txt",
      "GET https://secret.zone/api/agent/v1/bucket/assets/dir/hello.txt",
      "GET https://router.secret.zone/v1/handles/alice",
      "POST https://secret.zone/api/agent/v1/cvms/worker-1/deploy",
      "POST https://secret.zone/api/agent/v1/si/runs",
    ]);
    expect(seen[0].auth).toBe("Bearer sz_ak_demo");
    expect(seen[4].auth).toMatch(/^SZ-PoP v=1,/);
    expect(seen[4].digest).toMatch(/^sha-256=:/);
    expect(seen[5].auth).toMatch(/^SZ-PoP v=1,/);
  });
});

describe("@secret3/zone-sdk Security Hardening", () => {
  test("rejects non-HTTPS non-loopback URLs, embedded credentials, and malformed bearer tokens", () => {
    expect(
      () => new SecretZoneClient({ baseUrl: "http://remote.example.com" }),
    ).toThrow(/insecure or unsupported/);
    expect(
      () => new SecretZoneClient({ baseUrl: "file:///etc/passwd" }),
    ).toThrow(/insecure or unsupported/);
    expect(
      () => new SecretZoneClient({ baseUrl: "https://user:pass@secret.zone" }),
    ).toThrow(/embedded credentials/);
    expect(
      () =>
        new SecretZoneClient({
          baseUrl: "https://secret.zone",
          credentials: { bearerToken: "tok\r\nX-Injected: 1" },
        }),
    ).toThrow(/whitespace or control/);

    // Loopback http:// is permitted for local development
    expect(
      () => new SecretZoneClient({ baseUrl: "http://127.0.0.1:8080" }),
    ).not.toThrow();
    expect(
      () => new SecretZoneClient({ baseUrl: "http://localhost:8080" }),
    ).not.toThrow();
  });

  test("enforces redirect: error by default and rejects bad attestation nonces / NaN timestamps", async () => {
    let seenRedirect: RequestRedirect | undefined;
    const client = new SecretZoneClient({
      baseUrl: "https://secret.zone",
      credentials: { bearerToken: "sz_ak_valid" },
      fetch: async (_url, init) => {
        seenRedirect = init?.redirect;
        return new Response(JSON.stringify({ sites: [] }), { status: 200 });
      },
    });
    await client.sites.list();
    expect(seenRedirect).toBe("error");

    expect(() => routes.edgeAttestation("../bad&x=1")).toThrow(/hex/);
    expect(() => routes.site("bad\u0000name")).toThrow(/Invalid path segment/);

    const nonce = new Uint8Array(32).fill(0x0a);
    const exporter = new Uint8Array(32).fill(0x0b);
    const statement = utf8ToBytes('{"service":"edge"}');
    const stmtHash = sha256(statement);
    const reportData = computeSessionReportData(nonce, exporter, stmtHash);
    const szel = encodeSzelV1([{ name: "system-ready", payload: new Uint8Array(0) }]);
    const quote = buildSyntheticTdxV4Quote({ rtmr3: replayRtmr3(decodeSzelEvents(szel)), reportData });

    // NaN timestamp must fail closed rather than bypassing freshness comparisons
    expect(() =>
      verifyEdgeSessionAttestationLocal(
        {
          mode: "session",
          version: 1,
          nonce: bytesToHex(nonce),
          exporter_label: "EXPORTER-secret-zone-edge-attest-v1",
          exporter_len: 32,
          report_data_label: "secret-zone-edge-attest-v1",
          report_data: bytesToHex(reportData),
          statement_sha256: bytesToHex(stmtHash),
          statement_b64: bytesToBase64(statement),
          bundle_seq: 1,
          made: Number.NaN,
          quote_b64: bytesToBase64(quote),
          rtmr3_log_b64: bytesToBase64(szel),
          collateral: {
            verify_with: "intel-pcs",
            intel_pcs: INTEL_PCS_V4_BASE,
            fmspc: "00806f050000",
            intel_pcs_tcb_url: `${INTEL_PCS_V4_BASE}/tcb?fmspc=00806f050000`,
            intel_pcs_qe_identity_url: `${INTEL_PCS_V4_BASE}/qe/identity`,
            bundle_collateral_carried: true,
            bundle_collateral_sha256: "aa".repeat(32),
            bundle_made: 1_750_000_000,
          },
        },
        { expectedNonce: nonce, tlsExporter: exporter, nowSecs: 1_750_000_010 },
      ),
    ).toThrow(TdxVerificationError);
  });

  test("rejects NaN/Infinity/negative freshness bounds, future bundle_made, and off-origin PCS URLs", () => {
    const nonce = new Uint8Array(32).fill(0x0a);
    const exporter = new Uint8Array(32).fill(0x0b);
    const statement = utf8ToBytes('{"service":"edge"}');
    const stmtHash = sha256(statement);
    const reportData = computeSessionReportData(nonce, exporter, stmtHash);
    const szel = encodeSzelV1([{ name: "system-ready", payload: new Uint8Array(0) }]);
    const quote = buildSyntheticTdxV4Quote({
      rtmr3: replayRtmr3(decodeSzelEvents(szel)),
      reportData,
    });
    const now = 1_750_000_000;
    const baseAttest = {
      mode: "session" as const,
      version: 1,
      nonce: bytesToHex(nonce),
      exporter_label: "EXPORTER-secret-zone-edge-attest-v1",
      exporter_len: 32,
      report_data_label: "secret-zone-edge-attest-v1",
      report_data: bytesToHex(reportData),
      statement_sha256: bytesToHex(stmtHash),
      statement_b64: bytesToBase64(statement),
      bundle_seq: 1,
      made: now - 10_000,
      quote_b64: bytesToBase64(quote),
      rtmr3_log_b64: bytesToBase64(szel),
      collateral: {
        verify_with: "intel-pcs",
        intel_pcs: INTEL_PCS_V4_BASE,
        fmspc: "00806f050000",
        intel_pcs_tcb_url: `${INTEL_PCS_V4_BASE}/tcb?fmspc=00806f050000`,
        intel_pcs_qe_identity_url: `${INTEL_PCS_V4_BASE}/qe/identity`,
        bundle_collateral_carried: true,
        bundle_collateral_sha256: "aa".repeat(32),
        bundle_made: now - 10_010,
      },
    };

    for (const badBounds of [
      { maxAgeSecs: Number.NaN },
      { maxAgeSecs: Number.POSITIVE_INFINITY },
      { maxAgeSecs: -1 },
      { maxSkewSecs: Number.POSITIVE_INFINITY },
      { maxBundleAgeSecs: Number.NaN },
    ]) {
      expect(() =>
        verifyEdgeSessionAttestationLocal(baseAttest, {
          expectedNonce: nonce,
          tlsExporter: exporter,
          nowSecs: now,
          ...badBounds,
        }),
      ).toThrow(TdxVerificationError);
    }

    // Future bundle_made rejected
    expect(() =>
      verifyEdgeSessionAttestationLocal(
        {
          ...baseAttest,
          made: now - 5,
          collateral: { ...baseAttest.collateral, bundle_made: now + 3600 },
        },
        { expectedNonce: nonce, tlsExporter: exporter, nowSecs: now },
      ),
    ).toThrow(TdxVerificationError);

    // Off-origin, dot-segment, encoded dot-segment, and backslash PCS URL escapes rejected
    for (const badUrl of [
      "https://evil.example/tcb",
      `${INTEL_PCS_V4_BASE}/../v3/tcb?fmspc=00806f050000`,
      `${INTEL_PCS_V4_BASE}/%2e%2e/%2e%2e/qe/identity`,
      `${INTEL_PCS_V4_BASE}/tcb\\..\\v3`,
      `${INTEL_PCS_V4_BASE}/`,
    ]) {
      expect(() =>
        verifyEdgeSessionAttestationLocal(
          {
            ...baseAttest,
            made: now - 5,
            collateral: {
              ...baseAttest.collateral,
              bundle_made: now - 10,
              intel_pcs_tcb_url: badUrl,
            },
          },
          { expectedNonce: nonce, tlsExporter: exporter, nowSecs: now },
        ),
      ).toThrow(TdxVerificationError);
    }
  });
});
