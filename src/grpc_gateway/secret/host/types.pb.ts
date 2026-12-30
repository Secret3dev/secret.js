/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as CosmosBaseQueryV1beta1Pagination from "../../cosmos/base/query/v1beta1/pagination.pb";
import * as SecretPccsTypes from "../pccs/types.pb";
import * as SecretProgramTypes from "../program/types.pb";

export type Host = {
  operator?: string;
  pubkey?: Uint8Array | string;
  endpoints?: string[];
  platform_id?: Uint8Array | string;
  website?: string;
  enc_pubkey?: Uint8Array | string;
  platform_claim?: Uint8Array | string;
};

export type Placement = {
  program_id?: string;
  host_operator?: string;
  binding_id?: string;
  namespace?: Uint8Array | string;
  status?: string;
  binding_seat_id?: string;
};

export type GenesisRunPolicy = {
  holder?: string;
  program_mode?: string;
  program_ids?: string[];
  compose_mode?: string;
  compose_hashes?: Uint8Array | string[];
};

export type GenesisRunAttest = {
  holder?: string;
  program_id?: string;
  platform_id?: Uint8Array | string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  height?: string;
  challenge_set_height?: string;
  seat_id?: string;
};

export type HostVanity = {
  operator?: string;
  name?: string;
};

export type RunPolicy = {
  program_mode?: string;
  program_ids?: string[];
  compose_mode?: string;
  compose_hashes?: Uint8Array | string[];
};

export type RunAttest = {
  platform_id?: Uint8Array | string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  height?: string;
  challenge_set_height?: string;
  seat_id?: string;
};

export type GenesisState = {
  hosts?: Host[];
  placements?: Placement[];
  challenges?: ChallengeRecord[];
  add_challenges?: AddChallengeRecord[];
  recent_block_hashes?: RecentBlockHashRecord[];
  seats?: GenesisSeat[];
  grants?: PublicSeatGrant[];
  spent_proposal_ids?: string[];
  tax_percent?: string;
  max_slots?: string;
  challenge_max_age_blocks?: string;
  run_policies?: GenesisRunPolicy[];
  run_attests?: GenesisRunAttest[];
  host_vanities?: HostVanity[];
  platform_rollovers?: PlatformRolloverProposal[];
  platform_rollover_ballots?: PlatformRolloverBallot[];
  platform_rollover_seq?: string;
  seat_burn_amount?: string;
  compute_liveness_window?: string;
};

export type KmsBatchMemberRollover = {
  account?: string;
  replace_of?: Uint8Array | string;
  platform_id?: Uint8Array | string;
  quote?: Uint8Array | string;
};

export type PlatformRolloverProposal = {
  proposal_id?: string;
  target?: number;
  seat_id?: string;
  account?: string;
  replace_of?: Uint8Array | string;
  recent_height?: string;
  platform_id?: Uint8Array | string;
  proposer?: string;
  quote?: Uint8Array | string;
  batch_members?: KmsBatchMemberRollover[];
  kms_multisig?: SecretProgramTypes.KmsMultiSig;
};

export type PlatformRolloverBallot = {
  proposal_id?: string;
  voter?: string;
};

export type GenesisSeat = {
  seat_id?: string;
  holder?: string;
  machine_ids?: Uint8Array | string[];
  status?: string;
  confirmed_height?: string;
  consensus_address?: Uint8Array | string;
  inactive_since?: string;
  liveness_miss_count?: string;
  liveness_grace_height?: string;
};

export type ChallengeRecord = {
  seat_id?: string;
  program_id?: string;
  machine_id?: Uint8Array | string;
  challenge?: Uint8Array | string;
  challenge_set_height?: string;
};

export type AddChallengeRecord = {
  seat_id?: string;
  machine_id?: Uint8Array | string;
  hash?: Uint8Array | string;
  height?: string;
};

export type RecentBlockHashRecord = {
  height?: string;
  hash?: Uint8Array | string;
};

export type MsgRegisterHost = {
  operator?: string;
  pubkey?: Uint8Array | string;
  endpoints?: string[];
  website?: string;
  enc_pubkey?: Uint8Array | string;
  platform_claim?: Uint8Array | string;
};

export type MsgRegisterHostResponse = {
};

export type MsgProposePlacement = {
  authority?: string;
  program_id?: string;
  host_operator?: string;
  binding_id?: string;
  namespace?: Uint8Array | string;
};

export type MsgProposePlacementResponse = {
};

export type MsgAcceptPlacement = {
  operator?: string;
  program_id?: string;
  binding_id?: string;
};

export type MsgAcceptPlacementResponse = {
};

export type MsgRefusePlacement = {
  operator?: string;
  program_id?: string;
  binding_id?: string;
};

export type MsgRefusePlacementResponse = {
};

export type Seat = {
  holder?: string;
  machine_ids?: Uint8Array | string[];
  status?: string;
  confirmed_height?: string;
  consensus_address?: Uint8Array | string;
};

export type MsgUpdateHostMeta = {
  operator?: string;
  website?: string;
  enc_pubkey?: Uint8Array | string;
  endpoints?: string[];
};

export type MsgUpdateHostMetaResponse = {
};

export type MsgProposePublicSeat = {
  authority?: string;
  validator?: string;
  gov_proposal_id?: string;
  expiry_height?: string;
};

export type MsgCancelPublicSeatGrant = {
  authority?: string;
  gov_proposal_id?: string;
};

export type MsgCancelPublicSeatGrantResponse = {
};

export type PublicSeatGrant = {
  gov_proposal_id?: string;
  validator?: string;
  expiry_height?: string;
};

export type MsgProposePublicSeatResponse = {
};

export type MsgConfirmPublicSeat = {
  signer?: string;
  proposal_id?: string;
};

