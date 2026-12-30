/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

export type TcbFloor = {
  fmspc?: string;
  tcb_evaluation_data_number?: string;
};

export type CrlFloor = {
  slot?: number;
  this_update?: string;
};

export type ComputeKeyEntry = {
  account?: string;
  pubkey?: Uint8Array | string;
};

export type GenesisState = {
  intel_sgx_root_ca_der?: Uint8Array | string;
  max_tcb_evaluation_number?: number;
  tcb_floors?: TcbFloor[];
  crl_floors?: CrlFloor[];
  qe_floor?: string;
  allowed_advisories?: string[];
  compute_keys?: ComputeKeyEntry[];
};

export type MsgUpsertPcsCert = {
  der?: Uint8Array | string;
  signer?: string;
};

export type MsgUpsertPcsCertResponse = {
};

export type MsgUpsertTcbInfo = {
  tcb_info_json?: Uint8Array | string;
  signature?: Uint8Array | string;
  signer?: string;
};

export type MsgUpsertTcbInfoResponse = {
};

export type MsgUpsertQeIdentity = {
  identity_json?: Uint8Array | string;
  signature?: Uint8Array | string;
  signer?: string;
};

export type MsgUpsertQeIdentityResponse = {
};

export type MsgUpsertCrl = {
  der?: Uint8Array | string;
  signer?: string;
};

export type MsgUpsertCrlResponse = {
};

export type MsgSetComputeKey = {
  signer?: string;
  pubkey?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
};

export type MsgSetComputeKeyResponse = {
};

export type AllowedAdvisories = {
  advisory_ids?: string[];
};

export type MsgSetAllowedAdvisories = {
  authority?: string;
  advisory_ids?: string[];
};

export type MsgSetAllowedAdvisoriesResponse = {
};

export type MsgSetMaxTcbEvaluationNumber = {
  authority?: string;
  number?: number;
};

export type MsgSetMaxTcbEvaluationNumberResponse = {
};

export type QueryMaxTcbEvaluationNumberRequest = {
};

export type QueryMaxTcbEvaluationNumberResponse = {
  number?: number;
};

export type QueryAllowedAdvisoriesRequest = {
};

export type QueryAllowedAdvisoriesResponse = {
  advisory_ids?: string[];
};

export type CollateralSummary = {
  kind?: string;
  fmspc?: string;
  next_update?: string;
  eval_number?: string;
};

export type QueryCollateralRequest = {
};

export type QueryCollateralResponse = {
  summaries?: CollateralSummary[];
};

export type QueryComputeKeyRequest = {
  signer?: string;
};

export type QueryComputeKeyResponse = {
  none?: boolean;
  pubkey?: Uint8Array | string;
};

export type RuntimeEvent = {
  name?: string;
  payload?: Uint8Array | string;
};
