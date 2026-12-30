// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryCheckpointTipRequest,
  QueryCheckpointTipResponse,
  QueryCheckpointTipsRequest,
  QueryCheckpointTipsResponse,
  QueryFreshHeadRequest,
  QueryFreshHeadResponse,
  QueryFreshHeadsRequest,
  QueryFreshHeadsResponse,
  QueryHeaderMMRRequest,
  QueryHeaderMMRResponse,
  QueryParamsRequest,
  QueryParamsResponse,
  QueryWriterOfRequest,
  QueryWriterOfResponse,
  QueryWritersRequest,
  QueryWritersResponse,
} from "../grpc_gateway/secret/checkpoint/query.pb";

export {
  QueryCheckpointTipRequest,
  QueryCheckpointTipResponse,
  QueryCheckpointTipsRequest,
  QueryCheckpointTipsResponse,
  QueryFreshHeadRequest,
  QueryFreshHeadResponse,
  QueryFreshHeadsRequest,
  QueryFreshHeadsResponse,
  QueryHeaderMMRRequest,
  QueryHeaderMMRResponse,
  QueryParamsRequest as CheckpointQueryParamsRequest,
  QueryParamsResponse as CheckpointQueryParamsResponse,
  QueryWriterOfRequest,
  QueryWriterOfResponse,
  QueryWritersRequest,
  QueryWritersResponse,
} from "../grpc_gateway/secret/checkpoint/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/checkpoint` module. */
export class CheckpointQuerier {
  constructor(private url: string) {}

  checkpointTip(
    req: QueryCheckpointTipRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryCheckpointTipResponse> {
    return Query.CheckpointTip(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  freshHead(
    req: QueryFreshHeadRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryFreshHeadResponse> {
    return Query.FreshHead(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  writerOf(
    req: QueryWriterOfRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryWriterOfResponse> {
    return Query.WriterOf(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  checkpointTips(
    req: QueryCheckpointTipsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryCheckpointTipsResponse> {
    return Query.CheckpointTips(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  freshHeads(
    req: QueryFreshHeadsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryFreshHeadsResponse> {
    return Query.FreshHeads(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  writers(
    req: QueryWritersRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryWritersResponse> {
    return Query.Writers(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  params(
    req: QueryParamsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryParamsResponse> {
    return Query.Params(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  headerMMR(
    req: QueryHeaderMMRRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryHeaderMMRResponse> {
    return Query.HeaderMMR(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
