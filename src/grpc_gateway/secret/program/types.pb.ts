/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as CosmosBaseQueryV1beta1Pagination from "../../cosmos/base/query/v1beta1/pagination.pb";
import * as SecretPccsTypes from "../pccs/types.pb";

export type Version = {
  n?: string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  activate_height?: string;
  td_attributes?: Uint8Array | string;
  xfam?: Uint8Array | string;
};

export type Pin = {
  pubkey?: Uint8Array | string;
  endpoint?: string;
};

export type MachinePair = {
  holder?: string;
  platform_id?: Uint8Array | string;
  seat_id?: string;
};

export type WrapDenom = {
  denom?: string;
  decimals?: number;
  symbol?: string;
  vault_denom?: string;
  fee_denom?: string;
  fee_amount?: string;
};

export type Program = {
  program_id?: string;
  class?: string;
  owner?: string;
  status?: string;
  tax_eligible?: boolean;
  versions?: Version[];
  min_version?: string;
  machines?: MachinePair[];
  pins?: Pin[];
  allowed_denoms?: WrapDenom[];
  kms_policy_hash?: Uint8Array | string;
  operator_list?: string[];
  vault_addr?: Uint8Array | string;
  freeze_wrap?: boolean;
  freeze_tick?: boolean;
  freeze_checkpoint?: boolean;
  freeze_unwrap?: boolean;
  object_hash?: Uint8Array | string;
  image_approved?: boolean;
  bind_seat_id?: string;
  role?: string;
  bind_seat_lost_at?: string;
  bind_seat_lost_reason?: string;
  frozen_version_n?: string;
  freeze_seat_id?: string;
  frozen_compose_hash?: Uint8Array | string;
  lease_enabled?: boolean;
  machines_restricted?: boolean;
  gov_freeze_mask?: number;
};

export type Params = {
  keep_recent?: string;
  max_versions?: string;
  weighting?: string;
  threshold?: string;
  voting_period?: string;
  expiry_burn?: boolean;
  version_vote_fee?: string;
  kms_threshold?: string;
  kms_voting_period?: string;
  kms_one_host?: boolean;
  kms_colocation?: boolean;
};

export type Namespace = {
  id?: Uint8Array | string;
  owner?: string;
  generation?: string;
  rotating_to?: string;
  rotation_votes?: string[];
};

export type ProgramNamespace = {
  program_id?: string;
  namespace?: Namespace;
};

export type SeatFrozenProgram = {
  seat_id?: string;
  program_id?: string;
};

export type KmsCommitteeMember = {
  account?: string;
  platform_id?: Uint8Array | string;
  tee_type?: string;
  operator_id?: string;
  endpoint?: string;
  kms_measurement?: Uint8Array | string;
  compute_pubkey?: Uint8Array | string;
  quote?: Uint8Array | string;
  member_pubkey?: Uint8Array | string;
  kem_pubkey?: Uint8Array | string;
  x25519_pubkey?: Uint8Array | string;
  rtmr3?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  rtmr3_events?: SecretPccsTypes.RuntimeEvent[];
};

export type KmsMemberSig = {
  member_index?: number;
  signature?: Uint8Array | string;
};

export type KmsMultiSig = {
  sigs?: KmsMemberSig[];
};

export type KmsDealerCommit = {
  account?: string;
  commitments?: Uint8Array | string;
};

export type KmsCommitteeProposal = {
  proposal_id?: string;
  proposer?: string;
  seat_id?: string;
  body?: Uint8Array | string;
  submitted_height?: string;
  kms_threshold?: string;
  kms_voting_period?: string;
  generation?: string;
};

export type KmsBallot = {
  proposal_id?: string;
  holder?: string;
  seat_id?: string;
  kind?: string;
};

export type KmsCommitteeBinding = {
  proposal_id?: string;
  generation?: string;
  root_pubkey?: Uint8Array | string;
  height?: string;
};

