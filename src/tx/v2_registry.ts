// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { Msg } from "./types";
import {
  MsgAcquireWriter as Pb_Checkpoint_MsgAcquireWriter,
  MsgRenewWriter as Pb_Checkpoint_MsgRenewWriter,
  MsgReleaseWriter as Pb_Checkpoint_MsgReleaseWriter,
  MsgTick as Pb_Checkpoint_MsgTick,
  MsgCheckpoint as Pb_Checkpoint_MsgCheckpoint,
  MsgSetLeaseTTL as Pb_Checkpoint_MsgSetLeaseTTL,
  MsgSetWithdrawalFee as Pb_Checkpoint_MsgSetWithdrawalFee,
  MsgUpdateParams as Pb_Checkpoint_MsgUpdateParams,
} from "../protobuf/secret/checkpoint/checkpoint";
import {
  MsgAcquireWriter,
  MsgAcquireWriterParams,
  MsgRenewWriter,
  MsgRenewWriterParams,
  MsgReleaseWriter,
  MsgReleaseWriterParams,
  MsgTick,
  MsgTickParams,
  MsgCheckpoint,
  MsgCheckpointParams,
  MsgSetLeaseTTL,
  MsgSetLeaseTTLParams,
  MsgSetWithdrawalFee,
  MsgSetWithdrawalFeeParams,
  MsgUpdateCheckpointParams,
  MsgUpdateCheckpointParamsParams,
} from "./checkpoint";
import {
  MsgRegisterHost as Pb_Host_MsgRegisterHost,
  MsgUpdateHostMeta as Pb_Host_MsgUpdateHostMeta,
  MsgProposePlacement as Pb_Host_MsgProposePlacement,
  MsgAcceptPlacement as Pb_Host_MsgAcceptPlacement,
  MsgRefusePlacement as Pb_Host_MsgRefusePlacement,
  MsgProposePublicSeat as Pb_Host_MsgProposePublicSeat,
  MsgConfirmPublicSeat as Pb_Host_MsgConfirmPublicSeat,
  MsgCancelPublicSeatGrant as Pb_Host_MsgCancelPublicSeatGrant,
  MsgAddMachine as Pb_Host_MsgAddMachine,
  MsgResetChallenge as Pb_Host_MsgResetChallenge,
  MsgSetChallengeMaxAge as Pb_Host_MsgSetChallengeMaxAge,
  MsgRevokePublicSeat as Pb_Host_MsgRevokePublicSeat,
  MsgDeregisterHost as Pb_Host_MsgDeregisterHost,
  MsgRemoveMachineId as Pb_Host_MsgRemoveMachineId,
  MsgSetRunPolicy as Pb_Host_MsgSetRunPolicy,
  MsgAttestRun as Pb_Host_MsgAttestRun,
  MsgSetHostVanity as Pb_Host_MsgSetHostVanity,
  MsgProposePlatformRollover as Pb_Host_MsgProposePlatformRollover,
  MsgVotePlatformRollover as Pb_Host_MsgVotePlatformRollover,
  MsgSetTaxPercent as Pb_Host_MsgSetTaxPercent,
  MsgSetMaxSlots as Pb_Host_MsgSetMaxSlots,
  MsgSetSeatBurnAmount as Pb_Host_MsgSetSeatBurnAmount,
  MsgSetComputeLivenessWindow as Pb_Host_MsgSetComputeLivenessWindow,
} from "../protobuf/secret/host/host";
import {
  MsgRegisterHost,
  MsgRegisterHostParams,
  MsgUpdateHostMeta,
  MsgUpdateHostMetaParams,
  MsgProposePlacement,
  MsgProposePlacementParams,
  MsgAcceptPlacement,
  MsgAcceptPlacementParams,
  MsgRefusePlacement,
  MsgRefusePlacementParams,
  MsgProposePublicSeat,
  MsgProposePublicSeatParams,
  MsgConfirmPublicSeat,
  MsgConfirmPublicSeatParams,
  MsgCancelPublicSeatGrant,
  MsgCancelPublicSeatGrantParams,
  MsgAddMachine,
  MsgAddMachineParams,
  MsgResetChallenge,
  MsgResetChallengeParams,
  MsgSetChallengeMaxAge,
  MsgSetChallengeMaxAgeParams,
  MsgRevokePublicSeat,
  MsgRevokePublicSeatParams,
  MsgDeregisterHost,
  MsgDeregisterHostParams,
  MsgRemoveMachineId,
  MsgRemoveMachineIdParams,
  MsgSetRunPolicy,
  MsgSetRunPolicyParams,
  MsgAttestRun,
  MsgAttestRunParams,
  MsgSetHostVanity,
  MsgSetHostVanityParams,
  MsgProposePlatformRollover,
  MsgProposePlatformRolloverParams,
  MsgVotePlatformRollover,
  MsgVotePlatformRolloverParams,
  MsgSetTaxPercent,
  MsgSetTaxPercentParams,
  MsgSetMaxSlots,
  MsgSetMaxSlotsParams,
  MsgSetSeatBurnAmount,
  MsgSetSeatBurnAmountParams,
  MsgSetComputeLivenessWindow,
  MsgSetComputeLivenessWindowParams,
} from "./host";
import {
  MsgClaimLegacyUnwrap as Pb_Legacyunwrap_MsgClaimLegacyUnwrap,
  MsgConfigureLegacyUnwrap as Pb_Legacyunwrap_MsgConfigureLegacyUnwrap,
  MsgPauseLegacyUnwrap as Pb_Legacyunwrap_MsgPauseLegacyUnwrap,
  MsgCloseAndBurnLegacyUnwrap as Pb_Legacyunwrap_MsgCloseAndBurnLegacyUnwrap,
} from "../protobuf/secret/legacyunwrap/legacyunwrap";
import {
  MsgClaimLegacyUnwrap,
  MsgClaimLegacyUnwrapParams,
  MsgConfigureLegacyUnwrap,
  MsgConfigureLegacyUnwrapParams,
  MsgPauseLegacyUnwrap,
  MsgPauseLegacyUnwrapParams,
  MsgCloseAndBurnLegacyUnwrap,
  MsgCloseAndBurnLegacyUnwrapParams,
} from "./legacyunwrap";
import {
  MsgUpsertPcsCert as Pb_Pccs_MsgUpsertPcsCert,
  MsgUpsertTcbInfo as Pb_Pccs_MsgUpsertTcbInfo,
  MsgUpsertQeIdentity as Pb_Pccs_MsgUpsertQeIdentity,
  MsgUpsertCrl as Pb_Pccs_MsgUpsertCrl,
  MsgSetComputeKey as Pb_Pccs_MsgSetComputeKey,
  MsgSetAllowedAdvisories as Pb_Pccs_MsgSetAllowedAdvisories,
  MsgSetMaxTcbEvaluationNumber as Pb_Pccs_MsgSetMaxTcbEvaluationNumber,
} from "../protobuf/secret/pccs/pccs";
import {
  MsgUpsertPcsCert,
  MsgUpsertPcsCertParams,
  MsgUpsertTcbInfo,
  MsgUpsertTcbInfoParams,
  MsgUpsertQeIdentity,
  MsgUpsertQeIdentityParams,
  MsgUpsertCrl,
  MsgUpsertCrlParams,
  MsgSetComputeKey,
  MsgSetComputeKeyParams,
  MsgSetAllowedAdvisories,
  MsgSetAllowedAdvisoriesParams,
  MsgSetMaxTcbEvaluationNumber,
  MsgSetMaxTcbEvaluationNumberParams,
} from "./pccs";
import {
  MsgBindProgram as Pb_Program_MsgBindProgram,
  MsgAddProgramVersion as Pb_Program_MsgAddProgramVersion,
  MsgAllowMachine as Pb_Program_MsgAllowMachine,
  MsgRevokeMachine as Pb_Program_MsgRevokeMachine,
  MsgSetProgramTax as Pb_Program_MsgSetProgramTax,
  MsgAllowPin as Pb_Program_MsgAllowPin,
  MsgRevokePin as Pb_Program_MsgRevokePin,
  MsgFreezeProgram as Pb_Program_MsgFreezeProgram,
  MsgSetInstanceCap as Pb_Program_MsgSetInstanceCap,
  MsgNameOSImage as Pb_Program_MsgNameOSImage,
  MsgSetOperatorList as Pb_Program_MsgSetOperatorList,
  MsgSetBindFee as Pb_Program_MsgSetBindFee,
  MsgSetProgramVanity as Pb_Program_MsgSetProgramVanity,
  MsgSubmitObjectHash as Pb_Program_MsgSubmitObjectHash,
  MsgSetWrapDenom as Pb_Program_MsgSetWrapDenom,
  MsgForceNamespaceRotation as Pb_Program_MsgForceNamespaceRotation,
  MsgRebindProgramSeat as Pb_Program_MsgRebindProgramSeat,
  MsgProposeKmsCommittee as Pb_Program_MsgProposeKmsCommittee,
  MsgVoteKmsCommittee as Pb_Program_MsgVoteKmsCommittee,
  MsgKmsDealerCommit as Pb_Program_MsgKmsDealerCommit,
  MsgCompleteNamespaceRotation as Pb_Program_MsgCompleteNamespaceRotation,
  MsgAbortKmsCommittee as Pb_Program_MsgAbortKmsCommittee,
  MsgProposeAppStoreParams as Pb_Program_MsgProposeAppStoreParams,
  MsgVoteProgram as Pb_Program_MsgVoteProgram,
  MsgSetProgramLeaseEnabled as Pb_Program_MsgSetProgramLeaseEnabled,
  MsgSetKmsColocation as Pb_Program_MsgSetKmsColocation,
  MsgSetKeepRecent as Pb_Program_MsgSetKeepRecent,
  MsgSetMaxVersions as Pb_Program_MsgSetMaxVersions,
  MsgProposeOSImage as Pb_Program_MsgProposeOSImage,
  MsgVoteOSImage as Pb_Program_MsgVoteOSImage,
  MsgDeprecateOSImage as Pb_Program_MsgDeprecateOSImage,
  MsgEmergencyRevokeOSImage as Pb_Program_MsgEmergencyRevokeOSImage,
  MsgVetoOSImageProposal as Pb_Program_MsgVetoOSImageProposal,
  MsgSetOSGovPaused as Pb_Program_MsgSetOSGovPaused,
  MsgUpdateOSGovParams as Pb_Program_MsgUpdateOSGovParams,
  MsgProposeProgramUpdate as Pb_Program_MsgProposeProgramUpdate,
} from "../protobuf/secret/program/program";
import {
  MsgBindProgram,
  MsgBindProgramParams,
  MsgAddProgramVersion,
  MsgAddProgramVersionParams,
  MsgAllowMachine,
  MsgAllowMachineParams,
  MsgRevokeMachine,
  MsgRevokeMachineParams,
  MsgSetProgramTax,
  MsgSetProgramTaxParams,
  MsgAllowPin,
  MsgAllowPinParams,
  MsgRevokePin,
  MsgRevokePinParams,
  MsgFreezeProgram,
  MsgFreezeProgramParams,
  MsgSetInstanceCap,
  MsgSetInstanceCapParams,
  MsgNameOSImage,
  MsgNameOSImageParams,
  MsgSetOperatorList,
  MsgSetOperatorListParams,
  MsgSetBindFee,
  MsgSetBindFeeParams,
  MsgSetProgramVanity,
  MsgSetProgramVanityParams,
  MsgSubmitObjectHash,
  MsgSubmitObjectHashParams,
  MsgSetWrapDenom,
  MsgSetWrapDenomParams,
  MsgForceNamespaceRotation,
  MsgForceNamespaceRotationParams,
  MsgRebindProgramSeat,
  MsgRebindProgramSeatParams,
  MsgProposeKmsCommittee,
  MsgProposeKmsCommitteeParams,
  MsgVoteKmsCommittee,
  MsgVoteKmsCommitteeParams,
  MsgKmsDealerCommit,
  MsgKmsDealerCommitParams,
  MsgCompleteNamespaceRotation,
  MsgCompleteNamespaceRotationParams,
  MsgAbortKmsCommittee,
  MsgAbortKmsCommitteeParams,
  MsgProposeAppStoreParams,
  MsgProposeAppStoreParamsParams,
  MsgVoteProgram,
  MsgVoteProgramParams,
  MsgSetProgramLeaseEnabled,
  MsgSetProgramLeaseEnabledParams,
  MsgSetKmsColocation,
  MsgSetKmsColocationParams,
  MsgSetKeepRecent,
  MsgSetKeepRecentParams,
  MsgSetMaxVersions,
  MsgSetMaxVersionsParams,
  MsgProposeOSImage,
  MsgProposeOSImageParams,
  MsgVoteOSImage,
  MsgVoteOSImageParams,
  MsgDeprecateOSImage,
  MsgDeprecateOSImageParams,
  MsgEmergencyRevokeOSImage,
  MsgEmergencyRevokeOSImageParams,
  MsgVetoOSImageProposal,
  MsgVetoOSImageProposalParams,
  MsgSetOSGovPaused,
  MsgSetOSGovPausedParams,
  MsgUpdateOSGovParams,
  MsgUpdateOSGovParamsParams,
  MsgProposeProgramUpdate,
  MsgProposeProgramUpdateParams,
} from "./program";
import {
  MsgWrap as Pb_Vault_MsgWrap,
} from "../protobuf/secret/vault/vault";
import {
  MsgWrap,
  MsgWrapParams,
} from "./vault";

