// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryAllEscrowsRequest,
  QueryAllEscrowsResponse,
  QueryClaimedRequest,
  QueryClaimedResponse,
  QueryEscrowRequest,
  QueryEscrowResponse,
  QueryParamsRequest,
  QueryParamsResponse,
} from "../grpc_gateway/secret/legacyunwrap/query.pb";

export {
  QueryAllEscrowsRequest,
  QueryAllEscrowsResponse,
  QueryClaimedRequest,
  QueryClaimedResponse,
  QueryEscrowRequest,
  QueryEscrowResponse,
  QueryParamsRequest as LegacyunwrapQueryParamsRequest,
  QueryParamsResponse as LegacyunwrapQueryParamsResponse,
} from "../grpc_gateway/secret/legacyunwrap/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/legacyunwrap` module. */
export class LegacyunwrapQuerier {
  constructor(private url: string) {}

  params(
    req: QueryParamsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryParamsResponse> {
    return Query.Params(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  escrow(
    req: QueryEscrowRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryEscrowResponse> {
    return Query.Escrow(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  allEscrows(
    req: QueryAllEscrowsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryAllEscrowsResponse> {
    return Query.AllEscrows(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  claimed(
    req: QueryClaimedRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryClaimedResponse> {
    return Query.Claimed(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
