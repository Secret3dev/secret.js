/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

export type HourlyRateLimit = {
  denom?: string;
  limit?: string;
};

export type Params = {
  enabled?: boolean;
  closed?: boolean;
  tdx_signer_pubkey?: Uint8Array | string;
  halt_height?: string;
  emergency_pauser?: string;
  hourly_rate_limits?: HourlyRateLimit[];
  min_open_until?: string;
};

export type ContractEscrow = {
  contract?: string;
  denom?: string;
  initial_cap?: string;
  remaining_cap?: string;
  claimed_count?: string;
};

export type ClaimRecord = {
  recipient?: string;
  contract?: string;
  denom?: string;
  amount?: string;
  height?: string;
};

export type HourlyOutflow = {
  denom?: string;
  bucket?: string;
  amount?: string;
};

export type GenesisState = {
  params?: Params;
  escrows?: ContractEscrow[];
  claims?: ClaimRecord[];
  hourly_outflows?: HourlyOutflow[];
};

export type Voucher = {
  chain_id?: string;
  halt_height?: string;
  contract?: string;
  recipient?: string;
  denom?: string;
  amount?: string;
};

export type MsgClaimLegacyUnwrap = {
  submitter?: string;
  voucher?: Voucher;
  tdx_signature?: Uint8Array | string;
  user_consent_pubkey?: Uint8Array | string;
  user_consent_sig?: Uint8Array | string;
};

export type MsgClaimLegacyUnwrapResponse = {
};

export type MsgConfigureLegacyUnwrap = {
  authority?: string;
  tdx_signer_pubkey?: Uint8Array | string;
  enabled?: boolean;
  emergency_pauser?: string;
  hourly_rate_limits?: HourlyRateLimit[];
};

export type MsgConfigureLegacyUnwrapResponse = {
};

export type MsgPauseLegacyUnwrap = {
  signer?: string;
};

export type MsgPauseLegacyUnwrapResponse = {
};

export type MsgCloseAndBurnLegacyUnwrap = {
  authority?: string;
};

export type MsgCloseAndBurnLegacyUnwrapResponse = {
};

export type QueryParamsRequest = {
};

export type QueryParamsResponse = {
  params?: Params;
};

export type QueryEscrowRequest = {
  contract?: string;
};

export type QueryEscrowResponse = {
  escrow?: ContractEscrow;
};

export type QueryAllEscrowsRequest = {
};

export type QueryAllEscrowsResponse = {
  escrows?: ContractEscrow[];
};

export type QueryClaimedRequest = {
  recipient?: string;
  contract?: string;
};

export type QueryClaimedResponse = {
  claimed?: boolean;
  record?: ClaimRecord;
};
