/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as CosmosBaseQueryV1beta1Pagination from "../../cosmos/base/query/v1beta1/pagination.pb";
import * as SecretPccsTypes from "../pccs/types.pb";

export type Coin = {
  denom?: string;
  amount?: string;
};

export type Params = {
  withdrawal_fee?: string;
  lease_ttl?: string;
  max_vote_extension_bytes?: string;
  min_vote_extension_bytes?: string;
};

export type CheckpointTip = {
  program_id?: string;
  h_n?: Uint8Array | string;
  seq_n?: string;
  epoch_n?: string;
  height?: string;
  wrapped_supply?: Coin[];
  wrap_seq_consumed?: string;
  payout_high_water?: string;
  bucket_head?: Uint8Array | string;
  log_key_version?: string;
};

export type FreshHead = {
  program_id?: string;
  h_star?: Uint8Array | string;
  seq_star?: string;
  epoch_star?: string;
  height?: string;
};

export type Lease = {
  epoch?: string;
  holder_pubkey?: Uint8Array | string;
  platform_id?: Uint8Array | string;
  measurement_id?: Uint8Array | string;
  expires_height?: string;
  endpoint?: string;
  compose_hash?: Uint8Array | string;
  signer?: string;
  seat_id?: string;
};

export type GenesisLease = {
  program_id?: string;
  lease?: Lease;
};

export type GenesisRegistration = {
  program_id?: string;
  serial?: Uint8Array | string;
  fmspc?: string;
  issuer?: number;
  eval?: string;
  last_quote?: string;
  must?: boolean;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  not_after?: string;
};

export type HeaderMMRState = {
  chain_id?: string;
  start_height?: string;
  last_height?: string;
  leaf_count?: string;
  peaks?: Uint8Array | string[];
  root?: Uint8Array | string;
  pre_upgrade_root?: Uint8Array | string;
  chain_commitment?: Uint8Array | string;
};

export type GenesisState = {
  params?: Params;
  tips?: CheckpointTip[];
  heads?: FreshHead[];
  leases?: GenesisLease[];
  registrations?: GenesisRegistration[];
  initial_lease_epoch?: string;
  header_mmr?: HeaderMMRState;
};

export type QueryCheckpointTipRequest = {
  program_id?: string;
};

export type QueryCheckpointTipResponse = {
  tip?: CheckpointTip;
};

export type QueryFreshHeadRequest = {
  program_id?: string;
};

export type QueryFreshHeadResponse = {
  head?: FreshHead;
};

export type QueryWriterOfRequest = {
  program_id?: string;
};

export type QueryWriterOfResponse = {
  none?: boolean;
  platform_id?: Uint8Array | string;
  pubkey?: Uint8Array | string;
  epoch?: string;
  expires_height?: string;
};

export type QueryCheckpointTipsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryCheckpointTipsResponse = {
  tips?: CheckpointTip[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryFreshHeadsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryFreshHeadsResponse = {
  heads?: FreshHead[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryWritersRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryWriterEntry = {
  program_id?: string;
  none?: boolean;
  platform_id?: Uint8Array | string;
  pubkey?: Uint8Array | string;
  epoch?: string;
  expires_height?: string;
};

export type QueryWritersResponse = {
  writers?: QueryWriterEntry[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryParamsRequest = {
};

export type QueryParamsResponse = {
  params?: Params;
};

export type QueryHeaderMMRRequest = {
};

export type QueryHeaderMMRResponse = {
  state?: HeaderMMRState;
};

export type Unwrap = {
  number?: string;
  denom?: string;
  amount?: string;
  l1_recipient?: string;
};

export type PublicOutputs = {
  wrap_seq_consumed?: string;
  wrapped_supply?: Coin[];
  unwraps?: Unwrap[];
  bucket_head?: Uint8Array | string;
};

export type VoteExtension = {
  ticks?: MsgTick[];
};

export type YieldProof = {
  from_epoch?: string;
  to_pubkey?: Uint8Array | string;
  to_n?: string;
  to_os_image_hash?: Uint8Array | string;
  to_compose_hash?: Uint8Array | string;
  drained_hash?: Uint8Array | string;
  valid_until_height?: string;
  holder_sig?: Uint8Array | string;
};

export type MsgAcquireWriter = {
  signer?: string;
  program_id?: string;
  pubkey?: Uint8Array | string;
  endpoint?: string;
  quote?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
  seat_id?: string;
  rtmr3_events?: SecretPccsTypes.RuntimeEvent[];
  expected_epoch?: string;
  yield_proof?: YieldProof;
};

export type MsgAcquireWriterResponse = {
};

export type MsgRenewWriter = {
  signer?: string;
  program_id?: string;
  epoch?: string;
  holder_sig?: Uint8Array | string;
  quote?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
  old_expires?: string;
  rtmr3_events?: SecretPccsTypes.RuntimeEvent[];
};

export type MsgRenewWriterResponse = {
};

export type MsgReleaseWriter = {
  signer?: string;
  program_id?: string;
  epoch?: string;
};

export type MsgReleaseWriterResponse = {
};

export type MsgTick = {
  signer?: string;
  program_id?: string;
  epoch?: string;
  seq?: string;
  next?: Uint8Array | string;
  holder_sig?: Uint8Array | string;
  old_head?: Uint8Array | string;
};

export type MsgTickResponse = {
};

export type MsgCheckpoint = {
  signer?: string;
  program_id?: string;
  epoch?: string;
  holder_sig?: Uint8Array | string;
  prev?: Uint8Array | string;
  next?: Uint8Array | string;
  public_outputs?: PublicOutputs;
  log_key_version?: string;
};

export type MsgCheckpointResponse = {
};

export type MsgSetLeaseTTL = {
  authority?: string;
  lease_ttl?: string;
};

export type MsgSetLeaseTTLResponse = {
};

export type MsgSetWithdrawalFee = {
  authority?: string;
  program_id?: string;
  denom?: string;
  fee_denom?: string;
  amount?: string;
};

export type MsgSetWithdrawalFeeResponse = {
};

export type MsgUpdateParams = {
  authority?: string;
  max_vote_extension_bytes?: string;
  min_vote_extension_bytes?: string;
};

export type MsgUpdateParamsResponse = {
};