export type KmsCommittee = {
  t?: number;
  n?: number;
  members?: KmsCommitteeMember[];
  generation?: string;
  root_pubkey?: Uint8Array | string;
  op?: string;
  threat_sentence?: string;
  dealer_commits?: KmsDealerCommit[];
  keygen_transcript?: Uint8Array | string;
  kms_multisig?: KmsMultiSig;
  member_self_sigs?: KmsMemberSig[];
  initial_ek_epoch?: string;
  kms_version?: number;
  max_vendor_shares?: number;
  distrust?: boolean;
};

export type AppParamsProposal = {
  proposal_id?: string;
  proposer?: string;
  submitted_height?: string;
  weighting?: string;
  threshold?: string;
  voting_period?: string;
  expiry_burn?: number;
  bind_fee?: string;
  version_vote_fee?: string;
  kms_threshold?: string;
  kms_voting_period?: string;
  yes?: string[];
};

export type KmsKeyWatermark = {
  ek_epoch?: string;
  proposal_id?: string;
  height?: string;
};

export type GenesisState = {
  params?: Params;
  programs?: Program[];
  gov_named_os_image_hash?: Uint8Array | string[];
  namespaces?: ProgramNamespace[];
  seat_frozen_programs?: SeatFrozenProgram[];
  kms_live?: KmsCommittee;
  kms_pending?: KmsCommittee;
  kms_bindings?: KmsCommitteeBinding[];
  kms_proposal?: KmsCommitteeProposal;
  kms_ballots?: KmsBallot[];
  app_params_proposal?: AppParamsProposal;
  kms_key_watermark?: KmsKeyWatermark;
  custody_floor?: string;
  os_gov_params?: OSGovParams;
  os_image_metas?: OSImageMeta[];
  os_image_proposals?: OSImageProposal[];
  os_image_ballots?: OSImageBallot[];
  os_tuple_tombstones?: Uint8Array | string[];
  os_hash_tombstones?: Uint8Array | string[];
  gov_os_images?: GovOSImage[];
  kms_pending_measurement?: KmsPendingMeasurement;
  stored_bind_fee?: string;
  instance_caps?: InstanceCap[];
  app_params_proposals?: AppParamsProposal[];
  last_proposal_id?: string;
  program_vanities?: ProgramVanity[];
};

export type ProgramVanity = {
  program_id?: string;
  name?: string;
};

export type InstanceCap = {
  program_id?: string;
  validator_operator?: string;
  max_live?: string;
};

export type KmsPendingMeasurement = {
  proposal_id?: string;
  kms_measurement?: Uint8Array | string;
  rtmr3?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
};

export type MsgBindProgram = {
  authority?: string;
  program_id?: string;
  class?: string;
  versions?: Version[];
  allowed_denoms?: string[];
  kms_policy_hash?: Uint8Array | string;
  machines?: Uint8Array | string[];
  pins?: Pin[];
  seat_id?: string;
};

export type MsgBindProgramResponse = {
};

export type MsgAddProgramVersion = {
  authority?: string;
  program_id?: string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  min_version?: string;
  delay_blocks?: string;
};

export type MsgAddProgramVersionResponse = {
  n?: string;
};

export type MsgAllowMachine = {
  authority?: string;
  program_id?: string;
  platform_id?: Uint8Array | string;
  holder?: string;
  seat_id?: string;
};

export type MsgAllowMachineResponse = {
};

export type MsgRevokeMachine = {
  authority?: string;
  program_id?: string;
  platform_id?: Uint8Array | string;
  holder?: string;
  seat_id?: string;
};

export type MsgRevokeMachineResponse = {
};

export type MsgSetProgramTax = {
  authority?: string;
  program_id?: string;
  tax_eligible?: boolean;
  role?: string;
};

export type MsgSetProgramTaxResponse = {
};

export type MsgAllowPin = {
  authority?: string;
  program_id?: string;
  pin_pubkey?: Uint8Array | string;
  endpoint?: string;
};

export type MsgAllowPinResponse = {
};

export type MsgRevokePin = {
  authority?: string;
  program_id?: string;
  pin_pubkey?: Uint8Array | string;
};

export type MsgRevokePinResponse = {
};

