// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgBindProgram as MsgBindProgramParams,
  MsgAddProgramVersion as MsgAddProgramVersionParams,
  MsgAllowMachine as MsgAllowMachineParams,
  MsgRevokeMachine as MsgRevokeMachineParams,
  MsgSetProgramTax as MsgSetProgramTaxParams,
  MsgAllowPin as MsgAllowPinParams,
  MsgRevokePin as MsgRevokePinParams,
  MsgFreezeProgram as MsgFreezeProgramParams,
  MsgSetInstanceCap as MsgSetInstanceCapParams,
  MsgNameOSImage as MsgNameOSImageParams,
  MsgSetOperatorList as MsgSetOperatorListParams,
  MsgSetBindFee as MsgSetBindFeeParams,
  MsgSetProgramVanity as MsgSetProgramVanityParams,
  MsgSubmitObjectHash as MsgSubmitObjectHashParams,
  MsgSetWrapDenom as MsgSetWrapDenomParams,
  MsgForceNamespaceRotation as MsgForceNamespaceRotationParams,
  MsgRebindProgramSeat as MsgRebindProgramSeatParams,
  MsgProposeKmsCommittee as MsgProposeKmsCommitteeParams,
  MsgVoteKmsCommittee as MsgVoteKmsCommitteeParams,
  MsgKmsDealerCommit as MsgKmsDealerCommitParams,
  MsgCompleteNamespaceRotation as MsgCompleteNamespaceRotationParams,
  MsgAbortKmsCommittee as MsgAbortKmsCommitteeParams,
  MsgProposeAppStoreParams as MsgProposeAppStoreParamsParams,
  MsgVoteProgram as MsgVoteProgramParams,
  MsgSetProgramLeaseEnabled as MsgSetProgramLeaseEnabledParams,
  MsgSetKmsColocation as MsgSetKmsColocationParams,
  MsgSetKeepRecent as MsgSetKeepRecentParams,
  MsgSetMaxVersions as MsgSetMaxVersionsParams,
  MsgProposeOSImage as MsgProposeOSImageParams,
  MsgVoteOSImage as MsgVoteOSImageParams,
  MsgDeprecateOSImage as MsgDeprecateOSImageParams,
  MsgEmergencyRevokeOSImage as MsgEmergencyRevokeOSImageParams,
  MsgVetoOSImageProposal as MsgVetoOSImageProposalParams,
  MsgSetOSGovPaused as MsgSetOSGovPausedParams,
  MsgUpdateOSGovParams as MsgUpdateOSGovParamsParams,
  MsgProposeProgramUpdate as MsgProposeProgramUpdateParams,
} from "../protobuf/secret/program/program";