export type V2MsgDecoder = { decode(input: Uint8Array): unknown };

/** All Secret Network v2.0 Msg decoders keyed by protobuf type URL. */
export const V2MsgRegistryEntries: ReadonlyArray<[string, V2MsgDecoder]> = [
  ["/secret.checkpoint.MsgAcquireWriter", Pb_Checkpoint_MsgAcquireWriter],
  ["/secret.checkpoint.MsgRenewWriter", Pb_Checkpoint_MsgRenewWriter],
  ["/secret.checkpoint.MsgReleaseWriter", Pb_Checkpoint_MsgReleaseWriter],
  ["/secret.checkpoint.MsgTick", Pb_Checkpoint_MsgTick],
  ["/secret.checkpoint.MsgCheckpoint", Pb_Checkpoint_MsgCheckpoint],
  ["/secret.checkpoint.MsgSetLeaseTTL", Pb_Checkpoint_MsgSetLeaseTTL],
  ["/secret.checkpoint.MsgSetWithdrawalFee", Pb_Checkpoint_MsgSetWithdrawalFee],
  ["/secret.checkpoint.MsgUpdateParams", Pb_Checkpoint_MsgUpdateParams],
  ["/secret.host.MsgRegisterHost", Pb_Host_MsgRegisterHost],
  ["/secret.host.MsgUpdateHostMeta", Pb_Host_MsgUpdateHostMeta],
  ["/secret.host.MsgProposePlacement", Pb_Host_MsgProposePlacement],
  ["/secret.host.MsgAcceptPlacement", Pb_Host_MsgAcceptPlacement],
  ["/secret.host.MsgRefusePlacement", Pb_Host_MsgRefusePlacement],
  ["/secret.host.MsgProposePublicSeat", Pb_Host_MsgProposePublicSeat],
  ["/secret.host.MsgConfirmPublicSeat", Pb_Host_MsgConfirmPublicSeat],
  ["/secret.host.MsgCancelPublicSeatGrant", Pb_Host_MsgCancelPublicSeatGrant],
  ["/secret.host.MsgAddMachine", Pb_Host_MsgAddMachine],
  ["/secret.host.MsgResetChallenge", Pb_Host_MsgResetChallenge],
  ["/secret.host.MsgSetChallengeMaxAge", Pb_Host_MsgSetChallengeMaxAge],
  ["/secret.host.MsgRevokePublicSeat", Pb_Host_MsgRevokePublicSeat],
  ["/secret.host.MsgDeregisterHost", Pb_Host_MsgDeregisterHost],
  ["/secret.host.MsgRemoveMachineId", Pb_Host_MsgRemoveMachineId],
  ["/secret.host.MsgSetRunPolicy", Pb_Host_MsgSetRunPolicy],
  ["/secret.host.MsgAttestRun", Pb_Host_MsgAttestRun],
  ["/secret.host.MsgSetHostVanity", Pb_Host_MsgSetHostVanity],
  ["/secret.host.MsgProposePlatformRollover", Pb_Host_MsgProposePlatformRollover],
  ["/secret.host.MsgVotePlatformRollover", Pb_Host_MsgVotePlatformRollover],
  ["/secret.host.MsgSetTaxPercent", Pb_Host_MsgSetTaxPercent],
  ["/secret.host.MsgSetMaxSlots", Pb_Host_MsgSetMaxSlots],
  ["/secret.host.MsgSetSeatBurnAmount", Pb_Host_MsgSetSeatBurnAmount],
  ["/secret.host.MsgSetComputeLivenessWindow", Pb_Host_MsgSetComputeLivenessWindow],
  ["/secret.legacyunwrap.MsgClaimLegacyUnwrap", Pb_Legacyunwrap_MsgClaimLegacyUnwrap],
  ["/secret.legacyunwrap.MsgConfigureLegacyUnwrap", Pb_Legacyunwrap_MsgConfigureLegacyUnwrap],
  ["/secret.legacyunwrap.MsgPauseLegacyUnwrap", Pb_Legacyunwrap_MsgPauseLegacyUnwrap],
  ["/secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap", Pb_Legacyunwrap_MsgCloseAndBurnLegacyUnwrap],
  ["/secret.pccs.MsgUpsertPcsCert", Pb_Pccs_MsgUpsertPcsCert],
  ["/secret.pccs.MsgUpsertTcbInfo", Pb_Pccs_MsgUpsertTcbInfo],
  ["/secret.pccs.MsgUpsertQeIdentity", Pb_Pccs_MsgUpsertQeIdentity],
  ["/secret.pccs.MsgUpsertCrl", Pb_Pccs_MsgUpsertCrl],
  ["/secret.pccs.MsgSetComputeKey", Pb_Pccs_MsgSetComputeKey],
  ["/secret.pccs.MsgSetAllowedAdvisories", Pb_Pccs_MsgSetAllowedAdvisories],
  ["/secret.pccs.MsgSetMaxTcbEvaluationNumber", Pb_Pccs_MsgSetMaxTcbEvaluationNumber],
  ["/secret.program.MsgBindProgram", Pb_Program_MsgBindProgram],
  ["/secret.program.MsgAddProgramVersion", Pb_Program_MsgAddProgramVersion],
  ["/secret.program.MsgAllowMachine", Pb_Program_MsgAllowMachine],
  ["/secret.program.MsgRevokeMachine", Pb_Program_MsgRevokeMachine],
  ["/secret.program.MsgSetProgramTax", Pb_Program_MsgSetProgramTax],
  ["/secret.program.MsgAllowPin", Pb_Program_MsgAllowPin],
  ["/secret.program.MsgRevokePin", Pb_Program_MsgRevokePin],
  ["/secret.program.MsgFreezeProgram", Pb_Program_MsgFreezeProgram],
  ["/secret.program.MsgSetInstanceCap", Pb_Program_MsgSetInstanceCap],
  ["/secret.program.MsgNameOSImage", Pb_Program_MsgNameOSImage],
  ["/secret.program.MsgSetOperatorList", Pb_Program_MsgSetOperatorList],
  ["/secret.program.MsgSetBindFee", Pb_Program_MsgSetBindFee],
  ["/secret.program.MsgSetProgramVanity", Pb_Program_MsgSetProgramVanity],
  ["/secret.program.MsgSubmitObjectHash", Pb_Program_MsgSubmitObjectHash],
  ["/secret.program.MsgSetWrapDenom", Pb_Program_MsgSetWrapDenom],
  ["/secret.program.MsgForceNamespaceRotation", Pb_Program_MsgForceNamespaceRotation],
  ["/secret.program.MsgRebindProgramSeat", Pb_Program_MsgRebindProgramSeat],
  ["/secret.program.MsgProposeKmsCommittee", Pb_Program_MsgProposeKmsCommittee],
  ["/secret.program.MsgVoteKmsCommittee", Pb_Program_MsgVoteKmsCommittee],
  ["/secret.program.MsgKmsDealerCommit", Pb_Program_MsgKmsDealerCommit],
  ["/secret.program.MsgCompleteNamespaceRotation", Pb_Program_MsgCompleteNamespaceRotation],
  ["/secret.program.MsgAbortKmsCommittee", Pb_Program_MsgAbortKmsCommittee],
  ["/secret.program.MsgProposeAppStoreParams", Pb_Program_MsgProposeAppStoreParams],
  ["/secret.program.MsgVoteProgram", Pb_Program_MsgVoteProgram],
  ["/secret.program.MsgSetProgramLeaseEnabled", Pb_Program_MsgSetProgramLeaseEnabled],
  ["/secret.program.MsgSetKmsColocation", Pb_Program_MsgSetKmsColocation],
  ["/secret.program.MsgSetKeepRecent", Pb_Program_MsgSetKeepRecent],
  ["/secret.program.MsgSetMaxVersions", Pb_Program_MsgSetMaxVersions],
  ["/secret.program.MsgProposeOSImage", Pb_Program_MsgProposeOSImage],
  ["/secret.program.MsgVoteOSImage", Pb_Program_MsgVoteOSImage],
  ["/secret.program.MsgDeprecateOSImage", Pb_Program_MsgDeprecateOSImage],
  ["/secret.program.MsgEmergencyRevokeOSImage", Pb_Program_MsgEmergencyRevokeOSImage],
  ["/secret.program.MsgVetoOSImageProposal", Pb_Program_MsgVetoOSImageProposal],
  ["/secret.program.MsgSetOSGovPaused", Pb_Program_MsgSetOSGovPaused],
  ["/secret.program.MsgUpdateOSGovParams", Pb_Program_MsgUpdateOSGovParams],
  ["/secret.program.MsgProposeProgramUpdate", Pb_Program_MsgProposeProgramUpdate],
  ["/secret.vault.MsgWrap", Pb_Vault_MsgWrap],
];

