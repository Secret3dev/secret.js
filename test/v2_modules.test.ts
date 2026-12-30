import { serializeSignDoc } from "@cosmjs/amino";
import * as crypto from "crypto";
import * as fs from "fs";
import * as path from "path";
import {
  CheckpointQuerier,
  MsgProposeKmsCommittee,
  HostQuerier,
  LegacyunwrapQuerier,
  Mldsa65PubKey,
  MsgAcquireWriter,
  MsgBindProgram,
  MsgClaimLegacyUnwrap,
  MsgConfigureLegacyUnwrap,
  MsgPauseLegacyUnwrap,
  MsgCloseAndBurnLegacyUnwrap,
  MsgRegisterHost,
  MsgRegistry,
  MsgSetComputeLivenessWindow,
  MsgSetSeatBurnAmount,
  MsgUpdateCheckpointParams,
  MsgUpsertPcsCert,
  MsgWrap,
  PccsQuerier,
  ProgramQuerier,
  SecretNetworkClient,
  V2MsgRegistryEntries,
  VaultQuerier,
} from "../src";
import { Program } from "../src/protobuf/secret/program/program";
import { HeaderMMRState } from "../src/protobuf/secret/checkpoint/checkpoint";
import * as v2Subpath from "../src/v2";

const PROTO_DIR = path.resolve(__dirname, "..", "proto");