export {
  MsgBindProgram as MsgBindProgramParams,
  MsgBindProgramResponse,
  MsgAddProgramVersion as MsgAddProgramVersionParams,
  MsgAddProgramVersionResponse,
  MsgAllowMachine as MsgAllowMachineParams,
  MsgAllowMachineResponse,
  MsgRevokeMachine as MsgRevokeMachineParams,
  MsgRevokeMachineResponse,
  MsgSetProgramTax as MsgSetProgramTaxParams,
  MsgSetProgramTaxResponse,
  MsgAllowPin as MsgAllowPinParams,
  MsgAllowPinResponse,
  MsgRevokePin as MsgRevokePinParams,
  MsgRevokePinResponse,
  MsgFreezeProgram as MsgFreezeProgramParams,
  MsgFreezeProgramResponse,
  MsgSetInstanceCap as MsgSetInstanceCapParams,
  MsgSetInstanceCapResponse,
  MsgNameOSImage as MsgNameOSImageParams,
  MsgNameOSImageResponse,
  MsgSetOperatorList as MsgSetOperatorListParams,
  MsgSetOperatorListResponse,
  MsgSetBindFee as MsgSetBindFeeParams,
  MsgSetBindFeeResponse,
  MsgSetProgramVanity as MsgSetProgramVanityParams,
  MsgSetProgramVanityResponse,
  MsgSubmitObjectHash as MsgSubmitObjectHashParams,
  MsgSubmitObjectHashResponse,
  MsgSetWrapDenom as MsgSetWrapDenomParams,
  MsgSetWrapDenomResponse,
  MsgForceNamespaceRotation as MsgForceNamespaceRotationParams,
  MsgForceNamespaceRotationResponse,
  MsgRebindProgramSeat as MsgRebindProgramSeatParams,
  MsgRebindProgramSeatResponse,
  MsgProposeKmsCommittee as MsgProposeKmsCommitteeParams,
  MsgProposeKmsCommitteeResponse,
  MsgVoteKmsCommittee as MsgVoteKmsCommitteeParams,
  MsgVoteKmsCommitteeResponse,
  MsgKmsDealerCommit as MsgKmsDealerCommitParams,
  MsgKmsDealerCommitResponse,
  MsgCompleteNamespaceRotation as MsgCompleteNamespaceRotationParams,
  MsgCompleteNamespaceRotationResponse,
  MsgAbortKmsCommittee as MsgAbortKmsCommitteeParams,
  MsgAbortKmsCommitteeResponse,
  MsgProposeAppStoreParams as MsgProposeAppStoreParamsParams,
  MsgProposeAppStoreParamsResponse,
  MsgVoteProgram as MsgVoteProgramParams,
  MsgVoteProgramResponse,
  MsgSetProgramLeaseEnabled as MsgSetProgramLeaseEnabledParams,
  MsgSetProgramLeaseEnabledResponse,
  MsgSetKmsColocation as MsgSetKmsColocationParams,
  MsgSetKmsColocationResponse,
  MsgSetKeepRecent as MsgSetKeepRecentParams,
  MsgSetKeepRecentResponse,
  MsgSetMaxVersions as MsgSetMaxVersionsParams,
  MsgSetMaxVersionsResponse,
  MsgProposeOSImage as MsgProposeOSImageParams,
  MsgProposeOSImageResponse,
  MsgVoteOSImage as MsgVoteOSImageParams,
  MsgVoteOSImageResponse,
  MsgDeprecateOSImage as MsgDeprecateOSImageParams,
  MsgDeprecateOSImageResponse,
  MsgEmergencyRevokeOSImage as MsgEmergencyRevokeOSImageParams,
  MsgEmergencyRevokeOSImageResponse,
  MsgVetoOSImageProposal as MsgVetoOSImageProposalParams,
  MsgVetoOSImageProposalResponse,
  MsgSetOSGovPaused as MsgSetOSGovPausedParams,
  MsgSetOSGovPausedResponse,
  MsgUpdateOSGovParams as MsgUpdateOSGovParamsParams,
  MsgUpdateOSGovParamsResponse,
  MsgProposeProgramUpdate as MsgProposeProgramUpdateParams,
  MsgProposeProgramUpdateResponse,
} from "../protobuf/secret/program/program";