export interface V2SingleMsgTx<TParams, TOptions, TResp, TSimResp> {
  (params: TParams, options?: TOptions): Promise<TResp>;
  simulate: (params: TParams, options?: TOptions) => Promise<TSimResp>;
}

export type V2TxModules<TOptions, TResp, TSimResp> = {
  checkpoint: {
    acquireWriter: V2SingleMsgTx<MsgAcquireWriterParams, TOptions, TResp, TSimResp>;
    renewWriter: V2SingleMsgTx<MsgRenewWriterParams, TOptions, TResp, TSimResp>;
    releaseWriter: V2SingleMsgTx<MsgReleaseWriterParams, TOptions, TResp, TSimResp>;
    tick: V2SingleMsgTx<MsgTickParams, TOptions, TResp, TSimResp>;
    checkpoint: V2SingleMsgTx<MsgCheckpointParams, TOptions, TResp, TSimResp>;
    setLeaseTTL: V2SingleMsgTx<MsgSetLeaseTTLParams, TOptions, TResp, TSimResp>;
    setWithdrawalFee: V2SingleMsgTx<MsgSetWithdrawalFeeParams, TOptions, TResp, TSimResp>;
    updateParams: V2SingleMsgTx<MsgUpdateCheckpointParamsParams, TOptions, TResp, TSimResp>;
  };
  host: {
    registerHost: V2SingleMsgTx<MsgRegisterHostParams, TOptions, TResp, TSimResp>;
    updateHostMeta: V2SingleMsgTx<MsgUpdateHostMetaParams, TOptions, TResp, TSimResp>;
    proposePlacement: V2SingleMsgTx<MsgProposePlacementParams, TOptions, TResp, TSimResp>;
    acceptPlacement: V2SingleMsgTx<MsgAcceptPlacementParams, TOptions, TResp, TSimResp>;
    refusePlacement: V2SingleMsgTx<MsgRefusePlacementParams, TOptions, TResp, TSimResp>;
    proposePublicSeat: V2SingleMsgTx<MsgProposePublicSeatParams, TOptions, TResp, TSimResp>;
    confirmPublicSeat: V2SingleMsgTx<MsgConfirmPublicSeatParams, TOptions, TResp, TSimResp>;
    cancelPublicSeatGrant: V2SingleMsgTx<MsgCancelPublicSeatGrantParams, TOptions, TResp, TSimResp>;
    addMachine: V2SingleMsgTx<MsgAddMachineParams, TOptions, TResp, TSimResp>;
    resetChallenge: V2SingleMsgTx<MsgResetChallengeParams, TOptions, TResp, TSimResp>;
    setChallengeMaxAge: V2SingleMsgTx<MsgSetChallengeMaxAgeParams, TOptions, TResp, TSimResp>;
    revokePublicSeat: V2SingleMsgTx<MsgRevokePublicSeatParams, TOptions, TResp, TSimResp>;
    deregisterHost: V2SingleMsgTx<MsgDeregisterHostParams, TOptions, TResp, TSimResp>;
    removeMachineId: V2SingleMsgTx<MsgRemoveMachineIdParams, TOptions, TResp, TSimResp>;
    setRunPolicy: V2SingleMsgTx<MsgSetRunPolicyParams, TOptions, TResp, TSimResp>;
    attestRun: V2SingleMsgTx<MsgAttestRunParams, TOptions, TResp, TSimResp>;
    setHostVanity: V2SingleMsgTx<MsgSetHostVanityParams, TOptions, TResp, TSimResp>;
    proposePlatformRollover: V2SingleMsgTx<MsgProposePlatformRolloverParams, TOptions, TResp, TSimResp>;
    votePlatformRollover: V2SingleMsgTx<MsgVotePlatformRolloverParams, TOptions, TResp, TSimResp>;
    setTaxPercent: V2SingleMsgTx<MsgSetTaxPercentParams, TOptions, TResp, TSimResp>;
    setMaxSlots: V2SingleMsgTx<MsgSetMaxSlotsParams, TOptions, TResp, TSimResp>;
    setSeatBurnAmount: V2SingleMsgTx<MsgSetSeatBurnAmountParams, TOptions, TResp, TSimResp>;
    setComputeLivenessWindow: V2SingleMsgTx<MsgSetComputeLivenessWindowParams, TOptions, TResp, TSimResp>;
  };
  legacyunwrap: {
    claimLegacyUnwrap: V2SingleMsgTx<MsgClaimLegacyUnwrapParams, TOptions, TResp, TSimResp>;
    configureLegacyUnwrap: V2SingleMsgTx<MsgConfigureLegacyUnwrapParams, TOptions, TResp, TSimResp>;
    pauseLegacyUnwrap: V2SingleMsgTx<MsgPauseLegacyUnwrapParams, TOptions, TResp, TSimResp>;
    closeAndBurnLegacyUnwrap: V2SingleMsgTx<MsgCloseAndBurnLegacyUnwrapParams, TOptions, TResp, TSimResp>;
  };
  pccs: {
    upsertPcsCert: V2SingleMsgTx<MsgUpsertPcsCertParams, TOptions, TResp, TSimResp>;
    upsertTcbInfo: V2SingleMsgTx<MsgUpsertTcbInfoParams, TOptions, TResp, TSimResp>;
    upsertQeIdentity: V2SingleMsgTx<MsgUpsertQeIdentityParams, TOptions, TResp, TSimResp>;
    upsertCrl: V2SingleMsgTx<MsgUpsertCrlParams, TOptions, TResp, TSimResp>;
    setComputeKey: V2SingleMsgTx<MsgSetComputeKeyParams, TOptions, TResp, TSimResp>;
    setAllowedAdvisories: V2SingleMsgTx<MsgSetAllowedAdvisoriesParams, TOptions, TResp, TSimResp>;
    setMaxTcbEvaluationNumber: V2SingleMsgTx<MsgSetMaxTcbEvaluationNumberParams, TOptions, TResp, TSimResp>;
  };
  program: {
    bindProgram: V2SingleMsgTx<MsgBindProgramParams, TOptions, TResp, TSimResp>;
    addProgramVersion: V2SingleMsgTx<MsgAddProgramVersionParams, TOptions, TResp, TSimResp>;
    allowMachine: V2SingleMsgTx<MsgAllowMachineParams, TOptions, TResp, TSimResp>;
    revokeMachine: V2SingleMsgTx<MsgRevokeMachineParams, TOptions, TResp, TSimResp>;
    setProgramTax: V2SingleMsgTx<MsgSetProgramTaxParams, TOptions, TResp, TSimResp>;
    allowPin: V2SingleMsgTx<MsgAllowPinParams, TOptions, TResp, TSimResp>;
    revokePin: V2SingleMsgTx<MsgRevokePinParams, TOptions, TResp, TSimResp>;
    freezeProgram: V2SingleMsgTx<MsgFreezeProgramParams, TOptions, TResp, TSimResp>;
    setInstanceCap: V2SingleMsgTx<MsgSetInstanceCapParams, TOptions, TResp, TSimResp>;
    nameOSImage: V2SingleMsgTx<MsgNameOSImageParams, TOptions, TResp, TSimResp>;
    setOperatorList: V2SingleMsgTx<MsgSetOperatorListParams, TOptions, TResp, TSimResp>;
    setBindFee: V2SingleMsgTx<MsgSetBindFeeParams, TOptions, TResp, TSimResp>;
    setProgramVanity: V2SingleMsgTx<MsgSetProgramVanityParams, TOptions, TResp, TSimResp>;
    submitObjectHash: V2SingleMsgTx<MsgSubmitObjectHashParams, TOptions, TResp, TSimResp>;
    setWrapDenom: V2SingleMsgTx<MsgSetWrapDenomParams, TOptions, TResp, TSimResp>;
    forceNamespaceRotation: V2SingleMsgTx<MsgForceNamespaceRotationParams, TOptions, TResp, TSimResp>;
    rebindProgramSeat: V2SingleMsgTx<MsgRebindProgramSeatParams, TOptions, TResp, TSimResp>;
    proposeKmsCommittee: V2SingleMsgTx<MsgProposeKmsCommitteeParams, TOptions, TResp, TSimResp>;
    voteKmsCommittee: V2SingleMsgTx<MsgVoteKmsCommitteeParams, TOptions, TResp, TSimResp>;
    kmsDealerCommit: V2SingleMsgTx<MsgKmsDealerCommitParams, TOptions, TResp, TSimResp>;
    completeNamespaceRotation: V2SingleMsgTx<MsgCompleteNamespaceRotationParams, TOptions, TResp, TSimResp>;
    abortKmsCommittee: V2SingleMsgTx<MsgAbortKmsCommitteeParams, TOptions, TResp, TSimResp>;
    proposeAppStoreParams: V2SingleMsgTx<MsgProposeAppStoreParamsParams, TOptions, TResp, TSimResp>;
    voteProgram: V2SingleMsgTx<MsgVoteProgramParams, TOptions, TResp, TSimResp>;
    setProgramLeaseEnabled: V2SingleMsgTx<MsgSetProgramLeaseEnabledParams, TOptions, TResp, TSimResp>;
    setKmsColocation: V2SingleMsgTx<MsgSetKmsColocationParams, TOptions, TResp, TSimResp>;
    setKeepRecent: V2SingleMsgTx<MsgSetKeepRecentParams, TOptions, TResp, TSimResp>;
    setMaxVersions: V2SingleMsgTx<MsgSetMaxVersionsParams, TOptions, TResp, TSimResp>;
    proposeOSImage: V2SingleMsgTx<MsgProposeOSImageParams, TOptions, TResp, TSimResp>;
    voteOSImage: V2SingleMsgTx<MsgVoteOSImageParams, TOptions, TResp, TSimResp>;
    deprecateOSImage: V2SingleMsgTx<MsgDeprecateOSImageParams, TOptions, TResp, TSimResp>;
    emergencyRevokeOSImage: V2SingleMsgTx<MsgEmergencyRevokeOSImageParams, TOptions, TResp, TSimResp>;
    vetoOSImageProposal: V2SingleMsgTx<MsgVetoOSImageProposalParams, TOptions, TResp, TSimResp>;
    setOSGovPaused: V2SingleMsgTx<MsgSetOSGovPausedParams, TOptions, TResp, TSimResp>;
    updateOSGovParams: V2SingleMsgTx<MsgUpdateOSGovParamsParams, TOptions, TResp, TSimResp>;
    proposeProgramUpdate: V2SingleMsgTx<MsgProposeProgramUpdateParams, TOptions, TResp, TSimResp>;
  };
  vault: {
    wrap: V2SingleMsgTx<MsgWrapParams, TOptions, TResp, TSimResp>;
  };
};

