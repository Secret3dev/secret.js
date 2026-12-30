/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static Params(req: Types.QueryParamsRequest, initReq?: fm.InitReq): Promise<Types.QueryParamsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/legacyunwrap/params?${qs}` : `/secret/legacyunwrap/params`;
    return fm.fetchReq<Types.QueryParamsRequest, Types.QueryParamsResponse>(path, { ...initReq, method: "GET" });
  }
  static Escrow(req: Types.QueryEscrowRequest, initReq?: fm.InitReq): Promise<Types.QueryEscrowResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, ["contract"]);
    const path = qs ? `/secret/legacyunwrap/escrow/${encodeURIComponent(String((req as Record<string, unknown>)["contract"] ?? ""))}?${qs}` : `/secret/legacyunwrap/escrow/${encodeURIComponent(String((req as Record<string, unknown>)["contract"] ?? ""))}`;
    return fm.fetchReq<Types.QueryEscrowRequest, Types.QueryEscrowResponse>(path, { ...initReq, method: "GET" });
  }
  static AllEscrows(req: Types.QueryAllEscrowsRequest, initReq?: fm.InitReq): Promise<Types.QueryAllEscrowsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/legacyunwrap/escrows?${qs}` : `/secret/legacyunwrap/escrows`;
    return fm.fetchReq<Types.QueryAllEscrowsRequest, Types.QueryAllEscrowsResponse>(path, { ...initReq, method: "GET" });
  }
  static Claimed(req: Types.QueryClaimedRequest, initReq?: fm.InitReq): Promise<Types.QueryClaimedResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, ["recipient","contract"]);
    const path = qs ? `/secret/legacyunwrap/claimed/${encodeURIComponent(String((req as Record<string, unknown>)["recipient"] ?? ""))}/${encodeURIComponent(String((req as Record<string, unknown>)["contract"] ?? ""))}?${qs}` : `/secret/legacyunwrap/claimed/${encodeURIComponent(String((req as Record<string, unknown>)["recipient"] ?? ""))}/${encodeURIComponent(String((req as Record<string, unknown>)["contract"] ?? ""))}`;
    return fm.fetchReq<Types.QueryClaimedRequest, Types.QueryClaimedResponse>(path, { ...initReq, method: "GET" });
  }
}
