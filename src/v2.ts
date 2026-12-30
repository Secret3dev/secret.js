// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
/**
 * Tree-shakable entrypoint for Secret Network v2.0 modules:
 * `x/checkpoint`, `x/host`, `x/legacyunwrap`, `x/pccs`, `x/program`, `x/vault`, and ML-DSA-65 keys.
 */

export * from "./query/checkpoint";
export * from "./query/host";
export * from "./query/legacyunwrap";
export * from "./query/pccs";
export * from "./query/program";
export * from "./query/vault";

export * from "./tx/checkpoint";
export * from "./tx/host";
export * from "./tx/legacyunwrap";
export * from "./tx/pccs";
export * from "./tx/program";
export * from "./tx/vault";
export { V2MsgRegistryEntries, createV2TxModules } from "./tx/v2_registry";
export type { V2MsgDecoder, V2SingleMsgTx, V2TxModules } from "./tx/v2_registry";
export { PubKey as Mldsa65PubKey } from "./protobuf/cosmos/crypto/mldsa65/keys";