export function createV2TxModules<TOptions, TResp, TSimResp>(
  doMsg: <TParams>(
    msgClass: new (params: TParams) => Msg,
  ) => V2SingleMsgTx<TParams, TOptions, TResp, TSimResp>,
): V2TxModules<TOptions, TResp, TSimResp> {
  return {
    checkpoint: {
      acquireWriter: doMsg(MsgAcquireWriter),
      renewWriter: doMsg(MsgRenewWriter),
      releaseWriter: doMsg(MsgReleaseWriter),
      tick: doMsg(MsgTick),
      checkpoint: doMsg(MsgCheckpoint),
      setLeaseTTL: doMsg(MsgSetLeaseTTL),
      setWithdrawalFee: doMsg(MsgSetWithdrawalFee),
      updateParams: doMsg(MsgUpdateCheckpointParams),
    },
    host: {
      registerHost: doMsg(MsgRegisterHost),
      updateHostMeta: doMsg(MsgUpdateHostMeta),
      proposePlacement: doMsg(MsgProposePlacement),
      acceptPlacement: doMsg(MsgAcceptPlacement),
      refusePlacement: doMsg(MsgRefusePlacement),
      proposePublicSeat: doMsg(MsgProposePublicSeat),
      confirmPublicSeat: doMsg(MsgConfirmPublicSeat),
      cancelPublicSeatGrant: doMsg(MsgCancelPublicSeatGrant),
      addMachine: doMsg(MsgAddMachine),
      resetChallenge: doMsg(MsgResetChallenge),
      setChallengeMaxAge: doMsg(MsgSetChallengeMaxAge),
      revokePublicSeat: doMsg(MsgRevokePublicSeat),
      deregisterHost: doMsg(MsgDeregisterHost),
      removeMachineId: doMsg(MsgRemoveMachineId),
      setRunPolicy: doMsg(MsgSetRunPolicy),
      attestRun: doMsg(MsgAttestRun),
      setHostVanity: doMsg(MsgSetHostVanity),
      proposePlatformRollover: doMsg(MsgProposePlatformRollover),
      votePlatformRollover: doMsg(MsgVotePlatformRollover),
      setTaxPercent: doMsg(MsgSetTaxPercent),
      setMaxSlots: doMsg(MsgSetMaxSlots),
      setSeatBurnAmount: doMsg(MsgSetSeatBurnAmount),
      setComputeLivenessWindow: doMsg(MsgSetComputeLivenessWindow),
    },
    legacyunwrap: {
      claimLegacyUnwrap: doMsg(MsgClaimLegacyUnwrap),
      configureLegacyUnwrap: doMsg(MsgConfigureLegacyUnwrap),
      pauseLegacyUnwrap: doMsg(MsgPauseLegacyUnwrap),
      closeAndBurnLegacyUnwrap: doMsg(MsgCloseAndBurnLegacyUnwrap),
    },
    pccs: {
      upsertPcsCert: doMsg(MsgUpsertPcsCert),
      upsertTcbInfo: doMsg(MsgUpsertTcbInfo),
      upsertQeIdentity: doMsg(MsgUpsertQeIdentity),
      upsertCrl: doMsg(MsgUpsertCrl),
      setComputeKey: doMsg(MsgSetComputeKey),
      setAllowedAdvisories: doMsg(MsgSetAllowedAdvisories),
      setMaxTcbEvaluationNumber: doMsg(MsgSetMaxTcbEvaluationNumber),
    },
    program: {
      bindProgram: doMsg(MsgBindProgram),
      addProgramVersion: doMsg(MsgAddProgramVersion),
      allowMachine: doMsg(MsgAllowMachine),
      revokeMachine: doMsg(MsgRevokeMachine),
      setProgramTax: doMsg(MsgSetProgramTax),
      allowPin: doMsg(MsgAllowPin),
      revokePin: doMsg(MsgRevokePin),
      freezeProgram: doMsg(MsgFreezeProgram),
      setInstanceCap: doMsg(MsgSetInstanceCap),
      nameOSImage: doMsg(MsgNameOSImage),
      setOperatorList: doMsg(MsgSetOperatorList),
      setBindFee: doMsg(MsgSetBindFee),
      setProgramVanity: doMsg(MsgSetProgramVanity),
      submitObjectHash: doMsg(MsgSubmitObjectHash),
      setWrapDenom: doMsg(MsgSetWrapDenom),
      forceNamespaceRotation: doMsg(MsgForceNamespaceRotation),
      rebindProgramSeat: doMsg(MsgRebindProgramSeat),
      proposeKmsCommittee: doMsg(MsgProposeKmsCommittee),
      voteKmsCommittee: doMsg(MsgVoteKmsCommittee),
      kmsDealerCommit: doMsg(MsgKmsDealerCommit),
      completeNamespaceRotation: doMsg(MsgCompleteNamespaceRotation),
      abortKmsCommittee: doMsg(MsgAbortKmsCommittee),
      proposeAppStoreParams: doMsg(MsgProposeAppStoreParams),
      voteProgram: doMsg(MsgVoteProgram),
      setProgramLeaseEnabled: doMsg(MsgSetProgramLeaseEnabled),
      setKmsColocation: doMsg(MsgSetKmsColocation),
      setKeepRecent: doMsg(MsgSetKeepRecent),
      setMaxVersions: doMsg(MsgSetMaxVersions),
      proposeOSImage: doMsg(MsgProposeOSImage),
      voteOSImage: doMsg(MsgVoteOSImage),
      deprecateOSImage: doMsg(MsgDeprecateOSImage),
      emergencyRevokeOSImage: doMsg(MsgEmergencyRevokeOSImage),
      vetoOSImageProposal: doMsg(MsgVetoOSImageProposal),
      setOSGovPaused: doMsg(MsgSetOSGovPaused),
      updateOSGovParams: doMsg(MsgUpdateOSGovParams),
      proposeProgramUpdate: doMsg(MsgProposeProgramUpdate),
    },
    vault: {
      wrap: doMsg(MsgWrap),
    },
  };
}
