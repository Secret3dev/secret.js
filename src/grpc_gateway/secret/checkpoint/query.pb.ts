/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static CheckpointTip(req: Types.QueryCheckpointTipRequest, initReq?: fm.InitReq): Promise<Types.QueryCheckpointTipResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/tip?${qs}` : `/secret/checkpoint/tip`;
    return fm.fetchReq<Types.QueryCheckpointTipRequest, Types.QueryCheckpointTipResponse>(path, { ...initReq, method: "GET" });
  }
  static FreshHead(req: Types.QueryFreshHeadRequest, initReq?: fm.InitReq): Promise<Types.QueryFreshHeadResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/head?${qs}` : `/secret/checkpoint/head`;
    return fm.fetchReq<Types.QueryFreshHeadRequest, Types.QueryFreshHeadResponse>(path, { ...initReq, method: "GET" });
  }
  static WriterOf(req: Types.QueryWriterOfRequest, initReq?: fm.InitReq): Promise<Types.QueryWriterOfResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/writer?${qs}` : `/secret/checkpoint/writer`;
    return fm.fetchReq<Types.QueryWriterOfRequest, Types.QueryWriterOfResponse>(path, { ...initReq, method: "GET" });
  }
  static CheckpointTips(req: Types.QueryCheckpointTipsRequest, initReq?: fm.InitReq): Promise<Types.QueryCheckpointTipsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/tips?${qs}` : `/secret/checkpoint/tips`;
    return fm.fetchReq<Types.QueryCheckpointTipsRequest, Types.QueryCheckpointTipsResponse>(path, { ...initReq, method: "GET" });
  }
  static FreshHeads(req: Types.QueryFreshHeadsRequest, initReq?: fm.InitReq): Promise<Types.QueryFreshHeadsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/heads?${qs}` : `/secret/checkpoint/heads`;
    return fm.fetchReq<Types.QueryFreshHeadsRequest, Types.QueryFreshHeadsResponse>(path, { ...initReq, method: "GET" });
  }
  static Writers(req: Types.QueryWritersRequest, initReq?: fm.InitReq): Promise<Types.QueryWritersResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/writers?${qs}` : `/secret/checkpoint/writers`;
    return fm.fetchReq<Types.QueryWritersRequest, Types.QueryWritersResponse>(path, { ...initReq, method: "GET" });
  }
  static Params(req: Types.QueryParamsRequest, initReq?: fm.InitReq): Promise<Types.QueryParamsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/params?${qs}` : `/secret/checkpoint/params`;
    return fm.fetchReq<Types.QueryParamsRequest, Types.QueryParamsResponse>(path, { ...initReq, method: "GET" });
  }
  static HeaderMMR(req: Types.QueryHeaderMMRRequest, initReq?: fm.InitReq): Promise<Types.QueryHeaderMMRResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/checkpoint/header_mmr?${qs}` : `/secret/checkpoint/header_mmr`;
    return fm.fetchReq<Types.QueryHeaderMMRRequest, Types.QueryHeaderMMRResponse>(path, { ...initReq, method: "GET" });
  }
}
