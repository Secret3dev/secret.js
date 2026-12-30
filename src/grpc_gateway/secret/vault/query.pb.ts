/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static Vault(req: Types.QueryVaultRequest, initReq?: fm.InitReq): Promise<Types.QueryVaultResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/vault/vault?${qs}` : `/secret/vault/vault`;
    return fm.fetchReq<Types.QueryVaultRequest, Types.QueryVaultResponse>(path, { ...initReq, method: "GET" });
  }
}
