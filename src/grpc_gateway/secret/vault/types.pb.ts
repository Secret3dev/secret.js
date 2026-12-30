/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

export type GenesisState = {
  vault_addrs?: VaultAddr[];
  wraps?: Wrap[];
  wrap_seq?: WrapSeq[];
};

export type VaultAddr = {
  program_id?: string;
  vault_addr?: string;
};

export type Wrap = {
  program_id?: string;
  seq?: string;
  denom?: string;
  amount?: string;
  sender?: string;
  note?: Uint8Array | string;
};

export type WrapSeq = {
  program_id?: string;
  wrap_seq?: string;
};

export type QueryVaultRequest = {
  program_id?: string;
  denom?: string;
};

export type QueryVaultResponse = {
  v?: string;
  s?: string;
  u_open?: string;
  wrap_seq?: string;
};

export type MsgWrap = {
  sender?: string;
  program_id?: string;
  amount?: string;
  recipient_note?: Uint8Array | string;
};

export type MsgWrapResponse = {
};
