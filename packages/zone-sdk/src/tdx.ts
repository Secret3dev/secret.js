/**
 * Intel TDX v4/v5 quote parser, dstack V1 RTMR3 event-log replayer, Edge
 * session attestation checker, and CVM release manifest v1 validator.
 *
 * Wire-compatible with `tools/sz` and `secret-quote`. Every policy check fails
 * closed: a `TDATTRIBUTES.DEBUG` quote or a partial check lacking PCK chain
 * and Intel PCS TCB signature verification is never reported as fully passed.
 */

import { sha256 } from "@noble/hashes/sha256";
import { sha384, sha512 } from "@noble/hashes/sha512";
import {
  base64ToBytes,
  bytesToHex,
  concatBytes,
  ctEq,
  isAllZero,
  parseStrictLowerHex,
  utf8ToBytes,
} from "./encoding";

/** Intel SGX/TDX QE vendor UUID (`939a7233-f79c-4ca9-940a-0db3957f0607`). */
export const INTEL_QE_VENDOR_ID = new Uint8Array([
  0x93, 0x9a, 0x72, 0x33, 0xf7, 0x9c, 0x4c, 0xa9,
  0x94, 0x0a, 0x0d, 0xb3, 0x95, 0x7f, 0x06, 0x07,
]);

const HEADER_LEN = 48;
const BODY_V4_LEN = 584;
const BODY_V5_TYPE3_LEN = 648;
const BODY_V5_TYPE4_LEN = 885;
const QE_REPORT_LEN = 384;
const CERT_QE_REPORT = 6;
const CERT_PCK_CHAIN = 5;

const MAX_EVENTS = 64;
const MAX_EVENT_NAME = 64;
const MAX_EVENT_PAYLOAD_TOTAL = 8192;

export const EDGE_SESSION_DOMAIN = utf8ToBytes("secret-zone-edge-attest-v1\0");
export const EDGE_REPORT_DATA_LABEL = "secret-zone-edge-attest-v1";
export const EDGE_EXPORTER_LABEL = "EXPORTER-secret-zone-edge-attest-v1";
export const INTEL_PCS_V4_BASE =
  "https://api.trustedservices.intel.com/tdx/certification/v4";

export const CVM_RELEASES_SCHEMA = "cvm-releases.v1";
export const CVM_RELEASES_DOMAIN = utf8ToBytes("SZ-CVM-RELEASES-V1");
export const CVM_RELEASE_DOMAIN = utf8ToBytes("SZ-CVM-RELEASE-V1");
export const MAX_CVM_MANIFEST_BYTES = 1 << 20;
export const MAX_CVM_RELEASES = 4096;
export const CVM_FUTURE_SKEW_SECS = 300;
export const MAX_SAFE_PROTO_INT = Number.MAX_SAFE_INTEGER;

export class TdxVerificationError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "TdxVerificationError";
  }
}

export interface TdFields {
  readonly version: 4 | 5;
  readonly tdAttributes: Uint8Array;
  readonly xfam: Uint8Array;
  readonly mrtd: Uint8Array;
  readonly rtmr0: Uint8Array;
  readonly rtmr1: Uint8Array;
  readonly rtmr2: Uint8Array;
  readonly rtmr3: Uint8Array;
  readonly reportData: Uint8Array;
  readonly pckCertChain: Uint8Array;
}

export interface RuntimeEvent {
  readonly name: Uint8Array;
  readonly payload: Uint8Array;
}

function readU16LE(buf: Uint8Array, offset: number): number | null {
  if (offset < 0 || offset + 2 > buf.length) return null;
  return buf[offset] | (buf[offset + 1] << 8);
}

function readU32LE(buf: Uint8Array, offset: number): number | null {
  if (offset < 0 || offset + 4 > buf.length) return null;
  return (
    (buf[offset] |
      (buf[offset + 1] << 8) |
      (buf[offset + 2] << 16) |
      (buf[offset + 3] << 24)) >>>
    0
  );
}

function stripZeroTail(quote: Uint8Array): Uint8Array {
  const version = readU16LE(quote, 0);
  let signedEnd: number;
  if (version === 4) {
    signedEnd = HEADER_LEN + BODY_V4_LEN;
  } else if (version === 5) {
    const bodyLen = readU32LE(quote, 50);
    if (bodyLen === null) return quote;
    signedEnd = HEADER_LEN + 6 + bodyLen;
  } else {
    return quote;
  }
  const sigLen = readU32LE(quote, signedEnd);
  if (sigLen === null) return quote;
  const end = signedEnd + 4 + sigLen;
  if (end < quote.length && isAllZero(quote.subarray(end))) {
    return quote.subarray(0, end);
  }
  return quote;
}

