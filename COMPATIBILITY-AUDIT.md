# SecretJS v2.0 Ecosystem Compatibility Audit

This document inventories the downstream wallet, explorer, portal, and
CosmWasm/SNIP surfaces that depend on `secretjs` and specifies the drop-in
backward-compatibility guarantees maintained in `Secret3dev/secret.js`.

## 1. Downstream Ecosystem Inventory

| Surface | Representative Consumers | `secretjs` APIs Used | Compatibility Guarantee |
| --- | --- | --- | --- |
| Browser & Hardware Wallets | Keplr, Leap, MetaMask Snap (`MetaMaskWallet`), `secretwallet` | `SecretNetworkClient`, `Wallet`, `WalletOptions`, `MetaMaskWallet`, `EncryptionUtilsImpl`, `tx.signTx`, `tx.broadcast`, `tx.broadcastSignedTx`, `utils.accessControl.permit`, Amino & Direct signing | 100% preserved signatures, exports, and default client construction. |
| Block Explorers | Secret Network block explorers & web frontends | `SecretNetworkClient`, `toBase64`, `MsgDelegate`, `MsgUndelegate`, `MsgBeginRedelegate`, `MsgWithdrawDelegatorReward`, `MsgVote`, `MsgDeposit`, `query.compute.queryContract`, Vite `optimizeDeps.include: ["secretjs"]` | 100% preserved top-level exports, CJS `main`, browser UMD bundle, and dual ESM `module`/`exports` fields. |
| Secret Zone Portal & CLIs | Portal web app, developer tooling | `SecretNetworkClient` v2.0 queriers (`query.checkpoint`, `query.host`, `query.legacyunwrap`, `query.pccs`, `query.program`, `query.vault`), v2.0 `tx.*` modules, and companion `@secret3/zone-sdk` | Additive v2.0 namespaces + tree-shakable subpath exports (`secretjs/v2`, `@secret3/zone-sdk`). |
| CosmWasm & SNIP Standards | dApps, DEXs, NFT/token contracts | `query.compute`, `tx.compute`, `query.snip20`/`tx.snip20`, `query.snip721`/`tx.snip721`, `query.snip1155`/`tx.snip1155`, `MsgCreateViewingKey`, `MsgSetViewingKey`, `PermitSigner`, `validatePermit` | Zero breaking changes to encryption envelope, permit signing/verification, viewing keys, or contract query/exec flows. |

## 2. v2.0 Protocol Additions

All v2.0 chain schemas are deterministically generated from the canonical
`proto/secret-v2.0.pb` (`FileDescriptorSet`, pinned by `proto/secret-v2.0.pb.sha256`
and indexed by `proto/secret-v2.0.manifest.json`):

| Module | Protobuf Package | Querier (`client.query.*`) | Tx Namespace (`client.tx.*`) | Msg Count | Query RPC Count |
| --- | --- | --- | --- | ---: | ---: |
| Checkpoint | `secret.checkpoint` | `client.query.checkpoint` | `client.tx.checkpoint` | 8 | 8 |
| Host | `secret.host` | `client.query.host` | `client.tx.host` | 23 | 13 |
| LegacyUnwrap | `secret.legacyunwrap` | `client.query.legacyunwrap` | `client.tx.legacyunwrap` | 4 | 4 |
| PCCS | `secret.pccs` | `client.query.pccs` | `client.tx.pccs` | 7 | 4 |
| Program | `secret.program` | `client.query.program` | `client.tx.program` | 36 | 15 |
| Vault | `secret.vault` | `client.query.vault` | `client.tx.vault` | 1 | 1 |
| Post-Quantum Keys | `cosmos.crypto.mldsa65` | `Mldsa65PubKey` protobuf export | — | — | — |

### Naming Disambiguation

To preserve 100% backward compatibility with the existing top-level
`MsgUpdateParams` export from `src/tx/emergency_button.ts`, the checkpoint
module's parameter update message class is exported at the barrel level as
`MsgUpdateCheckpointParams` while preserving the exact wire type URL
`/secret.checkpoint.MsgUpdateParams` and Amino type
`secret.checkpoint.MsgUpdateParams`, and is accessible on the client as
`client.tx.checkpoint.updateParams`.

## 3. Dual Module & Packaging Compatibility

- **CommonJS**: `dist/index.js` (`"main"`) and `exports["."].require`
- **ES Modules**: `dist/esm/index.js` (`"module"`) and `exports["."].import`
- **Tree-shakable Subpaths**: `secretjs/v2`, `secretjs/query`, `secretjs/tx`
- **Browser UMD**: `dist/browser.js` (`"browser"`)
- **Companion Package**: `@secret3/zone-sdk` (`packages/zone-sdk/`) providing
  browser/Node TDX v4/v5 quote parsing, RTMR3 replay, Edge session attestation
  checks, CVM release manifest validation, `SZ-CLI-POP-1` request signing, and
  typed REST clients for Secret Sites, Secret Bucket, CVMs, Secret SI, and
  Secret Router handles.

## 4. Verification Matrix

- Offline unit, security & compatibility suite: `npm run test:unit`
- Deterministic schema regeneration check: `npm run gen:v2`
- Optional live multi-chain read-only compatibility check:
  `MAINNET_LCD_URL=https://lcd.secret.mainnet.secret3.dev TRINITY_A_LCD_URL=https://lcd.secret.trinity-a.secret3.dev npm run test:unit`
