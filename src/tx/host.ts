// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgRegisterHost as MsgRegisterHostParams,
  MsgUpdateHostMeta as MsgUpdateHostMetaParams,
  MsgProposePlacement as MsgProposePlacementParams,
  MsgAcceptPlacement as MsgAcceptPlacementParams,
  MsgRefusePlacement as MsgRefusePlacementParams,
  MsgProposePublicSeat as MsgProposePublicSeatParams,
  MsgConfirmPublicSeat as MsgConfirmPublicSeatParams,
  MsgCancelPublicSeatGrant as MsgCancelPublicSeatGrantParams,
  MsgAddMachine as MsgAddMachineParams,
  MsgResetChallenge as MsgResetChallengeParams,
  MsgSetChallengeMaxAge as MsgSetChallengeMaxAgeParams,
  MsgRevokePublicSeat as MsgRevokePublicSeatParams,
  MsgDeregisterHost as MsgDeregisterHostParams,
  MsgRemoveMachineId as MsgRemoveMachineIdParams,
  MsgSetRunPolicy as MsgSetRunPolicyParams,
  MsgAttestRun as MsgAttestRunParams,
  MsgSetHostVanity as MsgSetHostVanityParams,
  MsgProposePlatformRollover as MsgProposePlatformRolloverParams,
  MsgVotePlatformRollover as MsgVotePlatformRolloverParams,
  MsgSetTaxPercent as MsgSetTaxPercentParams,
  MsgSetMaxSlots as MsgSetMaxSlotsParams,
  MsgSetSeatBurnAmount as MsgSetSeatBurnAmountParams,
  MsgSetComputeLivenessWindow as MsgSetComputeLivenessWindowParams,
} from "../protobuf/secret/host/host";

export {
  MsgRegisterHost as MsgRegisterHostParams,
  MsgRegisterHostResponse,
  MsgUpdateHostMeta as MsgUpdateHostMetaParams,
  MsgUpdateHostMetaResponse,
  MsgProposePlacement as MsgProposePlacementParams,
  MsgProposePlacementResponse,
  MsgAcceptPlacement as MsgAcceptPlacementParams,
  MsgAcceptPlacementResponse,
  MsgRefusePlacement as MsgRefusePlacementParams,
  MsgRefusePlacementResponse,
  MsgProposePublicSeat as MsgProposePublicSeatParams,
  MsgProposePublicSeatResponse,
  MsgConfirmPublicSeat as MsgConfirmPublicSeatParams,
  MsgConfirmPublicSeatResponse,
  MsgCancelPublicSeatGrant as MsgCancelPublicSeatGrantParams,
  MsgCancelPublicSeatGrantResponse,
  MsgAddMachine as MsgAddMachineParams,
  MsgAddMachineResponse,
  MsgResetChallenge as MsgResetChallengeParams,
  MsgResetChallengeResponse,
  MsgSetChallengeMaxAge as MsgSetChallengeMaxAgeParams,
  MsgSetChallengeMaxAgeResponse,
  MsgRevokePublicSeat as MsgRevokePublicSeatParams,
  MsgRevokePublicSeatResponse,
  MsgDeregisterHost as MsgDeregisterHostParams,
  MsgDeregisterHostResponse,
  MsgRemoveMachineId as MsgRemoveMachineIdParams,
  MsgRemoveMachineIdResponse,
  MsgSetRunPolicy as MsgSetRunPolicyParams,
  MsgSetRunPolicyResponse,
  MsgAttestRun as MsgAttestRunParams,
  MsgAttestRunResponse,
  MsgSetHostVanity as MsgSetHostVanityParams,
  MsgSetHostVanityResponse,
  MsgProposePlatformRollover as MsgProposePlatformRolloverParams,
  MsgProposePlatformRolloverResponse,
  MsgVotePlatformRollover as MsgVotePlatformRolloverParams,
  MsgVotePlatformRolloverResponse,
  MsgSetTaxPercent as MsgSetTaxPercentParams,
  MsgSetTaxPercentResponse,
  MsgSetMaxSlots as MsgSetMaxSlotsParams,
  MsgSetMaxSlotsResponse,
  MsgSetSeatBurnAmount as MsgSetSeatBurnAmountParams,
  MsgSetSeatBurnAmountResponse,
  MsgSetComputeLivenessWindow as MsgSetComputeLivenessWindowParams,
  MsgSetComputeLivenessWindowResponse,
} from "../protobuf/secret/host/host";

