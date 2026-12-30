# `@secret3/zone-sdk`

Typed TypeScript client and Intel TDX attestation verification library for Secret Zone TDs (Secret Sites, Secret Bucket, CVMs, Secret SI, and Secret Router handles).

## Features

- **Browser & Node.js compatible**: pure TypeScript using `@noble/hashes` and WebCrypto (`globalThis.crypto`).
- **Intel TDX v4/v5 quote parser & local policy verifier** (`openTdxQuote`, `decodeSzelEvents`, `replayRtmr3`, `verifyEdgeSessionAttestationLocal`, `validateCvmReleasesManifest`): fails closed on `TDATTRIBUTES.DEBUG` and reports unchecked remote Intel PCS signature/TCB steps explicitly.
- **Proof-of-Possession (`SZ-CLI-POP-1`) & Bearer auth** (`buildPopPreimage`, `signPopRequest`, `selectAuthMode`): strictly separates Bearer tokens from PoP-only routes.
- **Typed service clients** (`SecretZoneClient`): `sites`, `bucket`, `cvm`, `si`, `tokens`, `router`, and `attestation`.

## Build

```sh
npm run build -w @secret3/zone-sdk
```