export type MsgConfirmPublicSeatResponse = {
};

export type MsgAddMachine = {
  operator?: string;
  seat_id?: string;
  replace_of?: Uint8Array | string;
  recent_height?: string;
  quote?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
};

export type MsgAddMachineResponse = {
};

export type MsgResetChallenge = {
  operator?: string;
  seat_id?: string;
  program_id?: string;
  machine_id?: Uint8Array | string;
};

export type MsgResetChallengeResponse = {
};

export type MsgSetChallengeMaxAge = {
  authority?: string;
  blocks?: string;
};

export type MsgSetChallengeMaxAgeResponse = {
};

export type MsgRevokePublicSeat = {
  authority?: string;
  seat_id?: string;
  holder?: string;
};

export type MsgRevokePublicSeatResponse = {
};

export type MsgDeregisterHost = {
  operator?: string;
};

export type MsgDeregisterHostResponse = {
};

export type QueryHostRequest = {
  pubkey?: Uint8Array | string;
};

export type QueryHostResponse = {
  operator?: string;
  endpoints?: string[];
  platform_id?: Uint8Array | string;
  website?: string;
  enc_pubkey?: Uint8Array | string;
  vanity?: string;
};

export type QuerySeatRequest = {
  seat_id?: string;
};

export type QuerySeatResponse = {
  holder?: string;
  machine_ids?: Uint8Array | string[];
  status?: string;
  confirmed_height?: string;
};

export type QueryPlacementRequest = {
  program_id?: string;
  host_operator?: string;
  binding_id?: string;
};

export type QueryPlacementResponse = {
  placement?: Placement;
};

export type QueryHostsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryHostsResponse = {
  hosts?: Host[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QuerySeatsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QuerySeatEntry = {
  seat_id?: string;
  holder?: string;
  machine_ids?: Uint8Array | string[];
  status?: string;
};

export type QuerySeatsResponse = {
  seats?: QuerySeatEntry[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryPlacementsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryPlacementsResponse = {
  placements?: Placement[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryParamsRequest = {
};

export type QueryParamsResponse = {
  tax_percent?: string;
  max_slots?: string;
  challenge_max_age_blocks?: string;
  seat_burn_amount?: string;
  compute_liveness_window?: string;
};

export type QueryRunPolicyRequest = {
  operator?: string;
};

export type QueryRunPolicyResponse = {
  none?: boolean;
  program_mode?: string;
  program_ids?: string[];
  compose_mode?: string;
  compose_hashes?: Uint8Array | string[];
};

export type QueryRunRequest = {
  operator?: string;
  program_id?: string;
};

export type QueryRunResponse = {
  none?: boolean;
  platform_id?: Uint8Array | string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  height?: string;
  challenge_set_height?: string;
  seat_id?: string;
};

export type QueryChallengeRequest = {
  seat_id?: string;
  program_id?: string;
  machine_id?: Uint8Array | string;
};

export type QueryChallengeResponse = {
  none?: boolean;
  challenge?: Uint8Array | string;
  challenge_set_height?: string;
};

export type QueryRecentBlockHashRequest = {
  height?: string;
};

export type QueryRecentBlockHashResponse = {
  none?: boolean;
  hash?: Uint8Array | string;
};

export type QueryPendingGrantsRequest = {
  validator?: string;
};

export type QueryPendingGrant = {
  gov_proposal_id?: string;
  expiry_height?: string;
  expired?: boolean;
};

export type QueryPendingGrantsResponse = {
  grants?: QueryPendingGrant[];
};

export type QueryProposalSpentRequest = {
  proposal_id?: string;
};

export type QueryProposalSpentResponse = {
  spent?: boolean;
};

export type MsgRemoveMachineId = {
  operator?: string;
  seat_id?: string;
  machine_id?: Uint8Array | string;
};

export type MsgRemoveMachineIdResponse = {
};

export type MsgSetRunPolicy = {
  operator?: string;
  program_mode?: string;
  program_ids?: string[];
  compose_mode?: string;
  compose_hashes?: Uint8Array | string[];
};

export type MsgSetRunPolicyResponse = {
};

export type MsgAttestRun = {
  operator?: string;
  program_id?: string;
  quote?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
  epoch?: string;
  seat_id?: string;
  rtmr3_events?: SecretPccsTypes.RuntimeEvent[];
};

export type MsgAttestRunResponse = {
};

export type MsgSetHostVanity = {
  operator?: string;
  name?: string;
};

export type MsgSetHostVanityResponse = {
};

export type MsgProposePlatformRollover = {
  operator?: string;
  target?: number;
  seat_id?: string;
  replace_of?: Uint8Array | string;
  recent_height?: string;
  quote?: Uint8Array | string;
  compute_sig?: Uint8Array | string;
  batch_members?: KmsBatchMemberRollover[];
  kms_multisig?: SecretProgramTypes.KmsMultiSig;
};

export type MsgProposePlatformRolloverResponse = {
  proposal_id?: string;
};

export type MsgVotePlatformRollover = {
  voter?: string;
  proposal_id?: string;
};

export type MsgVotePlatformRolloverResponse = {
};

export type MsgSetTaxPercent = {
  authority?: string;
  tax_percent?: string;
};

export type MsgSetTaxPercentResponse = {
};

export type MsgSetMaxSlots = {
  authority?: string;
  max_slots?: string;
};

export type MsgSetMaxSlotsResponse = {
};

export type MsgSetSeatBurnAmount = {
  authority?: string;
  seat_burn_amount?: string;
};

export type MsgSetSeatBurnAmountResponse = {
};

export type MsgSetComputeLivenessWindow = {
  authority?: string;
  compute_liveness_window?: string;
};

export type MsgSetComputeLivenessWindowResponse = {
};
