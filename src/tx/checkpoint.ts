// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgAcquireWriter as MsgAcquireWriterParams,
  MsgRenewWriter as MsgRenewWriterParams,
  MsgReleaseWriter as MsgReleaseWriterParams,
  MsgTick as MsgTickParams,
  MsgCheckpoint as MsgCheckpointParams,
  MsgSetLeaseTTL as MsgSetLeaseTTLParams,
  MsgSetWithdrawalFee as MsgSetWithdrawalFeeParams,
  MsgUpdateParams as MsgUpdateCheckpointParamsParams,
} from "../protobuf/secret/checkpoint/checkpoint";

export {
  MsgAcquireWriter as MsgAcquireWriterParams,
  MsgAcquireWriterResponse,
  MsgRenewWriter as MsgRenewWriterParams,
  MsgRenewWriterResponse,
  MsgReleaseWriter as MsgReleaseWriterParams,
  MsgReleaseWriterResponse,
  MsgTick as MsgTickParams,
  MsgTickResponse,
  MsgCheckpoint as MsgCheckpointParams,
  MsgCheckpointResponse,
  MsgSetLeaseTTL as MsgSetLeaseTTLParams,
  MsgSetLeaseTTLResponse,
  MsgSetWithdrawalFee as MsgSetWithdrawalFeeParams,
  MsgSetWithdrawalFeeResponse,
  MsgUpdateParams as MsgUpdateCheckpointParamsParams,
  MsgUpdateParamsResponse as CheckpointMsgUpdateParamsResponse,
} from "../protobuf/secret/checkpoint/checkpoint";

/** Secret Network v2.0 `/secret.checkpoint.MsgAcquireWriter` transaction message. */
export class MsgAcquireWriter implements Msg {
  constructor(public params: MsgAcquireWriterParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgAcquireWriter",
      value: this.params,
      encode: () => MsgAcquireWriterParams.encode(MsgAcquireWriterParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgAcquireWriter",
      value: MsgAcquireWriterParams.toJSON(MsgAcquireWriterParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgRenewWriter` transaction message. */
export class MsgRenewWriter implements Msg {
  constructor(public params: MsgRenewWriterParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgRenewWriter",
      value: this.params,
      encode: () => MsgRenewWriterParams.encode(MsgRenewWriterParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgRenewWriter",
      value: MsgRenewWriterParams.toJSON(MsgRenewWriterParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgReleaseWriter` transaction message. */
export class MsgReleaseWriter implements Msg {
  constructor(public params: MsgReleaseWriterParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgReleaseWriter",
      value: this.params,
      encode: () => MsgReleaseWriterParams.encode(MsgReleaseWriterParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgReleaseWriter",
      value: MsgReleaseWriterParams.toJSON(MsgReleaseWriterParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgTick` transaction message. */
export class MsgTick implements Msg {
  constructor(public params: MsgTickParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgTick",
      value: this.params,
      encode: () => MsgTickParams.encode(MsgTickParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgTick",
      value: MsgTickParams.toJSON(MsgTickParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgCheckpoint` transaction message. */
export class MsgCheckpoint implements Msg {
  constructor(public params: MsgCheckpointParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgCheckpoint",
      value: this.params,
      encode: () => MsgCheckpointParams.encode(MsgCheckpointParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgCheckpoint",
      value: MsgCheckpointParams.toJSON(MsgCheckpointParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgSetLeaseTTL` transaction message. */
export class MsgSetLeaseTTL implements Msg {
  constructor(public params: MsgSetLeaseTTLParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgSetLeaseTTL",
      value: this.params,
      encode: () => MsgSetLeaseTTLParams.encode(MsgSetLeaseTTLParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgSetLeaseTTL",
      value: MsgSetLeaseTTLParams.toJSON(MsgSetLeaseTTLParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgSetWithdrawalFee` transaction message. */
export class MsgSetWithdrawalFee implements Msg {
  constructor(public params: MsgSetWithdrawalFeeParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgSetWithdrawalFee",
      value: this.params,
      encode: () => MsgSetWithdrawalFeeParams.encode(MsgSetWithdrawalFeeParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgSetWithdrawalFee",
      value: MsgSetWithdrawalFeeParams.toJSON(MsgSetWithdrawalFeeParams.fromPartial(this.params)),
    };
  }
}

/** Secret Network v2.0 `/secret.checkpoint.MsgUpdateParams` transaction message. */
export class MsgUpdateCheckpointParams implements Msg {
  constructor(public params: MsgUpdateCheckpointParamsParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.checkpoint.MsgUpdateParams",
      value: this.params,
      encode: () => MsgUpdateCheckpointParamsParams.encode(MsgUpdateCheckpointParamsParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.checkpoint.MsgUpdateParams",
      value: MsgUpdateCheckpointParamsParams.toJSON(MsgUpdateCheckpointParamsParams.fromPartial(this.params)),
    };
  }
}
