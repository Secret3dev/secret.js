// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import { AminoMsg, Msg, ProtoMsg } from "./types";
import {
  MsgWrap as MsgWrapParams,
} from "../protobuf/secret/vault/vault";

export {
  MsgWrap as MsgWrapParams,
  MsgWrapResponse,
} from "../protobuf/secret/vault/vault";

/** Secret Network v2.0 `/secret.vault.MsgWrap` transaction message. */
export class MsgWrap implements Msg {
  constructor(public params: MsgWrapParams) {}

  async toProto(): Promise<ProtoMsg> {
    return {
      type_url: "/secret.vault.MsgWrap",
      value: this.params,
      encode: () => MsgWrapParams.encode(MsgWrapParams.fromPartial(this.params)).finish(),
    };
  }

  async toAmino(): Promise<AminoMsg> {
    return {
      type: "secret.vault.MsgWrap",
      value: MsgWrapParams.toJSON(MsgWrapParams.fromPartial(this.params)),
    };
  }
}