describe("Secret Network v2.0 Descriptor & Generated SDK", () => {
  test("proto/secret-v2.0.pb matches pinned SHA-256 checksum", () => {
    const pb = fs.readFileSync(path.join(PROTO_DIR, "secret-v2.0.pb"));
    const shaLine = fs
      .readFileSync(path.join(PROTO_DIR, "secret-v2.0.pb.sha256"), "utf8")
      .trim();
    const expectedHash = shaLine.split(/\s+/)[0];
    const actualHash = crypto.createHash("sha256").update(pb).digest("hex");
    expect(actualHash).toBe(expectedHash);
  });

  test("every v2.0 Msg in secret-v2.0.manifest.json is registered in MsgRegistry", () => {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(PROTO_DIR, "secret-v2.0.manifest.json"), "utf8"),
    ) as { msgs: Array<{ type_url: string }> };

    const v2Prefixes = [
      "/secret.checkpoint.",
      "/secret.host.",
      "/secret.legacyunwrap.",
      "/secret.pccs.",
      "/secret.program.",
      "/secret.vault.",
    ];
    const expectedUrls = manifest.msgs
      .map((m) => m.type_url)
      .filter((u) => v2Prefixes.some((p) => u.startsWith(p)))
      .sort();

    expect(expectedUrls.length).toBe(79);
    expect(V2MsgRegistryEntries.length).toBe(79);

    for (const url of expectedUrls) {
      const decoder = MsgRegistry.get(url);
      expect(decoder).toBeDefined();
      expect(typeof decoder?.decode).toBe("function");
    }
  });

  test("v2.0 Msg classes encode/decode protobuf round-trips and emit exact Amino types", async () => {
    const samples = [
      {
        msg: new MsgAcquireWriter({
          signer: "secret1writer",
          program_id: "prog-1",
          pubkey: new Uint8Array(32).fill(1),
          endpoint: "https://td.example.invalid",
          quote: new Uint8Array([0x04, 0x00]),
          compute_sig: new Uint8Array(64).fill(2),
          seat_id: "seat-1",
          rtmr3_events: [],
          expected_epoch: "1",
        }),
        typeUrl: "/secret.checkpoint.MsgAcquireWriter",
        aminoType: "secret.checkpoint.MsgAcquireWriter",
        checkField: (d: any) => expect(d.program_id).toBe("prog-1"),
      },
      {
        msg: new MsgUpdateCheckpointParams({
          authority: "secret1gov",
          max_vote_extension_bytes: "65536",
          min_vote_extension_bytes: "0",
        }),
        typeUrl: "/secret.checkpoint.MsgUpdateParams",
        aminoType: "secret.checkpoint.MsgUpdateParams",
        checkField: (d: any) => expect(d.authority).toBe("secret1gov"),
      },
      {
        msg: new MsgRegisterHost({
          operator: "secret1host",
          pubkey: new Uint8Array(32).fill(3),
          endpoints: ["https://host.example.invalid"],
          website: "https://host.example.invalid",
          enc_pubkey: new Uint8Array(32).fill(4),
          platform_claim: new Uint8Array([9, 8, 7]),
        }),
        typeUrl: "/secret.host.MsgRegisterHost",
        aminoType: "secret.host.MsgRegisterHost",
        checkField: (d: any) => expect(d.operator).toBe("secret1host"),
      },
      {
        msg: new MsgSetSeatBurnAmount({
          authority: "secret1gov",
          seat_burn_amount: "2000000000000",
        }),
        typeUrl: "/secret.host.MsgSetSeatBurnAmount",
        aminoType: "secret.host.MsgSetSeatBurnAmount",
        checkField: (d: any) => expect(d.seat_burn_amount).toBe("2000000000000"),
      },
      {
        msg: new MsgSetComputeLivenessWindow({
          authority: "secret1gov",
          compute_liveness_window: "300",
        }),
        typeUrl: "/secret.host.MsgSetComputeLivenessWindow",
        aminoType: "secret.host.MsgSetComputeLivenessWindow",
        checkField: (d: any) => expect(d.compute_liveness_window).toBe("300"),
      },
      {
        msg: new MsgClaimLegacyUnwrap({
          submitter: "secret1user",
          voucher: {
            chain_id: "secret-4",
            halt_height: "24000000",
            contract: "secret1contract",
            recipient: "secret1user",
            denom: "uscrt",
            amount: "1000000",
          },
          tdx_signature: new Uint8Array(64).fill(0xaa),
          user_consent_pubkey: new Uint8Array(0),
          user_consent_sig: new Uint8Array(0),
        }),
        typeUrl: "/secret.legacyunwrap.MsgClaimLegacyUnwrap",
        aminoType: "secret.legacyunwrap.MsgClaimLegacyUnwrap",
        checkField: (d: any) => {
          expect(d.submitter).toBe("secret1user");
          expect(d.voucher?.denom).toBe("uscrt");
        },
      },
      {
        msg: new MsgConfigureLegacyUnwrap({
          authority: "secret1gov",
          tdx_signer_pubkey: new Uint8Array(1952).fill(0x11),
          enabled: true,
          emergency_pauser: "secret1pauser",
          hourly_rate_limits: [{ denom: "uscrt", limit: "1000000000" }],
        }),
        typeUrl: "/secret.legacyunwrap.MsgConfigureLegacyUnwrap",
        aminoType: "secret.legacyunwrap.MsgConfigureLegacyUnwrap",
        checkField: (d: any) => expect(d.enabled).toBe(true),
      },
      {
        msg: new MsgPauseLegacyUnwrap({ signer: "secret1pauser" }),
        typeUrl: "/secret.legacyunwrap.MsgPauseLegacyUnwrap",
        aminoType: "secret.legacyunwrap.MsgPauseLegacyUnwrap",
        checkField: (d: any) => expect(d.signer).toBe("secret1pauser"),
      },
      {
        msg: new MsgCloseAndBurnLegacyUnwrap({ authority: "secret1gov" }),
        typeUrl: "/secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap",
        aminoType: "secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap",
        checkField: (d: any) => expect(d.authority).toBe("secret1gov"),
      },
      {
        msg: new MsgUpsertPcsCert({
          signer: "secret1pccs",
          der: new Uint8Array([0x30, 0x82, 0x01, 0x02]),
        }),
        typeUrl: "/secret.pccs.MsgUpsertPcsCert",
        aminoType: "secret.pccs.MsgUpsertPcsCert",
        checkField: (d: any) => expect(d.signer).toBe("secret1pccs"),
      },
      {
        msg: new MsgBindProgram({
          authority: "secret1gov",
          program_id: "prog-1",
          class: "core",
          versions: [],
          allowed_denoms: ["uscrt"],
          kms_policy_hash: new Uint8Array(32).fill(5),
          machines: [],
          pins: [],
          seat_id: "seat-1",
        }),
        typeUrl: "/secret.program.MsgBindProgram",
        aminoType: "secret.program.MsgBindProgram",
        checkField: (d: any) => expect(d.program_id).toBe("prog-1"),
      },
      {
        msg: new MsgProposeKmsCommittee({
          authority: "secret1gov",
          t: 2,
          n: 3,
          op: "rotate",
          root_pubkey: new Uint8Array(32).fill(0x55),
          members: [],
          threat_sentence: "committee rotation",
          keygen_transcript: new Uint8Array([1, 2, 3]),
          member_self_sigs: [],
          initial_ek_epoch: "1",
          kms_version: 2,
          max_vendor_shares: 3,
          distrust: true,
        }),
        typeUrl: "/secret.program.MsgProposeKmsCommittee",
        aminoType: "secret.program.MsgProposeKmsCommittee",
        checkField: (d: any) => {
          expect(d.authority).toBe("secret1gov");
          expect(d.kms_version).toBe(2);
          expect(d.max_vendor_shares).toBe(3);
          expect(d.distrust).toBe(true);
        },
      },
      {
        msg: new MsgWrap({
          sender: "secret1user",
          program_id: "prog-1",
          amount: "1000000",
          recipient_note: new Uint8Array(32).fill(7),
        }),
        typeUrl: "/secret.vault.MsgWrap",
        aminoType: "secret.vault.MsgWrap",
        checkField: (d: any) => expect(d.amount).toBe("1000000"),
      },
    ];

    for (const s of samples) {
      const proto = await s.msg.toProto();
      expect(proto.type_url).toBe(s.typeUrl);
      const bytes = proto.encode();
      expect(bytes).toBeInstanceOf(Uint8Array);
      expect(bytes.length).toBeGreaterThan(0);

      const decoder = MsgRegistry.get(s.typeUrl)!;
      const decoded = decoder.decode(bytes);
      s.checkField(decoded);

      const amino = await s.msg.toAmino();
      expect(amino.type).toBe(s.aminoType);
      const serialized = Buffer.from(
        serializeSignDoc({
          chain_id: "trinity-a",
          account_number: "0",
          sequence: "0",
          fee: { amount: [], gas: "100000" },
          msgs: [amino],
          memo: "",
        }),
      ).toString("utf8");
      // Uint8Array fields MUST serialize as base64 strings, never {"0":...} objects
      expect(serialized).not.toMatch(/"0":\d+/);
    }

    // Explicit base64 & empty-bytes omission check for MsgClaimLegacyUnwrap
    const claimAmino = await new MsgClaimLegacyUnwrap({
      submitter: "secret1user",
      voucher: {
        chain_id: "secret-4",
        halt_height: "24000000",
        contract: "secret1contract",
        recipient: "secret1user",
        denom: "uscrt",
        amount: "1000000",
      },
      tdx_signature: new Uint8Array(64).fill(0xaa),
      user_consent_pubkey: new Uint8Array(0),
      user_consent_sig: new Uint8Array(0),
    }).toAmino();
    expect(claimAmino.value.tdx_signature).toBe(
      Buffer.from(new Uint8Array(64).fill(0xaa)).toString("base64"),
    );
    expect(claimAmino.value.user_consent_pubkey).toBeUndefined();
    expect(claimAmino.value.user_consent_sig).toBeUndefined();
  });

  test("newly synced v2.0.0 X2 fields encode/decode cleanly (Program machines_restricted/gov_freeze_mask, HeaderMMRState)", () => {
    const progBytes = Program.encode(
      Program.fromPartial({
        program_id: "prog-x2",
        machines_restricted: true,
        gov_freeze_mask: 0x05,
      }),
    ).finish();
    const prog = Program.decode(progBytes);
    expect(prog.program_id).toBe("prog-x2");
    expect(prog.machines_restricted).toBe(true);
    expect(prog.gov_freeze_mask).toBe(5);

    const mmrBytes = HeaderMMRState.encode(
      HeaderMMRState.fromPartial({
        chain_id: "trinity-a",
        start_height: "105720",
        last_height: "475555",
        leaf_count: "369836",
        peaks: [new Uint8Array(32).fill(0xab)],
        root: new Uint8Array(32).fill(0xcd),
        pre_upgrade_root: new Uint8Array(32).fill(0xef),
        chain_commitment: new Uint8Array(32).fill(0x01),
      }),
    ).finish();
    const mmr = HeaderMMRState.decode(mmrBytes);
    expect(mmr.chain_id).toBe("trinity-a");
    expect(mmr.leaf_count).toBe("369836");
    expect(mmr.peaks.length).toBe(1);
  });

  test("Mldsa65PubKey encodes and decodes cleanly", () => {
    const key = new Uint8Array(1952).fill(0x42);
    const encoded = Mldsa65PubKey.encode({ key }).finish();
    const decoded = Mldsa65PubKey.decode(encoded);
    expect(Buffer.from(decoded.key)).toEqual(Buffer.from(key));
  });

  test("SecretNetworkClient wires all 6 v2.0 queriers and tx namespaces", () => {
    const client = new SecretNetworkClient({
      url: "https://lcd.example.invalid",
      chainId: "trinity-a",
    });

    expect(client.query.checkpoint).toBeInstanceOf(CheckpointQuerier);
    expect(client.query.host).toBeInstanceOf(HostQuerier);
    expect(client.query.legacyunwrap).toBeInstanceOf(LegacyunwrapQuerier);
    expect(client.query.pccs).toBeInstanceOf(PccsQuerier);
    expect(client.query.program).toBeInstanceOf(ProgramQuerier);
    expect(client.query.vault).toBeInstanceOf(VaultQuerier);

    expect(typeof client.tx.checkpoint.acquireWriter).toBe("function");
    expect(typeof client.tx.checkpoint.updateParams).toBe("function");
    expect(typeof client.tx.host.registerHost).toBe("function");
    expect(typeof client.tx.host.setSeatBurnAmount).toBe("function");
    expect(typeof client.tx.host.setComputeLivenessWindow).toBe("function");
    expect(typeof client.tx.legacyunwrap.claimLegacyUnwrap).toBe("function");
    expect(typeof client.tx.legacyunwrap.configureLegacyUnwrap).toBe("function");
    expect(typeof client.tx.legacyunwrap.pauseLegacyUnwrap).toBe("function");
    expect(typeof client.tx.legacyunwrap.closeAndBurnLegacyUnwrap).toBe("function");
    expect(typeof client.tx.pccs.upsertPcsCert).toBe("function");
    expect(typeof client.tx.program.bindProgram).toBe("function");
    expect(typeof client.tx.program.proposeOSImage).toBe("function");
    expect(typeof client.tx.vault.wrap).toBe("function");
    expect(typeof client.tx.vault.wrap.simulate).toBe("function");
  });

  test("v2.0 queriers issue exact REST paths and query parameters", async () => {
    const calls: Array<{ url: string; method?: string }> = [];
    const origFetch = global.fetch;
    global.fetch = (async (url: string, init?: RequestInit) => {
      calls.push({ url, method: init?.method });
      return {
        ok: true,
        json: async () => ({}),
      } as unknown as Response;
    }) as typeof fetch;

    try {
      const client = new SecretNetworkClient({
        url: "https://lcd.example.invalid",
        chainId: "trinity-a",
      });

      await client.query.checkpoint.checkpointTip({ program_id: "prog-1" });
      await client.query.checkpoint.params();
      await client.query.checkpoint.headerMMR();
      await client.query.host.host({ pubkey: "aG9zdDE=" });
      await client.query.host.hosts({});
      await client.query.legacyunwrap.params();
      await client.query.legacyunwrap.allEscrows();
      await client.query.legacyunwrap.escrow({ contract: "secret1contract" });
      await client.query.legacyunwrap.claimed({
        recipient: "secret1user",
        contract: "secret1contract",
      });
      await client.query.pccs.collateral({});
      await client.query.pccs.computeKey();
      await client.query.program.program({ program_id: "prog-1" });
      await client.query.program.govOS();
      await client.query.program.osGovParams();
      await client.query.vault.vault({ program_id: "prog-1", denom: "uscrt" });

      expect(calls).toEqual([
        { url: "https://lcd.example.invalid/secret/checkpoint/tip?program_id=prog-1", method: "GET" },
        { url: "https://lcd.example.invalid/secret/checkpoint/params", method: "GET" },
        { url: "https://lcd.example.invalid/secret/checkpoint/header_mmr", method: "GET" },
        { url: "https://lcd.example.invalid/secret/host/host?pubkey=aG9zdDE%3D", method: "GET" },
        { url: "https://lcd.example.invalid/secret/host/hosts", method: "GET" },
        { url: "https://lcd.example.invalid/secret/legacyunwrap/params", method: "GET" },
        { url: "https://lcd.example.invalid/secret/legacyunwrap/escrows", method: "GET" },
        { url: "https://lcd.example.invalid/secret/legacyunwrap/escrow/secret1contract", method: "GET" },
        { url: "https://lcd.example.invalid/secret/legacyunwrap/claimed/secret1user/secret1contract", method: "GET" },
        { url: "https://lcd.example.invalid/secret/pccs/collateral", method: "GET" },
        { url: "https://lcd.example.invalid/secret/pccs/compute_key", method: "GET" },
        { url: "https://lcd.example.invalid/secret/program/program?program_id=prog-1", method: "GET" },
        { url: "https://lcd.example.invalid/secret/program/gov_os", method: "GET" },
        { url: "https://lcd.example.invalid/secret/program/os_gov_params", method: "GET" },
        { url: "https://lcd.example.invalid/secret/vault/vault?program_id=prog-1&denom=uscrt", method: "GET" },
      ]);
    } finally {
      global.fetch = origFetch;
    }
  });

  test("tree-shakable v2 subpath exports all 6 queriers, msgs, and registry entries", () => {
    expect(v2Subpath.CheckpointQuerier).toBe(CheckpointQuerier);
    expect(v2Subpath.HostQuerier).toBe(HostQuerier);
    expect(v2Subpath.LegacyunwrapQuerier).toBe(LegacyunwrapQuerier);
    expect(v2Subpath.PccsQuerier).toBe(PccsQuerier);
    expect(v2Subpath.ProgramQuerier).toBe(ProgramQuerier);
    expect(v2Subpath.VaultQuerier).toBe(VaultQuerier);
    expect(v2Subpath.MsgClaimLegacyUnwrap).toBe(MsgClaimLegacyUnwrap);
    expect(v2Subpath.MsgWrap).toBe(MsgWrap);
    expect(v2Subpath.V2MsgRegistryEntries.length).toBe(79);
  });
});