/**
 * Parse and enforce structural + TD policy invariants on an Intel TDX v4 or v5
 * ECDSA P-256 quote. Rejects debug TDs (`TDATTRIBUTES.DEBUG` bit 0) and any
 * non-zero policy-disallowed attribute/owner/service-TD fields.
 *
 * Note: This verifies quote layout and TD policy locally; callers requiring
 * cryptographic quote signature and Intel PCS TCB verification must verify the
 * returned `pckCertChain` and quote signature against PCCS / Intel PCS.
 */
export function openTdxQuote(rawQuote: Uint8Array): TdFields {
  const quote = stripZeroTail(rawQuote);
  if (quote.length < HEADER_LEN + 4) {
    throw new TdxVerificationError("quote_invalid", "Quote is too short");
  }
  const version = readU16LE(quote, 0);
  const attKeyType = readU16LE(quote, 2);
  const teeType = readU32LE(quote, 4);
  if (
    attKeyType !== 2 ||
    teeType !== 0x81 ||
    !ctEq(quote.subarray(12, 28), INTEL_QE_VENDOR_ID)
  ) {
    throw new TdxVerificationError(
      "quote_invalid",
      "Quote is not a TDX ECDSA P-256 quote from Intel's QE",
    );
  }

  let bodyAt: number;
  let bodyLen: number;
  let servtd = false;
  let type4 = false;

  if (version === 4) {
    bodyAt = HEADER_LEN;
    bodyLen = BODY_V4_LEN;
  } else if (version === 5) {
    const bodyType = readU16LE(quote, 48);
    const declaredLen = readU32LE(quote, 50);
    if (bodyType === 2 && declaredLen === BODY_V4_LEN) {
      bodyAt = HEADER_LEN + 6;
      bodyLen = BODY_V4_LEN;
    } else if (bodyType === 3 && declaredLen === BODY_V5_TYPE3_LEN) {
      bodyAt = HEADER_LEN + 6;
      bodyLen = BODY_V5_TYPE3_LEN;
      servtd = true;
    } else if (bodyType === 4 && declaredLen === BODY_V5_TYPE4_LEN) {
      bodyAt = HEADER_LEN + 6;
      bodyLen = BODY_V5_TYPE4_LEN;
      servtd = true;
      type4 = true;
    } else {
      throw new TdxVerificationError(
        "quote_invalid",
        "Quote has an unsupported v5 body type or length",
      );
    }
  } else {
    throw new TdxVerificationError(
      "quote_invalid",
      "Quote version must be 4 or 5",
    );
  }

  const signedEnd = bodyAt + bodyLen;
  const sigLen = readU32LE(quote, signedEnd);
  if (sigLen === null) {
    throw new TdxVerificationError("quote_invalid", "Quote is truncated");
  }
  const sigAt = signedEnd + 4;
  if (sigAt + sigLen !== quote.length || sigLen < 64 + 64 + 2 + 4) {
    throw new TdxVerificationError(
      "quote_invalid",
      "Quote signature data length mismatch",
    );
  }
  const sigData = quote.subarray(sigAt, sigAt + sigLen);

  const certType = readU16LE(sigData, 128);
  const certSize = readU32LE(sigData, 130);
  if (certType !== CERT_QE_REPORT || certSize === null || 134 + certSize !== sigData.length) {
    throw new TdxVerificationError(
      "quote_invalid",
      "Certification data is not a QE report",
    );
  }
  const aux = sigData.subarray(134);
  if (aux.length < QE_REPORT_LEN + 64 + 2) {
    throw new TdxVerificationError("quote_invalid", "QE report is truncated");
  }
  let at = QE_REPORT_LEN + 64;
  const authLen = readU16LE(aux, at)!;
  at += 2;
  if (aux.length < at + authLen + 2 + 4) {
    throw new TdxVerificationError("quote_invalid", "QE auth data is truncated");
  }
  at += authLen;
  const innerType = readU16LE(aux, at);
  const innerSize = readU32LE(aux, at + 2);
  if (
    innerType !== CERT_PCK_CHAIN ||
    innerSize === null ||
    innerSize === 0 ||
    at + 6 + innerSize !== aux.length
  ) {
    throw new TdxVerificationError(
      "quote_invalid",
      "PCK certification data is malformed",
    );
  }

  const body = quote.subarray(bodyAt, signedEnd);
  const tdAttributes = body.slice(120, 128);
  if ((tdAttributes[0] & 1) !== 0) {
    throw new TdxVerificationError(
      "debug_image_refused",
      "TDATTRIBUTES.DEBUG bit is set",
    );
  }
  if (tdAttributes[0] !== 0) {
    throw new TdxVerificationError(
      "quote_invalid",
      "TDATTRIBUTES sets policy-disallowed bits",
    );
  }
  if (
    !isAllZero(body.subarray(112, 120)) ||
    !isAllZero(body.subarray(232, 280)) ||
    !isAllZero(body.subarray(280, 328))
  ) {
    throw new TdxVerificationError(
      "quote_invalid",
      "Non-zero SEAMATTRIBUTES, MROWNER, or MROWNERCONFIG",
    );
  }
  if (servtd && !isAllZero(body.subarray(600, 648))) {
    throw new TdxVerificationError("quote_invalid", "Non-zero MRSERVICETD");
  }
  if (
    type4 &&
    (body[648] !== 0 ||
      !isAllZero(body.subarray(681, 785)) ||
      !isAllZero(body.subarray(829, 885)))
  ) {
    throw new TdxVerificationError(
      "quote_invalid",
      "Non-zero type-4 service-TD fields",
    );
  }

  return {
    version,
    tdAttributes,
    xfam: body.slice(128, 136),
    mrtd: body.slice(136, 184),
    rtmr0: body.slice(328, 376),
    rtmr1: body.slice(376, 424),
    rtmr2: body.slice(424, 472),
    rtmr3: body.slice(472, 520),
    reportData: body.slice(520, 584),
    pckCertChain: aux.slice(at + 6, at + 6 + innerSize),
  };
}