/** Secret Network v2.0 `/secret.program.MsgBindProgram` transaction message. */
export class MsgBindProgram implements Msg {
  constructor(public params: MsgBindProgramParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgBindProgram",
      value: this.params,
      encode: () => MsgBindProgramParams.encode(MsgBindProgramParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgBindProgram",
      value: MsgBindProgramParams.toJSON(MsgBindProgramParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgAddProgramVersion` transaction message. */
export class MsgAddProgramVersion implements Msg {
  constructor(public params: MsgAddProgramVersionParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgAddProgramVersion",
      value: this.params,
      encode: () => MsgAddProgramVersionParams.encode(MsgAddProgramVersionParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgAddProgramVersion",
      value: MsgAddProgramVersionParams.toJSON(MsgAddProgramVersionParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgAllowMachine` transaction message. */
export class MsgAllowMachine implements Msg {
  constructor(public params: MsgAllowMachineParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgAllowMachine",
      value: this.params,
      encode: () => MsgAllowMachineParams.encode(MsgAllowMachineParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgAllowMachine",
      value: MsgAllowMachineParams.toJSON(MsgAllowMachineParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgRevokeMachine` transaction message. */
export class MsgRevokeMachine implements Msg {
  constructor(public params: MsgRevokeMachineParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgRevokeMachine",
      value: this.params,
      encode: () => MsgRevokeMachineParams.encode(MsgRevokeMachineParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgRevokeMachine",
      value: MsgRevokeMachineParams.toJSON(MsgRevokeMachineParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetProgramTax` transaction message. */
export class MsgSetProgramTax implements Msg {
  constructor(public params: MsgSetProgramTaxParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetProgramTax",
      value: this.params,
      encode: () => MsgSetProgramTaxParams.encode(MsgSetProgramTaxParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetProgramTax",
      value: MsgSetProgramTaxParams.toJSON(MsgSetProgramTaxParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgAllowPin` transaction message. */
export class MsgAllowPin implements Msg {
  constructor(public params: MsgAllowPinParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgAllowPin",
      value: this.params,
      encode: () => MsgAllowPinParams.encode(MsgAllowPinParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgAllowPin",
      value: MsgAllowPinParams.toJSON(MsgAllowPinParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgRevokePin` transaction message. */
export class MsgRevokePin implements Msg {
  constructor(public params: MsgRevokePinParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgRevokePin",
      value: this.params,
      encode: () => MsgRevokePinParams.encode(MsgRevokePinParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgRevokePin",
      value: MsgRevokePinParams.toJSON(MsgRevokePinParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgFreezeProgram` transaction message. */
export class MsgFreezeProgram implements Msg {
  constructor(public params: MsgFreezeProgramParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgFreezeProgram",
      value: this.params,
      encode: () => MsgFreezeProgramParams.encode(MsgFreezeProgramParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgFreezeProgram",
      value: MsgFreezeProgramParams.toJSON(MsgFreezeProgramParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetInstanceCap` transaction message. */
export class MsgSetInstanceCap implements Msg {
  constructor(public params: MsgSetInstanceCapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetInstanceCap",
      value: this.params,
      encode: () => MsgSetInstanceCapParams.encode(MsgSetInstanceCapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetInstanceCap",
      value: MsgSetInstanceCapParams.toJSON(MsgSetInstanceCapParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgNameOSImage` transaction message. */
export class MsgNameOSImage implements Msg {
  constructor(public params: MsgNameOSImageParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgNameOSImage",
      value: this.params,
      encode: () => MsgNameOSImageParams.encode(MsgNameOSImageParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgNameOSImage",
      value: MsgNameOSImageParams.toJSON(MsgNameOSImageParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetOperatorList` transaction message. */
export class MsgSetOperatorList implements Msg {
  constructor(public params: MsgSetOperatorListParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetOperatorList",
      value: this.params,
      encode: () => MsgSetOperatorListParams.encode(MsgSetOperatorListParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetOperatorList",
      value: MsgSetOperatorListParams.toJSON(MsgSetOperatorListParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetBindFee` transaction message. */
export class MsgSetBindFee implements Msg {
  constructor(public params: MsgSetBindFeeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetBindFee",
      value: this.params,
      encode: () => MsgSetBindFeeParams.encode(MsgSetBindFeeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetBindFee",
      value: MsgSetBindFeeParams.toJSON(MsgSetBindFeeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetProgramVanity` transaction message. */
export class MsgSetProgramVanity implements Msg {
  constructor(public params: MsgSetProgramVanityParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetProgramVanity",
      value: this.params,
      encode: () => MsgSetProgramVanityParams.encode(MsgSetProgramVanityParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetProgramVanity",
      value: MsgSetProgramVanityParams.toJSON(MsgSetProgramVanityParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSubmitObjectHash` transaction message. */
export class MsgSubmitObjectHash implements Msg {
  constructor(public params: MsgSubmitObjectHashParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSubmitObjectHash",
      value: this.params,
      encode: () => MsgSubmitObjectHashParams.encode(MsgSubmitObjectHashParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSubmitObjectHash",
      value: MsgSubmitObjectHashParams.toJSON(MsgSubmitObjectHashParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetWrapDenom` transaction message. */
export class MsgSetWrapDenom implements Msg {
  constructor(public params: MsgSetWrapDenomParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetWrapDenom",
      value: this.params,
      encode: () => MsgSetWrapDenomParams.encode(MsgSetWrapDenomParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetWrapDenom",
      value: MsgSetWrapDenomParams.toJSON(MsgSetWrapDenomParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgForceNamespaceRotation` transaction message. */
export class MsgForceNamespaceRotation implements Msg {
  constructor(public params: MsgForceNamespaceRotationParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgForceNamespaceRotation",
      value: this.params,
      encode: () => MsgForceNamespaceRotationParams.encode(MsgForceNamespaceRotationParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgForceNamespaceRotation",
      value: MsgForceNamespaceRotationParams.toJSON(MsgForceNamespaceRotationParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgRebindProgramSeat` transaction message. */
export class MsgRebindProgramSeat implements Msg {
  constructor(public params: MsgRebindProgramSeatParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgRebindProgramSeat",
      value: this.params,
      encode: () => MsgRebindProgramSeatParams.encode(MsgRebindProgramSeatParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgRebindProgramSeat",
      value: MsgRebindProgramSeatParams.toJSON(MsgRebindProgramSeatParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgProposeKmsCommittee` transaction message. */
export class MsgProposeKmsCommittee implements Msg {
  constructor(public params: MsgProposeKmsCommitteeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgProposeKmsCommittee",
      value: this.params,
      encode: () => MsgProposeKmsCommitteeParams.encode(MsgProposeKmsCommitteeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgProposeKmsCommittee",
      value: MsgProposeKmsCommitteeParams.toJSON(MsgProposeKmsCommitteeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgVoteKmsCommittee` transaction message. */
export class MsgVoteKmsCommittee implements Msg {
  constructor(public params: MsgVoteKmsCommitteeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgVoteKmsCommittee",
      value: this.params,
      encode: () => MsgVoteKmsCommitteeParams.encode(MsgVoteKmsCommitteeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgVoteKmsCommittee",
      value: MsgVoteKmsCommitteeParams.toJSON(MsgVoteKmsCommitteeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgKmsDealerCommit` transaction message. */
export class MsgKmsDealerCommit implements Msg {
  constructor(public params: MsgKmsDealerCommitParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgKmsDealerCommit",
      value: this.params,
      encode: () => MsgKmsDealerCommitParams.encode(MsgKmsDealerCommitParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgKmsDealerCommit",
      value: MsgKmsDealerCommitParams.toJSON(MsgKmsDealerCommitParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgCompleteNamespaceRotation` transaction message. */
export class MsgCompleteNamespaceRotation implements Msg {
  constructor(public params: MsgCompleteNamespaceRotationParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgCompleteNamespaceRotation",
      value: this.params,
      encode: () => MsgCompleteNamespaceRotationParams.encode(MsgCompleteNamespaceRotationParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgCompleteNamespaceRotation",
      value: MsgCompleteNamespaceRotationParams.toJSON(MsgCompleteNamespaceRotationParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgAbortKmsCommittee` transaction message. */
export class MsgAbortKmsCommittee implements Msg {
  constructor(public params: MsgAbortKmsCommitteeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgAbortKmsCommittee",
      value: this.params,
      encode: () => MsgAbortKmsCommitteeParams.encode(MsgAbortKmsCommitteeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgAbortKmsCommittee",
      value: MsgAbortKmsCommitteeParams.toJSON(MsgAbortKmsCommitteeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgProposeAppStoreParams` transaction message. */
export class MsgProposeAppStoreParams implements Msg {
  constructor(public params: MsgProposeAppStoreParamsParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgProposeAppStoreParams",
      value: this.params,
      encode: () => MsgProposeAppStoreParamsParams.encode(MsgProposeAppStoreParamsParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgProposeAppStoreParams",
      value: MsgProposeAppStoreParamsParams.toJSON(MsgProposeAppStoreParamsParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgVoteProgram` transaction message. */
export class MsgVoteProgram implements Msg {
  constructor(public params: MsgVoteProgramParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgVoteProgram",
      value: this.params,
      encode: () => MsgVoteProgramParams.encode(MsgVoteProgramParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgVoteProgram",
      value: MsgVoteProgramParams.toJSON(MsgVoteProgramParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetProgramLeaseEnabled` transaction message. */
export class MsgSetProgramLeaseEnabled implements Msg {
  constructor(public params: MsgSetProgramLeaseEnabledParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetProgramLeaseEnabled",
      value: this.params,
      encode: () => MsgSetProgramLeaseEnabledParams.encode(MsgSetProgramLeaseEnabledParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetProgramLeaseEnabled",
      value: MsgSetProgramLeaseEnabledParams.toJSON(MsgSetProgramLeaseEnabledParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetKmsColocation` transaction message. */
export class MsgSetKmsColocation implements Msg {
  constructor(public params: MsgSetKmsColocationParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetKmsColocation",
      value: this.params,
      encode: () => MsgSetKmsColocationParams.encode(MsgSetKmsColocationParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetKmsColocation",
      value: MsgSetKmsColocationParams.toJSON(MsgSetKmsColocationParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetKeepRecent` transaction message. */
export class MsgSetKeepRecent implements Msg {
  constructor(public params: MsgSetKeepRecentParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetKeepRecent",
      value: this.params,
      encode: () => MsgSetKeepRecentParams.encode(MsgSetKeepRecentParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetKeepRecent",
      value: MsgSetKeepRecentParams.toJSON(MsgSetKeepRecentParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetMaxVersions` transaction message. */
export class MsgSetMaxVersions implements Msg {
  constructor(public params: MsgSetMaxVersionsParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetMaxVersions",
      value: this.params,
      encode: () => MsgSetMaxVersionsParams.encode(MsgSetMaxVersionsParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetMaxVersions",
      value: MsgSetMaxVersionsParams.toJSON(MsgSetMaxVersionsParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgProposeOSImage` transaction message. */
export class MsgProposeOSImage implements Msg {
  constructor(public params: MsgProposeOSImageParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgProposeOSImage",
      value: this.params,
      encode: () => MsgProposeOSImageParams.encode(MsgProposeOSImageParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgProposeOSImage",
      value: MsgProposeOSImageParams.toJSON(MsgProposeOSImageParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgVoteOSImage` transaction message. */
export class MsgVoteOSImage implements Msg {
  constructor(public params: MsgVoteOSImageParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgVoteOSImage",
      value: this.params,
      encode: () => MsgVoteOSImageParams.encode(MsgVoteOSImageParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgVoteOSImage",
      value: MsgVoteOSImageParams.toJSON(MsgVoteOSImageParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgDeprecateOSImage` transaction message. */
export class MsgDeprecateOSImage implements Msg {
  constructor(public params: MsgDeprecateOSImageParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgDeprecateOSImage",
      value: this.params,
      encode: () => MsgDeprecateOSImageParams.encode(MsgDeprecateOSImageParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgDeprecateOSImage",
      value: MsgDeprecateOSImageParams.toJSON(MsgDeprecateOSImageParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgEmergencyRevokeOSImage` transaction message. */
export class MsgEmergencyRevokeOSImage implements Msg {
  constructor(public params: MsgEmergencyRevokeOSImageParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgEmergencyRevokeOSImage",
      value: this.params,
      encode: () => MsgEmergencyRevokeOSImageParams.encode(MsgEmergencyRevokeOSImageParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgEmergencyRevokeOSImage",
      value: MsgEmergencyRevokeOSImageParams.toJSON(MsgEmergencyRevokeOSImageParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgVetoOSImageProposal` transaction message. */
export class MsgVetoOSImageProposal implements Msg {
  constructor(public params: MsgVetoOSImageProposalParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgVetoOSImageProposal",
      value: this.params,
      encode: () => MsgVetoOSImageProposalParams.encode(MsgVetoOSImageProposalParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgVetoOSImageProposal",
      value: MsgVetoOSImageProposalParams.toJSON(MsgVetoOSImageProposalParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgSetOSGovPaused` transaction message. */
export class MsgSetOSGovPaused implements Msg {
  constructor(public params: MsgSetOSGovPausedParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgSetOSGovPaused",
      value: this.params,
      encode: () => MsgSetOSGovPausedParams.encode(MsgSetOSGovPausedParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgSetOSGovPaused",
      value: MsgSetOSGovPausedParams.toJSON(MsgSetOSGovPausedParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgUpdateOSGovParams` transaction message. */
export class MsgUpdateOSGovParams implements Msg {
  constructor(public params: MsgUpdateOSGovParamsParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgUpdateOSGovParams",
      value: this.params,
      encode: () => MsgUpdateOSGovParamsParams.encode(MsgUpdateOSGovParamsParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgUpdateOSGovParams",
      value: MsgUpdateOSGovParamsParams.toJSON(MsgUpdateOSGovParamsParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.program.MsgProposeProgramUpdate` transaction message. */
export class MsgProposeProgramUpdate implements Msg {
  constructor(public params: MsgProposeProgramUpdateParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.program.MsgProposeProgramUpdate",
      value: this.params,
      encode: () => MsgProposeProgramUpdateParams.encode(MsgProposeProgramUpdateParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.program.MsgProposeProgramUpdate",
      value: MsgProposeProgramUpdateParams.toJSON(MsgProposeProgramUpdateParams.fromPartial(this.params)),
    };
  }
}
