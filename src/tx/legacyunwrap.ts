// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgClaimLegacyUnwrap as MsgClaimLegacyUnwrapParams,
  MsgConfigureLegacyUnwrap as MsgConfigureLegacyUnwrapParams,
  MsgPauseLegacyUnwrap as MsgPauseLegacyUnwrapParams,
  MsgCloseAndBurnLegacyUnwrap as MsgCloseAndBurnLegacyUnwrapParams,
} from "../protobuf/secret/legacyunwrap/legacyunwrap";

export {
  MsgClaimLegacyUnwrap as MsgClaimLegacyUnwrapParams,
  MsgClaimLegacyUnwrapResponse,
  MsgConfigureLegacyUnwrap as MsgConfigureLegacyUnwrapParams,
  MsgConfigureLegacyUnwrapResponse,
  MsgPauseLegacyUnwrap as MsgPauseLegacyUnwrapParams,
  MsgPauseLegacyUnwrapResponse,
  MsgCloseAndBurnLegacyUnwrap as MsgCloseAndBurnLegacyUnwrapParams,
  MsgCloseAndBurnLegacyUnwrapResponse,
} from "../protobuf/secret/legacyunwrap/legacyunwrap";

/** Secret Network v2.0 `/secret.legacyunwrap.MsgClaimLegacyUnwrap` transaction message. */
export class MsgClaimLegacyUnwrap implements Msg {
  constructor(public params: MsgClaimLegacyUnwrapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.legacyunwrap.MsgClaimLegacyUnwrap",
      value: this.params,
      encode: () => MsgClaimLegacyUnwrapParams.encode(MsgClaimLegacyUnwrapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.legacyunwrap.MsgClaimLegacyUnwrap",
      value: MsgClaimLegacyUnwrapParams.toJSON(MsgClaimLegacyUnwrapParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.legacyunwrap.MsgConfigureLegacyUnwrap` transaction message. */
export class MsgConfigureLegacyUnwrap implements Msg {
  constructor(public params: MsgConfigureLegacyUnwrapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.legacyunwrap.MsgConfigureLegacyUnwrap",
      value: this.params,
      encode: () => MsgConfigureLegacyUnwrapParams.encode(MsgConfigureLegacyUnwrapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.legacyunwrap.MsgConfigureLegacyUnwrap",
      value: MsgConfigureLegacyUnwrapParams.toJSON(MsgConfigureLegacyUnwrapParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.legacyunwrap.MsgPauseLegacyUnwrap` transaction message. */
export class MsgPauseLegacyUnwrap implements Msg {
  constructor(public params: MsgPauseLegacyUnwrapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.legacyunwrap.MsgPauseLegacyUnwrap",
      value: this.params,
      encode: () => MsgPauseLegacyUnwrapParams.encode(MsgPauseLegacyUnwrapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.legacyunwrap.MsgPauseLegacyUnwrap",
      value: MsgPauseLegacyUnwrapParams.toJSON(MsgPauseLegacyUnwrapParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap` transaction message. */
export class MsgCloseAndBurnLegacyUnwrap implements Msg {
  constructor(public params: MsgCloseAndBurnLegacyUnwrapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap",
      value: this.params,
      encode: () => MsgCloseAndBurnLegacyUnwrapParams.encode(MsgCloseAndBurnLegacyUnwrapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.legacyunwrap.MsgCloseAndBurnLegacyUnwrap",
      value: MsgCloseAndBurnLegacyUnwrapParams.toJSON(MsgCloseAndBurnLegacyUnwrapParams.fromPartial(this.params)),
    };
  }
}