/** Decode a `SZEL` v1 runtime event list. */
export function decodeSzelEvents(bytes: Uint8Array): RuntimeEvent[] {
  const fail = () =>
    new TdxVerificationError(
      "quote_invalid",
      "Event log is not a valid SZEL v1 list within bounds",
    );
  if (
    bytes.length < 6 ||
    bytes[0] !== 0x53 ||
    bytes[1] !== 0x5a ||
    bytes[2] !== 0x45 ||
    bytes[3] !== 0x4c ||
    bytes[4] !== 1
  ) {
    throw fail();
  }
  const count = bytes[5];
  if (count > MAX_EVENTS) throw fail();

  let offset = 6;
  let totalPayload = 0;
  const events: RuntimeEvent[] = [];
  for (let i = 0; i < count; i++) {
    if (offset >= bytes.length) throw fail();
    const nameLen = bytes[offset++];
    if (nameLen > MAX_EVENT_NAME || offset + nameLen + 2 > bytes.length) {
      throw fail();
    }
    const name = bytes.slice(offset, offset + nameLen);
    offset += nameLen;
    const payloadLen = (bytes[offset] << 8) | bytes[offset + 1];
    offset += 2;
    if (offset + payloadLen > bytes.length) throw fail();
    totalPayload += payloadLen;
    if (totalPayload > MAX_EVENT_PAYLOAD_TOTAL) throw fail();
    const payload = bytes.slice(offset, offset + payloadLen);
    offset += payloadLen;
    events.push({ name, payload });
  }
  if (offset !== bytes.length) throw fail();
  return events;
}

/** dstack V1 event digest: `SHA-384(01 00 00 08 || ":" || name || ":" || payload)`. */
export function eventDigest(name: Uint8Array, payload: Uint8Array): Uint8Array {
  const prefix = new Uint8Array([0x01, 0x00, 0x00, 0x08, 0x3a]);
  const colon = new Uint8Array([0x3a]);
  return sha384(concatBytes(prefix, name, colon, payload));
}

/** Replay RTMR3 from zero over an ordered list of runtime events. */
export function replayRtmr3(events: ReadonlyArray<RuntimeEvent>): Uint8Array {
  let acc: Uint8Array = new Uint8Array(48);
  for (const ev of events) {
    const dig = eventDigest(ev.name, ev.payload);
    acc = sha384(concatBytes(acc, dig));
  }
  return acc;
}

