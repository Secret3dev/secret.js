# SecretJS v2.0 & `@secret3/zone-sdk`

The JavaScript and TypeScript SDK for **Secret Network v2.0** (`secretjs`) and the companion **`@secret3/zone-sdk`** workspace package for Secret Zone TDs.

## Highlights

- **100% drop-in v1.x compatibility:** Preserves `SecretNetworkClient`, `Wallet`, `MetaMaskWallet`, Amino/Direct signing, viewing keys, permits, CosmWasm/SNIP-20/721/1155 flows, CJS `main`, and browser UMD bundle (`dist/browser.js`). Works seamlessly on `secret-4` v1.x today and transitions cleanly to Secret Network v2.0. See [COMPATIBILITY-AUDIT.md](./COMPATIBILITY-AUDIT.md).
- **Secret Network v2.0 protocol modules:** Deterministic protobuf types, gRPC-Gateway REST clients, `Querier` classes, and all 79 v2.0 `Msg` wrappers + 45 Query RPCs generated from the pinned descriptor `proto/secret-v2.0.pb` (`proto/secret-v2.0.pb.sha256`, `proto/secret-v2.0.manifest.json`):
  - `x/program` (`secretjs.query.program`, `secretjs.tx.program`)
  - `x/checkpoint` (`secretjs.query.checkpoint`, `secretjs.tx.checkpoint`, including `headerMMR`)
  - `x/host` (`secretjs.query.host`, `secretjs.tx.host`)
  - `x/legacyunwrap` (`secretjs.query.legacyunwrap`, `secretjs.tx.legacyunwrap`)
  - `x/pccs` (`secretjs.query.pccs`, `secretjs.tx.pccs`)
  - `x/vault` (`secretjs.query.vault`, `secretjs.tx.vault`)
  - `cosmos.crypto.mldsa65` (ML-DSA-65 post-quantum key protobufs)
- **Modern audited cryptography:** Uses `@cosmjs/*@0.36.2`, `@noble/hashes`, `@noble/secp256k1`, `@scure/bip32`, `@scure/bip39`, and WebCrypto CSPRNG with zero `elliptic` dependency and zero `postinstall` hooks.
- **Dual ESM/CJS & tree-shakable subpath exports:**
  - `secretjs` — full client and v1.x + v2.0 exports
  - `secretjs/v2` — v2.0 query/tx namespaces, registry, and ML-DSA-65 types
  - `secretjs/query` — query clients only
  - `secretjs/tx` — transaction builders and v2.0 message registry
- **Companion `@secret3/zone-sdk` (`packages/zone-sdk/`):** Pure TypeScript browser and Node.js library (`@noble/hashes` + WebCrypto) providing:
  - Intel TDX v4/v5 quote parsing, event-log decoding, RTMR3 replay, local Edge session attestation verification, and CVM release manifest validation (`openTdxQuote`, `decodeSzelEvents`, `replayRtmr3`, `verifyEdgeSessionAttestationLocal`, `validateCvmReleasesManifest`).
  - `SZ-CLI-POP-1` Proof-of-Possession signing and Bearer auth helpers (`buildPopPreimage`, `signPopRequest`, `selectAuthMode`).
  - Typed `SecretZoneClient` clients for Secret Sites, Secret Bucket, CVMs, Secret SI, tokens, Secret Router handles, and attestation (`packages/zone-sdk/README.md`).

## Repository layout

| Path | Description |
| --- | --- |
| `proto/` | Canonical `secret-v2.0.pb` `FileDescriptorSet`, SHA-256 pin (`secret-v2.0.pb.sha256`), and generated manifest (`secret-v2.0.manifest.json`) |
| `scripts/` | Deterministic v2.0 protobuf and gRPC-Gateway generators (`generate_v2_from_descriptor.sh`, `generate_v2_grpc_gateway.js`) and ESM packaging scripts |
| `src/protobuf/secret/`, `src/protobuf/cosmos/crypto/mldsa65/` | Generated v2.0 and ML-DSA-65 protobuf codecs |
| `src/grpc_gateway/secret/` | Generated v2.0 gRPC-Gateway REST clients |
| `src/query/`, `src/tx/`, `src/v2.ts` | Typed v2.0 `Querier` classes, 79 `Msg` wrappers, and v2.0 registry wired into `SecretNetworkClient` |
| `packages/zone-sdk/` | `@secret3/zone-sdk` workspace package (`./tdx`, `./auth`, `./routes`, `./client`) |
| `test/` | Unit, security/crypto, v2.0 compatibility, and integration test suites |
| `COMPATIBILITY-AUDIT.md` | Downstream wallet, explorer, portal, and CosmWasm/SNIP compatibility matrix |

## Quick start

### Querying v2.0 chain modules

```ts
import { SecretNetworkClient } from "secretjs";

const secretjs = new SecretNetworkClient({
  url: "https://lcd.secret.trinity-a.secret3.dev",
  chainId: "trinity-a",
});

const programs = await secretjs.query.program.programs({});
const hosts = await secretjs.query.host.hosts({});
const mmr = await secretjs.query.checkpoint.headerMMR();
const unwrapParams = await secretjs.query.legacyunwrap.params();
const advisories = await secretjs.query.pccs.allowedAdvisories({});
```

### Verifying TDX attestation & calling Secret Zone TDs

```ts
import { SecretZoneClient, verifyEdgeSessionAttestationLocal } from "@secret3/zone-sdk";

const zone = new SecretZoneClient({ baseUrl: "https://edge.secret.zone" });
const attestation = await zone.attestation.fetchEdgeSession(nonceHex);
const report = verifyEdgeSessionAttestationLocal(attestation, {
  expectedNonce,
  tlsExporter,
});
```

## Build, regenerate, and test

```bash
npm ci
npm run build         # builds browser UMD, CJS, ESM, types, and @secret3/zone-sdk
npm run build:types   # TypeScript typecheck for root SDK and @secret3/zone-sdk
npm run test:unit     # offline Jest unit, security & compatibility suite
```

Regenerate v2.0 bindings deterministically from `proto/secret-v2.0.pb`:

```bash
npm run gen:v2
```

Run optional live multi-chain read-only compatibility checks against reachable LCD endpoints:

```bash
MAINNET_LCD_URL=https://lcd.secret.mainnet.secret3.dev \
TRINITY_A_LCD_URL=https://lcd.secret.trinity-a.secret3.dev \
npm run test:unit
```
