// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryAllowedAdvisoriesRequest,
  QueryAllowedAdvisoriesResponse,
  QueryCollateralRequest,
  QueryCollateralResponse,
  QueryComputeKeyRequest,
  QueryComputeKeyResponse,
  QueryMaxTcbEvaluationNumberRequest,
  QueryMaxTcbEvaluationNumberResponse,
} from "../grpc_gateway/secret/pccs/query.pb";

export {
  QueryAllowedAdvisoriesRequest,
  QueryAllowedAdvisoriesResponse,
  QueryCollateralRequest,
  QueryCollateralResponse,
  QueryComputeKeyRequest,
  QueryComputeKeyResponse,
  QueryMaxTcbEvaluationNumberRequest,
  QueryMaxTcbEvaluationNumberResponse,
} from "../grpc_gateway/secret/pccs/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/pccs` module. */
export class PccsQuerier {
  constructor(private url: string) {}

  collateral(
    req: QueryCollateralRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryCollateralResponse> {
    return Query.Collateral(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  computeKey(
    req: QueryComputeKeyRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryComputeKeyResponse> {
    return Query.ComputeKey(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  allowedAdvisories(
    req: QueryAllowedAdvisoriesRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryAllowedAdvisoriesResponse> {
    return Query.AllowedAdvisories(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  maxTcbEvaluationNumber(
    req: QueryMaxTcbEvaluationNumberRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryMaxTcbEvaluationNumberResponse> {
    return Query.MaxTcbEvaluationNumber(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