const SYSTEM_READY_BYTES = utf8ToBytes("system-ready");
const COMPOSE_HASH_BYTES = utf8ToBytes("compose-hash");

/** First 32-byte `compose-hash` event payload occurring before `system-ready`. */
export function extractComposeHash(
  events: ReadonlyArray<RuntimeEvent>,
): Uint8Array | null {
  for (const ev of events) {
    if (ctEq(ev.name, SYSTEM_READY_BYTES)) return null;
    if (ctEq(ev.name, COMPOSE_HASH_BYTES)) {
      return ev.payload.length === 32 ? ev.payload : null;
    }
  }
  return null;
}

/**
 * Compute Edge session `REPORTDATA`:
 * `SHA-512("secret-zone-edge-attest-v1\0" || nonce(32) || exporter(32) || statement_sha256(32))`.
 */
export function computeSessionReportData(
  nonce: Uint8Array,
  exporter: Uint8Array,
  statementSha256: Uint8Array,
): Uint8Array {
  if (nonce.length !== 32 || exporter.length !== 32 || statementSha256.length !== 32) {
    throw new TdxVerificationError(
      "invalid_input",
      "nonce, exporter, and statementSha256 must each be 32 bytes",
    );
  }
  return sha512(concatBytes(EDGE_SESSION_DOMAIN, nonce, exporter, statementSha256));
}

export interface EdgeSessionCollateral {
  verify_with: string;
  intel_pcs: string;
  fmspc: string;
  intel_pcs_tcb_url: string;
  intel_pcs_qe_identity_url: string;
  bundle_collateral_carried: boolean;
  bundle_collateral_sha256: string;
  bundle_made: number;
}

export interface EdgeSessionAttestation {
  mode: "session" | "discovery";
  version: number;
  nonce: string;
  exporter_label: string;
  exporter_len: number;
  report_data_label: string;
  report_data: string;
  statement_sha256: string;
  statement_b64: string;
  bundle_seq: number;
  made: number;
  quote_b64: string;
  rtmr3_log_b64: string;
  collateral: EdgeSessionCollateral;
}

export interface EdgeSessionCheckOptions {
  readonly expectedNonce: Uint8Array;
  readonly tlsExporter: Uint8Array;
  readonly nowSecs?: number;
  readonly maxAgeSecs?: number;
  readonly maxSkewSecs?: number;
  readonly maxBundleAgeSecs?: number;
}

export interface EdgeSessionLocalCheckResult {
  readonly status: "local_checks_passed_verifier_unavailable";
  readonly td: TdFields;
  readonly events: RuntimeEvent[];
  readonly composeHash: Uint8Array | null;
  readonly notChecked: ReadonlyArray<string>;
}

/**
 * Perform all local structural, binding, freshness, and RTMR3 replay checks on
 * an Edge session attestation response (`GET /secret-zone-1/attestation`).
 * Fails closed: because browser/Node clients without Intel PCS verification
 * cannot validate the quote signature and PCK/TCB chain locally, a successful
 * local check explicitly returns `local_checks_passed_verifier_unavailable`
 * listing the remaining remote checks.
 */