export type MsgFreezeProgram = {
  authority?: string;
  program_id?: string;
  freeze_wrap?: boolean;
  freeze_tick?: boolean;
  freeze_checkpoint?: boolean;
  freeze_unwrap?: boolean;
};

export type MsgFreezeProgramResponse = {
};

export type MsgSetInstanceCap = {
  authority?: string;
  program_id?: string;
  validator_operator?: string;
  max_live?: string;
};

export type MsgSetInstanceCapResponse = {
};

export type MsgNameOSImage = {
  authority?: string;
  os_image_hash?: Uint8Array | string;
  td_attributes?: Uint8Array | string;
  xfam?: Uint8Array | string;
  measurements?: OSImageMeasurement[];
  allow_migratable?: boolean;
};

export type MsgNameOSImageResponse = {
};

export type MsgSetOperatorList = {
  authority?: string;
  program_id?: string;
  operators?: string[];
};

export type MsgSetOperatorListResponse = {
};

export type MsgSetBindFee = {
  authority?: string;
  amount?: string;
};

export type MsgSetBindFeeResponse = {
};

export type MsgSetProgramVanity = {
  authority?: string;
  program_id?: string;
  name?: string;
};

export type MsgSetProgramVanityResponse = {
};

export type MsgSubmitObjectHash = {
  authority?: string;
  program_id?: string;
  hash?: Uint8Array | string;
  parent?: Uint8Array | string;
};

export type MsgSubmitObjectHashResponse = {
};

export type MsgSetWrapDenom = {
  authority?: string;
  program_id?: string;
  denom?: string;
  decimals?: number;
  symbol?: string;
  vault_denom?: string;
  fee_denom?: string;
  fee_amount?: string;
};

export type MsgSetWrapDenomResponse = {
};

export type MsgForceNamespaceRotation = {
  program_id?: string;
  namespace_id?: Uint8Array | string;
  expected_target?: string;
  member?: string;
};

export type MsgForceNamespaceRotationResponse = {
};

export type MsgRebindProgramSeat = {
  owner?: string;
  program_id?: string;
  new_seat_id?: string;
};

export type MsgRebindProgramSeatResponse = {
};

export type MsgProposeKmsCommittee = {
  authority?: string;
  t?: number;
  n?: number;
  op?: string;
  root_pubkey?: Uint8Array | string;
  members?: KmsCommitteeMember[];
  threat_sentence?: string;
  keygen_transcript?: Uint8Array | string;
  kms_multisig?: KmsMultiSig;
  member_self_sigs?: KmsMemberSig[];
  initial_ek_epoch?: string;
  kms_version?: number;
  max_vendor_shares?: number;
  distrust?: boolean;
};

export type MsgProposeKmsCommitteeResponse = {
  proposal_id?: string;
};

export type MsgVoteKmsCommittee = {
  authority?: string;
  proposal_id?: string;
  seat_id?: string;
};

export type MsgVoteKmsCommitteeResponse = {
};

export type MsgKmsDealerCommit = {
  account?: string;
  commitments?: Uint8Array | string;
};

export type MsgAbortKmsCommittee = {
  authority?: string;
  proposal_id?: string;
};

export type MsgAbortKmsCommitteeResponse = {
};

export type MsgProposeAppStoreParams = {
  authority?: string;
  weighting?: string;
  threshold?: string;
  voting_period?: string;
  expiry_burn?: number;
  bind_fee?: string;
  version_vote_fee?: string;
  kms_threshold?: string;
  kms_voting_period?: string;
};

export type MsgProposeAppStoreParamsResponse = {
  proposal_id?: string;
};

export type MsgVoteProgram = {
  authority?: string;
  proposal_id?: string;
  seat_id?: string;
};

export type MsgVoteProgramResponse = {
};

export type MsgSetProgramLeaseEnabled = {
  authority?: string;
  program_id?: string;
  lease_enabled?: boolean;
};

export type MsgSetProgramLeaseEnabledResponse = {
};

export type MsgSetKmsColocation = {
  authority?: string;
  kms_colocation?: boolean;
};

