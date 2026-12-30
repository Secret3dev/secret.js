// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgUpsertPcsCert as MsgUpsertPcsCertParams,
  MsgUpsertTcbInfo as MsgUpsertTcbInfoParams,
  MsgUpsertQeIdentity as MsgUpsertQeIdentityParams,
  MsgUpsertCrl as MsgUpsertCrlParams,
  MsgSetComputeKey as MsgSetComputeKeyParams,
  MsgSetAllowedAdvisories as MsgSetAllowedAdvisoriesParams,
  MsgSetMaxTcbEvaluationNumber as MsgSetMaxTcbEvaluationNumberParams,
} from "../protobuf/secret/pccs/pccs";

export {
  MsgUpsertPcsCert as MsgUpsertPcsCertParams,
  MsgUpsertPcsCertResponse,
  MsgUpsertTcbInfo as MsgUpsertTcbInfoParams,
  MsgUpsertTcbInfoResponse,
  MsgUpsertQeIdentity as MsgUpsertQeIdentityParams,
  MsgUpsertQeIdentityResponse,
  MsgUpsertCrl as MsgUpsertCrlParams,
  MsgUpsertCrlResponse,
  MsgSetComputeKey as MsgSetComputeKeyParams,
  MsgSetComputeKeyResponse,
  MsgSetAllowedAdvisories as MsgSetAllowedAdvisoriesParams,
  MsgSetAllowedAdvisoriesResponse,
  MsgSetMaxTcbEvaluationNumber as MsgSetMaxTcbEvaluationNumberParams,
  MsgSetMaxTcbEvaluationNumberResponse,
} from "../protobuf/secret/pccs/pccs";

/** Secret Network v2.0 `/secret.pccs.MsgUpsertPcsCert` transaction message. */
export class MsgUpsertPcsCert implements Msg {
  constructor(public params: MsgUpsertPcsCertParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgUpsertPcsCert",
      value: this.params,
      encode: () => MsgUpsertPcsCertParams.encode(MsgUpsertPcsCertParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgUpsertPcsCert",
      value: MsgUpsertPcsCertParams.toJSON(MsgUpsertPcsCertParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgUpsertTcbInfo` transaction message. */
export class MsgUpsertTcbInfo implements Msg {
  constructor(public params: MsgUpsertTcbInfoParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgUpsertTcbInfo",
      value: this.params,
      encode: () => MsgUpsertTcbInfoParams.encode(MsgUpsertTcbInfoParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgUpsertTcbInfo",
      value: MsgUpsertTcbInfoParams.toJSON(MsgUpsertTcbInfoParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgUpsertQeIdentity` transaction message. */
export class MsgUpsertQeIdentity implements Msg {
  constructor(public params: MsgUpsertQeIdentityParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgUpsertQeIdentity",
      value: this.params,
      encode: () => MsgUpsertQeIdentityParams.encode(MsgUpsertQeIdentityParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgUpsertQeIdentity",
      value: MsgUpsertQeIdentityParams.toJSON(MsgUpsertQeIdentityParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgUpsertCrl` transaction message. */
export class MsgUpsertCrl implements Msg {
  constructor(public params: MsgUpsertCrlParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgUpsertCrl",
      value: this.params,
      encode: () => MsgUpsertCrlParams.encode(MsgUpsertCrlParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgUpsertCrl",
      value: MsgUpsertCrlParams.toJSON(MsgUpsertCrlParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgSetComputeKey` transaction message. */
export class MsgSetComputeKey implements Msg {
  constructor(public params: MsgSetComputeKeyParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgSetComputeKey",
      value: this.params,
      encode: () => MsgSetComputeKeyParams.encode(MsgSetComputeKeyParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgSetComputeKey",
      value: MsgSetComputeKeyParams.toJSON(MsgSetComputeKeyParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgSetAllowedAdvisories` transaction message. */
export class MsgSetAllowedAdvisories implements Msg {
  constructor(public params: MsgSetAllowedAdvisoriesParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgSetAllowedAdvisories",
      value: this.params,
      encode: () => MsgSetAllowedAdvisoriesParams.encode(MsgSetAllowedAdvisoriesParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgSetAllowedAdvisories",
      value: MsgSetAllowedAdvisoriesParams.toJSON(MsgSetAllowedAdvisoriesParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.pccs.MsgSetMaxTcbEvaluationNumber` transaction message. */
export class MsgSetMaxTcbEvaluationNumber implements Msg {
  constructor(public params: MsgSetMaxTcbEvaluationNumberParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.pccs.MsgSetMaxTcbEvaluationNumber",
      value: this.params,
      encode: () => MsgSetMaxTcbEvaluationNumberParams.encode(MsgSetMaxTcbEvaluationNumberParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.pccs.MsgSetMaxTcbEvaluationNumber",
      value: MsgSetMaxTcbEvaluationNumberParams.toJSON(MsgSetMaxTcbEvaluationNumberParams.fromPartial(this.params)),
    };
  }
}