export function verifyEdgeSessionAttestationLocal(
  attest: EdgeSessionAttestation,
  options: EdgeSessionCheckOptions,
): EdgeSessionLocalCheckResult {
  if (attest.mode !== "session") {
    throw new TdxVerificationError(
      "static_mode_refused",
      `Expected mode="session", got "${attest.mode}"`,
    );
  }
  if (attest.version !== 1) {
    throw new TdxVerificationError("attest_invalid", "Unsupported attestation version");
  }
  if (
    attest.exporter_label !== EDGE_EXPORTER_LABEL ||
    attest.exporter_len !== 32 ||
    attest.report_data_label !== EDGE_REPORT_DATA_LABEL
  ) {
    throw new TdxVerificationError(
      "attest_invalid",
      "Exporter or report_data labels do not match session contract",
    );
  }

  const nonceBytes = parseStrictLowerHex(attest.nonce, 32);
  if (!nonceBytes || !ctEq(nonceBytes, options.expectedNonce)) {
    throw new TdxVerificationError("nonce_mismatch", "Session nonce mismatch");
  }

  const statementBytes = base64ToBytes(attest.statement_b64);
  const computedStmtHash = sha256(statementBytes);
  const declaredStmtHash = parseStrictLowerHex(attest.statement_sha256, 32);
  if (!declaredStmtHash || !ctEq(computedStmtHash, declaredStmtHash)) {
    throw new TdxVerificationError(
      "statement_hash_mismatch",
      "statement_sha256 does not match SHA-256(statement_b64)",
    );
  }

  const expectedReportData = computeSessionReportData(
    options.expectedNonce,
    options.tlsExporter,
    computedStmtHash,
  );
  const declaredReportData = parseStrictLowerHex(attest.report_data, 64);
  if (!declaredReportData || !ctEq(declaredReportData, expectedReportData)) {
    throw new TdxVerificationError(
      "report_data_mismatch",
      "Declared report_data does not match session binding",
    );
  }

  const quoteBytes = base64ToBytes(attest.quote_b64);
  const td = openTdxQuote(quoteBytes);
  if (!ctEq(td.reportData, expectedReportData)) {
    throw new TdxVerificationError(
      "report_data_mismatch",
      "Quote REPORTDATA does not match session binding",
    );
  }

  const eventBytes = base64ToBytes(attest.rtmr3_log_b64);
  const events = decodeSzelEvents(eventBytes);
  const replayed = replayRtmr3(events);
  if (!ctEq(replayed, td.rtmr3)) {
    throw new TdxVerificationError(
      "rtmr3_mismatch",
      "Replayed RTMR3 does not match quote RTMR3",
    );
  }

  if (!attest.collateral || typeof attest.collateral !== "object") {
    throw new TdxVerificationError(
      "collateral_invalid",
      "Attestation collateral object is missing",
    );
  }
  if (attest.collateral.intel_pcs !== INTEL_PCS_V4_BASE) {
    throw new TdxVerificationError(
      "collateral_invalid",
      "Collateral intel_pcs base URL does not match pinned Intel PCS v4 URL",
    );
  }
  const validatePcsSubUrl = (raw: unknown): boolean => {
    if (typeof raw !== "string" || raw.length === 0) return false;
    if (/[\x00-\x20\x7f\\]/.test(raw)) return false;
    if (/(?:^|\/)(?:\.|%2e){1,2}(?:\/|\?|#|$)/i.test(raw)) return false;
    let parsed: URL;
    try {
      parsed = new URL(raw);
    } catch {
      return false;
    }
    if (parsed.protocol !== "https:") return false;
    if (parsed.host !== "api.trustedservices.intel.com") return false;
    if (parsed.username || parsed.password) return false;
    if (!parsed.pathname.startsWith("/tdx/certification/v4/")) return false;
    if (parsed.pathname.length <= "/tdx/certification/v4/".length) return false;
    return true;
  };
  if (
    !validatePcsSubUrl(attest.collateral.intel_pcs_tcb_url) ||
    !validatePcsSubUrl(attest.collateral.intel_pcs_qe_identity_url)
  ) {
    throw new TdxVerificationError(
      "collateral_invalid",
      "Collateral TCB and QE identity URLs must stay under pinned Intel PCS v4 base",
    );
  }

  const now = options.nowSecs ?? Math.floor(Date.now() / 1000);
  const maxAge = options.maxAgeSecs ?? 300;
  const maxSkew = options.maxSkewSecs ?? 60;
  const maxBundleAge = options.maxBundleAgeSecs ?? 3600;
  if (
    !Number.isSafeInteger(now) ||
    now <= 0 ||
    !Number.isSafeInteger(attest.made) ||
    attest.made <= 0 ||
    !Number.isSafeInteger(attest.collateral.bundle_made) ||
    attest.collateral.bundle_made <= 0
  ) {
    throw new TdxVerificationError(
      "attest_invalid",
      "Attestation and collateral timestamps must be positive safe integers",
    );
  }
  if (
    !Number.isSafeInteger(maxAge) ||
    maxAge < 0 ||
    !Number.isSafeInteger(maxSkew) ||
    maxSkew < 0 ||
    !Number.isSafeInteger(maxBundleAge) ||
    maxBundleAge < 0
  ) {
    throw new TdxVerificationError(
      "invalid_input",
      "Freshness bounds (maxAgeSecs, maxSkewSecs, maxBundleAgeSecs) must be non-negative safe integers",
    );
  }
  if (attest.made > now + maxSkew) {
    throw new TdxVerificationError("future_attestation", "Attestation timestamp is in the future");
  }
  if (attest.collateral.bundle_made > now + maxSkew) {
    throw new TdxVerificationError("future_bundle", "Collateral bundle timestamp is in the future");
  }
  if (now - attest.made > maxAge) {
    throw new TdxVerificationError("stale_attestation", "Attestation timestamp exceeds maxAgeSecs");
  }
  if (attest.made - attest.collateral.bundle_made > maxBundleAge) {
    throw new TdxVerificationError("stale_bundle", "Collateral bundle exceeds maxBundleAgeSecs");
  }

  return {
    status: "local_checks_passed_verifier_unavailable",
    td,
    events,
    composeHash: extractComposeHash(events),
    notChecked: [
      "quote signature, PCK chain and TCB status against Intel PCS collateral",
    ],
  };
}

export interface CvmReleaseEntry {
  readonly version: number;
  readonly issued_at: number;
  readonly variant: "prod" | "debug";
  readonly os_image_hash: string;
  readonly mrtd: string;
  readonly rtmr0: string;
  readonly rtmr1: string;
  readonly rtmr2: string;
  readonly tdattributes: string;
  readonly xfam: string;
  readonly worker_compose_sha256: string;
}

export interface CvmReleasesManifest {
  readonly schema: "cvm-releases.v1";
  readonly releases: ReadonlyArray<CvmReleaseEntry>;
  readonly signature: string;
}

const TOP_MANIFEST_KEYS = new Set(["schema", "releases", "signature"]);
const RELEASE_ENTRY_KEYS = new Set([
  "version",
  "issued_at",
  "variant",
  "os_image_hash",
  "mrtd",
  "rtmr0",
  "rtmr1",
  "rtmr2",
  "tdattributes",
  "xfam",
  "worker_compose_sha256",
]);

function checkMeasurementHex(
  field: string,
  val: unknown,
  byteLen: number,
  forbidZero: boolean,
): Uint8Array {
  if (typeof val !== "string") {
    throw new TdxVerificationError("wrong_type", `${field} must be a string`);
  }
  const bytes = parseStrictLowerHex(val, byteLen);
  if (!bytes) {
    throw new TdxVerificationError(
      "bad_hex",
      `${field} must be ${byteLen * 2} lowercase hex characters`,
    );
  }
  if (forbidZero && isAllZero(bytes)) {
    throw new TdxVerificationError(
      "zero_measurement",
      `${field} must not be all zeros`,
    );
  }
  return bytes;
}

/**
 * Validate structural, monotonicity, hex, and TD policy invariants on a
 * `cvm-releases.v1` manifest JSON string (matching `tools/sz/src/cvm_verify.rs`).
 */
export function validateCvmReleasesManifest(
  manifestJson: string,
  nowSecs?: number,
): CvmReleasesManifest {
  const rawBytes = utf8ToBytes(manifestJson);
  if (rawBytes.length > MAX_CVM_MANIFEST_BYTES) {
    throw new TdxVerificationError("manifest_too_large", "Manifest exceeds 1 MiB limit");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(manifestJson);
  } catch {
    throw new TdxVerificationError("manifest_not_json", "Manifest is not valid JSON");
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new TdxVerificationError("manifest_not_object", "Manifest root must be a JSON object");
  }
  const obj = parsed as Record<string, unknown>;
  for (const key of Object.keys(obj)) {
    if (!TOP_MANIFEST_KEYS.has(key)) {
      throw new TdxVerificationError("unknown_field", `Unknown manifest field: ${key}`);
    }
  }
  for (const req of TOP_MANIFEST_KEYS) {
    if (!(req in obj)) {
      throw new TdxVerificationError("missing_field", `Missing manifest field: ${req}`);
    }
  }
  if (obj.schema !== CVM_RELEASES_SCHEMA) {
    throw new TdxVerificationError("bad_schema", `Unsupported schema: ${String(obj.schema)}`);
  }
  if (!Array.isArray(obj.releases) || obj.releases.length === 0) {
    throw new TdxVerificationError("no_releases", "Manifest must contain at least one release");
  }
  if (obj.releases.length > MAX_CVM_RELEASES) {
    throw new TdxVerificationError("too_many_releases", "Manifest exceeds release count limit");
  }
  checkMeasurementHex("signature", obj.signature, 64, true);

  let prevVersion = -1;
  let prevIssuedAt = -1;
  const seenMeasurements = new Set<string>();
  const now = nowSecs ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(now) || now <= 0) {
    throw new TdxVerificationError("bad_integer", "Verification timestamp must be a positive safe integer");
  }

  for (const entry of obj.releases) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new TdxVerificationError("wrong_type", "Release entry must be a JSON object");
    }
    const rel = entry as Record<string, unknown>;
    for (const key of Object.keys(rel)) {
      if (!RELEASE_ENTRY_KEYS.has(key)) {
        throw new TdxVerificationError("unknown_field", `Unknown release field: ${key}`);
      }
    }
    for (const req of RELEASE_ENTRY_KEYS) {
      if (!(req in rel)) {
        throw new TdxVerificationError("missing_field", `Missing release field: ${req}`);
      }
    }
    if (
      typeof rel.version !== "number" ||
      !Number.isSafeInteger(rel.version) ||
      rel.version <= 0
    ) {
      throw new TdxVerificationError("bad_integer", "Release version must be a positive safe integer");
    }
    if (
      typeof rel.issued_at !== "number" ||
      !Number.isSafeInteger(rel.issued_at) ||
      rel.issued_at <= 0
    ) {
      throw new TdxVerificationError("bad_integer", "Release issued_at must be a positive safe integer");
    }
    if (rel.version <= prevVersion) {
      throw new TdxVerificationError(
        "non_monotonic_version",
        "Release versions must be strictly increasing",
      );
    }
    if (rel.issued_at < prevIssuedAt) {
      throw new TdxVerificationError(
        "non_monotonic_issued_at",
        "Release issued_at timestamps must be monotonic",
      );
    }
    if (rel.issued_at > now + CVM_FUTURE_SKEW_SECS) {
      throw new TdxVerificationError(
        "future_release",
        "Release issued_at exceeds allowed future skew",
      );
    }
    if (rel.variant !== "prod" && rel.variant !== "debug") {
      throw new TdxVerificationError("bad_variant", `Invalid release variant: ${String(rel.variant)}`);
    }

    checkMeasurementHex("os_image_hash", rel.os_image_hash, 32, true);
    checkMeasurementHex("mrtd", rel.mrtd, 48, true);
    checkMeasurementHex("rtmr0", rel.rtmr0, 48, true);
    checkMeasurementHex("rtmr1", rel.rtmr1, 48, true);
    checkMeasurementHex("rtmr2", rel.rtmr2, 48, true);
    const tdAttr = checkMeasurementHex("tdattributes", rel.tdattributes, 8, false);
    if ((tdAttr[0] & 1) !== 0) {
      throw new TdxVerificationError(
        "tdattributes_debug",
        "Release tdattributes sets the DEBUG bit",
      );
    }
    checkMeasurementHex("xfam", rel.xfam, 8, false);
    checkMeasurementHex("worker_compose_sha256", rel.worker_compose_sha256, 32, true);

    const fingerprint = [
      rel.mrtd,
      rel.rtmr0,
      rel.rtmr1,
      rel.rtmr2,
      rel.tdattributes,
      rel.xfam,
      rel.worker_compose_sha256,
    ].join(":");
    if (seenMeasurements.has(fingerprint)) {
      throw new TdxVerificationError(
        "duplicate_measurement",
        "Duplicate measurement tuple in manifest",
      );
    }
    seenMeasurements.add(fingerprint);
    prevVersion = rel.version;
    prevIssuedAt = rel.issued_at;
  }

  return parsed as CvmReleasesManifest;
}

/** Convenience helper to format a `TdFields` struct into lowercase hex strings. */
export function formatTdFieldsHex(td: TdFields): Record<string, string> {
  return {
    mrtd: bytesToHex(td.mrtd),
    rtmr0: bytesToHex(td.rtmr0),
    rtmr1: bytesToHex(td.rtmr1),
    rtmr2: bytesToHex(td.rtmr2),
    rtmr3: bytesToHex(td.rtmr3),
    tdAttributes: bytesToHex(td.tdAttributes),
    xfam: bytesToHex(td.xfam),
    reportData: bytesToHex(td.reportData),
  };
}