/** Secret Network v2.0 `/secret.host.MsgRegisterHost` transaction message. */
export class MsgRegisterHost implements Msg {
  constructor(public params: MsgRegisterHostParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgRegisterHost",
      value: this.params,
      encode: () => MsgRegisterHostParams.encode(MsgRegisterHostParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgRegisterHost",
      value: MsgRegisterHostParams.toJSON(MsgRegisterHostParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgUpdateHostMeta` transaction message. */
export class MsgUpdateHostMeta implements Msg {
  constructor(public params: MsgUpdateHostMetaParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgUpdateHostMeta",
      value: this.params,
      encode: () => MsgUpdateHostMetaParams.encode(MsgUpdateHostMetaParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgUpdateHostMeta",
      value: MsgUpdateHostMetaParams.toJSON(MsgUpdateHostMetaParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgProposePlacement` transaction message. */
export class MsgProposePlacement implements Msg {
  constructor(public params: MsgProposePlacementParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgProposePlacement",
      value: this.params,
      encode: () => MsgProposePlacementParams.encode(MsgProposePlacementParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgProposePlacement",
      value: MsgProposePlacementParams.toJSON(MsgProposePlacementParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgAcceptPlacement` transaction message. */
export class MsgAcceptPlacement implements Msg {
  constructor(public params: MsgAcceptPlacementParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgAcceptPlacement",
      value: this.params,
      encode: () => MsgAcceptPlacementParams.encode(MsgAcceptPlacementParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgAcceptPlacement",
      value: MsgAcceptPlacementParams.toJSON(MsgAcceptPlacementParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgRefusePlacement` transaction message. */
export class MsgRefusePlacement implements Msg {
  constructor(public params: MsgRefusePlacementParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgRefusePlacement",
      value: this.params,
      encode: () => MsgRefusePlacementParams.encode(MsgRefusePlacementParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgRefusePlacement",
      value: MsgRefusePlacementParams.toJSON(MsgRefusePlacementParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgProposePublicSeat` transaction message. */
export class MsgProposePublicSeat implements Msg {
  constructor(public params: MsgProposePublicSeatParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgProposePublicSeat",
      value: this.params,
      encode: () => MsgProposePublicSeatParams.encode(MsgProposePublicSeatParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgProposePublicSeat",
      value: MsgProposePublicSeatParams.toJSON(MsgProposePublicSeatParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgConfirmPublicSeat` transaction message. */
export class MsgConfirmPublicSeat implements Msg {
  constructor(public params: MsgConfirmPublicSeatParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgConfirmPublicSeat",
      value: this.params,
      encode: () => MsgConfirmPublicSeatParams.encode(MsgConfirmPublicSeatParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgConfirmPublicSeat",
      value: MsgConfirmPublicSeatParams.toJSON(MsgConfirmPublicSeatParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgCancelPublicSeatGrant` transaction message. */
export class MsgCancelPublicSeatGrant implements Msg {
  constructor(public params: MsgCancelPublicSeatGrantParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgCancelPublicSeatGrant",
      value: this.params,
      encode: () => MsgCancelPublicSeatGrantParams.encode(MsgCancelPublicSeatGrantParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgCancelPublicSeatGrant",
      value: MsgCancelPublicSeatGrantParams.toJSON(MsgCancelPublicSeatGrantParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgAddMachine` transaction message. */
export class MsgAddMachine implements Msg {
  constructor(public params: MsgAddMachineParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgAddMachine",
      value: this.params,
      encode: () => MsgAddMachineParams.encode(MsgAddMachineParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgAddMachine",
      value: MsgAddMachineParams.toJSON(MsgAddMachineParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgResetChallenge` transaction message. */
export class MsgResetChallenge implements Msg {
  constructor(public params: MsgResetChallengeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgResetChallenge",
      value: this.params,
      encode: () => MsgResetChallengeParams.encode(MsgResetChallengeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgResetChallenge",
      value: MsgResetChallengeParams.toJSON(MsgResetChallengeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetChallengeMaxAge` transaction message. */
export class MsgSetChallengeMaxAge implements Msg {
  constructor(public params: MsgSetChallengeMaxAgeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetChallengeMaxAge",
      value: this.params,
      encode: () => MsgSetChallengeMaxAgeParams.encode(MsgSetChallengeMaxAgeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetChallengeMaxAge",
      value: MsgSetChallengeMaxAgeParams.toJSON(MsgSetChallengeMaxAgeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgRevokePublicSeat` transaction message. */
export class MsgRevokePublicSeat implements Msg {
  constructor(public params: MsgRevokePublicSeatParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgRevokePublicSeat",
      value: this.params,
      encode: () => MsgRevokePublicSeatParams.encode(MsgRevokePublicSeatParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgRevokePublicSeat",
      value: MsgRevokePublicSeatParams.toJSON(MsgRevokePublicSeatParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgDeregisterHost` transaction message. */
export class MsgDeregisterHost implements Msg {
  constructor(public params: MsgDeregisterHostParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgDeregisterHost",
      value: this.params,
      encode: () => MsgDeregisterHostParams.encode(MsgDeregisterHostParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgDeregisterHost",
      value: MsgDeregisterHostParams.toJSON(MsgDeregisterHostParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgRemoveMachineId` transaction message. */
export class MsgRemoveMachineId implements Msg {
  constructor(public params: MsgRemoveMachineIdParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgRemoveMachineId",
      value: this.params,
      encode: () => MsgRemoveMachineIdParams.encode(MsgRemoveMachineIdParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgRemoveMachineId",
      value: MsgRemoveMachineIdParams.toJSON(MsgRemoveMachineIdParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetRunPolicy` transaction message. */
export class MsgSetRunPolicy implements Msg {
  constructor(public params: MsgSetRunPolicyParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetRunPolicy",
      value: this.params,
      encode: () => MsgSetRunPolicyParams.encode(MsgSetRunPolicyParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetRunPolicy",
      value: MsgSetRunPolicyParams.toJSON(MsgSetRunPolicyParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgAttestRun` transaction message. */
export class MsgAttestRun implements Msg {
  constructor(public params: MsgAttestRunParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgAttestRun",
      value: this.params,
      encode: () => MsgAttestRunParams.encode(MsgAttestRunParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgAttestRun",
      value: MsgAttestRunParams.toJSON(MsgAttestRunParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetHostVanity` transaction message. */
export class MsgSetHostVanity implements Msg {
  constructor(public params: MsgSetHostVanityParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetHostVanity",
      value: this.params,
      encode: () => MsgSetHostVanityParams.encode(MsgSetHostVanityParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetHostVanity",
      value: MsgSetHostVanityParams.toJSON(MsgSetHostVanityParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgProposePlatformRollover` transaction message. */
export class MsgProposePlatformRollover implements Msg {
  constructor(public params: MsgProposePlatformRolloverParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgProposePlatformRollover",
      value: this.params,
      encode: () => MsgProposePlatformRolloverParams.encode(MsgProposePlatformRolloverParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgProposePlatformRollover",
      value: MsgProposePlatformRolloverParams.toJSON(MsgProposePlatformRolloverParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgVotePlatformRollover` transaction message. */
export class MsgVotePlatformRollover implements Msg {
  constructor(public params: MsgVotePlatformRolloverParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgVotePlatformRollover",
      value: this.params,
      encode: () => MsgVotePlatformRolloverParams.encode(MsgVotePlatformRolloverParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgVotePlatformRollover",
      value: MsgVotePlatformRolloverParams.toJSON(MsgVotePlatformRolloverParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetTaxPercent` transaction message. */
export class MsgSetTaxPercent implements Msg {
  constructor(public params: MsgSetTaxPercentParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetTaxPercent",
      value: this.params,
      encode: () => MsgSetTaxPercentParams.encode(MsgSetTaxPercentParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetTaxPercent",
      value: MsgSetTaxPercentParams.toJSON(MsgSetTaxPercentParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetMaxSlots` transaction message. */
export class MsgSetMaxSlots implements Msg {
  constructor(public params: MsgSetMaxSlotsParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetMaxSlots",
      value: this.params,
      encode: () => MsgSetMaxSlotsParams.encode(MsgSetMaxSlotsParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetMaxSlots",
      value: MsgSetMaxSlotsParams.toJSON(MsgSetMaxSlotsParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetSeatBurnAmount` transaction message. */
export class MsgSetSeatBurnAmount implements Msg {
  constructor(public params: MsgSetSeatBurnAmountParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetSeatBurnAmount",
      value: this.params,
      encode: () => MsgSetSeatBurnAmountParams.encode(MsgSetSeatBurnAmountParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetSeatBurnAmount",
      value: MsgSetSeatBurnAmountParams.toJSON(MsgSetSeatBurnAmountParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.host.MsgSetComputeLivenessWindow` transaction message. */
export class MsgSetComputeLivenessWindow implements Msg {
  constructor(public params: MsgSetComputeLivenessWindowParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.host.MsgSetComputeLivenessWindow",
      value: this.params,
      encode: () => MsgSetComputeLivenessWindowParams.encode(MsgSetComputeLivenessWindowParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.host.MsgSetComputeLivenessWindow",
      value: MsgSetComputeLivenessWindowParams.toJSON(MsgSetComputeLivenessWindowParams.fromPartial(this.params)),
    };
  }
}
