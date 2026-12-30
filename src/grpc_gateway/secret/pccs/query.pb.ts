/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static Collateral(req: Types.QueryCollateralRequest, initReq?: fm.InitReq): Promise<Types.QueryCollateralResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/pccs/collateral?${qs}` : `/secret/pccs/collateral`;
    return fm.fetchReq<Types.QueryCollateralRequest, Types.QueryCollateralResponse>(path, { ...initReq, method: "GET" });
  }
  static ComputeKey(req: Types.QueryComputeKeyRequest, initReq?: fm.InitReq): Promise<Types.QueryComputeKeyResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/pccs/compute_key?${qs}` : `/secret/pccs/compute_key`;
    return fm.fetchReq<Types.QueryComputeKeyRequest, Types.QueryComputeKeyResponse>(path, { ...initReq, method: "GET" });
  }
  static AllowedAdvisories(req: Types.QueryAllowedAdvisoriesRequest, initReq?: fm.InitReq): Promise<Types.QueryAllowedAdvisoriesResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/pccs/allowed_advisories?${qs}` : `/secret/pccs/allowed_advisories`;
    return fm.fetchReq<Types.QueryAllowedAdvisoriesRequest, Types.QueryAllowedAdvisoriesResponse>(path, { ...initReq, method: "GET" });
  }
  static MaxTcbEvaluationNumber(req: Types.QueryMaxTcbEvaluationNumberRequest, initReq?: fm.InitReq): Promise<Types.QueryMaxTcbEvaluationNumberResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/pccs/max_tcb_evaluation_number?${qs}` : `/secret/pccs/max_tcb_evaluation_number`;
    return fm.fetchReq<Types.QueryMaxTcbEvaluationNumberRequest, Types.QueryMaxTcbEvaluationNumberResponse>(path, { ...initReq, method: "GET" });
  }
}