export type MsgSetKmsColocationResponse = {
};

export type MsgSetKeepRecent = {
  authority?: string;
  keep_recent?: string;
};

export type MsgSetKeepRecentResponse = {
};

export type MsgSetMaxVersions = {
  authority?: string;
  max_versions?: string;
};

export type MsgSetMaxVersionsResponse = {
};

export type MsgKmsDealerCommitResponse = {
};

export type MsgCompleteNamespaceRotation = {
  program_id?: string;
  quote?: Uint8Array | string;
  signer?: string;
  rtmr3_events?: SecretPccsTypes.RuntimeEvent[];
};

export type MsgCompleteNamespaceRotationResponse = {
};

export type QueryProgramRequest = {
  program_id?: string;
};

export type QueryProgramResponse = {
  program?: Program;
  vanity?: string;
};

export type QueryVersionsRequest = {
  program_id?: string;
};

export type QueryVersionsResponse = {
  versions?: Version[];
  min_version?: string;
};

export type QueryMachinesRequest = {
  program_id?: string;
};

export type QueryMachinesResponse = {
  machines?: MachinePair[];
};

export type QueryPinsRequest = {
  program_id?: string;
};

export type QueryPinsResponse = {
  pins?: Pin[];
};

export type QueryProgramsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
};

export type QueryProgramsResponse = {
  programs?: Program[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryParamsRequest = {
};

export type QueryParamsResponse = {
  keep_recent?: string;
  max_versions?: string;
  weighting?: string;
  threshold?: string;
  voting_period?: string;
  expiry_burn?: boolean;
  version_vote_fee?: string;
  kms_threshold?: string;
  kms_voting_period?: string;
  kms_one_host?: boolean;
  kms_colocation?: boolean;
};

export type QueryBindFeeRequest = {
};

export type QueryBindFeeResponse = {
  set?: boolean;
  amount?: string;
};

export type QueryGovOSRequest = {
};

export type OSImageMeasurement = {
  mrtd?: Uint8Array | string;
  rtmr0?: Uint8Array | string;
  rtmr1?: Uint8Array | string;
  rtmr2?: Uint8Array | string;
};

export type GovOSImage = {
  os_image_hash?: Uint8Array | string;
  td_attributes?: Uint8Array | string;
  xfam?: Uint8Array | string;
  measurements?: OSImageMeasurement[];
};

export type QueryGovOSResponse = {
  images?: GovOSImage[];
};

export type KmsMemberInfo = {
  account?: string;
  platform_id?: string;
  tee_type?: string;
  operator_id?: string;
  endpoint?: string;
  kms_measurement?: Uint8Array | string;
  compute_pubkey?: Uint8Array | string;
  quote?: Uint8Array | string;
  member_pubkey?: Uint8Array | string;
  kem_pubkey?: Uint8Array | string;
  x25519_pubkey?: Uint8Array | string;
  name?: string;
};

export type QueryKmsMembersRequest = {
};

export type QueryKmsMembersResponse = {
  members?: KmsMemberInfo[];
};

export type QueryKmsPendingRequest = {
};

export type QueryKmsPendingResponse = {
  pending?: KmsCommitteeProposal;
};

export type QueryKmsActivationsRequest = {
};

export type QueryKmsActivationsResponse = {
  activations?: KmsCommitteeBinding[];
};

export type OSImageProvenance = {
  git_repo?: string;
  git_commit?: string;
  build_manifest_sha256?: Uint8Array | string;
  release_tag?: string;
  cve_ids?: string[];
};

export type OSImageMeta = {
  os_image_hash?: Uint8Array | string;
  status?: string;
  sunset_height?: string;
  named_height?: string;
  named_by?: string;
  proposal_id?: string;
  track?: string;
  provenance?: OSImageProvenance;
  deprecated_height?: string;
  revoked_height?: string;
  reason?: string;
};

export type OSImageProposal = {
  proposal_id?: string;
  kind?: string;
  status?: string;
  proposer?: string;
  seat_id?: string;
  submitted_height?: string;
  voting_end_height?: string;
  activate_after_height?: string;
  track?: string;
  os_image_hash?: Uint8Array | string;
  td_attributes?: Uint8Array | string;
  xfam?: Uint8Array | string;
  measurements?: OSImageMeasurement[];
  provenance?: OSImageProvenance;
  sunset_height?: string;
  program_id?: string;
  compose_hash?: Uint8Array | string;
  min_version?: string;
  delay_blocks?: string;
  reason?: string;
  threshold_snapshot?: string;
  small_set_quorum_snapshot?: number;
  min_seat_voters_snapshot?: number;
  evict_leases?: boolean;
};

export type OSImageBallot = {
  proposal_id?: string;
  holder?: string;
  seat_id?: string;
  height?: string;
};

export type OSGovParams = {
  threshold?: string;
  small_set_quorum?: number;
  min_seat_voters?: number;
  voting_period?: string;
  patch_timelock_blocks?: string;
  major_timelock_blocks?: string;
  program_update_timelock_blocks?: string;
  min_sunset_blocks?: string;
  emergency_fast_path_enabled?: boolean;
  emergency_fast_path_threshold?: string;
  paused?: boolean;
};

export type MsgProposeOSImage = {
  authority?: string;
  track?: string;
  os_image_hash?: Uint8Array | string;
  td_attributes?: Uint8Array | string;
  xfam?: Uint8Array | string;
  measurements?: OSImageMeasurement[];
  provenance?: OSImageProvenance;
};

export type MsgProposeOSImageResponse = {
  proposal_id?: string;
};

export type MsgVoteOSImage = {
  authority?: string;
  proposal_id?: string;
  seat_id?: string;
};

export type MsgVoteOSImageResponse = {
};

export type MsgDeprecateOSImage = {
  authority?: string;
  os_image_hash?: Uint8Array | string;
  sunset_height?: string;
  reason?: string;
};

export type MsgDeprecateOSImageResponse = {
  proposal_id?: string;
};

export type MsgEmergencyRevokeOSImage = {
  authority?: string;
  os_image_hash?: Uint8Array | string;
  evict_leases?: boolean;
  reason?: string;
};

export type MsgEmergencyRevokeOSImageResponse = {
  evicted_leases?: string;
  proposal_id?: string;
};

export type MsgVetoOSImageProposal = {
  authority?: string;
  proposal_id?: string;
  tombstone_hash?: boolean;
  reason?: string;
};

export type MsgVetoOSImageProposalResponse = {
};

export type MsgSetOSGovPaused = {
  authority?: string;
  paused?: boolean;
  cancel_pending?: boolean;
  reason?: string;
};

export type MsgSetOSGovPausedResponse = {
  canceled_proposals?: string;
};

export type MsgUpdateOSGovParams = {
  authority?: string;
  params?: OSGovParams;
};

export type MsgUpdateOSGovParamsResponse = {
};

export type MsgProposeProgramUpdate = {
  authority?: string;
  program_id?: string;
  os_image_hash?: Uint8Array | string;
  compose_hash?: Uint8Array | string;
  min_version?: string;
  delay_blocks?: string;
  reason?: string;
};

export type MsgProposeProgramUpdateResponse = {
  proposal_id?: string;
};

export type QueryOSImageMetaRequest = {
  os_image_hash?: string;
};

export type QueryOSImageMetaResponse = {
  images?: OSImageMeta[];
};

export type QueryOSImageProposalRequest = {
  proposal_id?: string;
};

export type QueryOSImageProposalResponse = {
  proposal?: OSImageProposal;
  ballots?: OSImageBallot[];
};

export type QueryOSImageProposalsRequest = {
  pagination?: CosmosBaseQueryV1beta1Pagination.PageRequest;
  status?: string;
};

export type QueryOSImageProposalsResponse = {
  proposals?: OSImageProposal[];
  pagination?: CosmosBaseQueryV1beta1Pagination.PageResponse;
};

export type QueryOSGovParamsRequest = {
};

export type QueryOSGovParamsResponse = {
  params?: OSGovParams;
};
