// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryBindFeeRequest,
  QueryBindFeeResponse,
  QueryGovOSRequest,
  QueryGovOSResponse,
  QueryKmsActivationsRequest,
  QueryKmsActivationsResponse,
  QueryKmsMembersRequest,
  QueryKmsMembersResponse,
  QueryKmsPendingRequest,
  QueryKmsPendingResponse,
  QueryMachinesRequest,
  QueryMachinesResponse,
  QueryOSGovParamsRequest,
  QueryOSGovParamsResponse,
  QueryOSImageMetaRequest,
  QueryOSImageMetaResponse,
  QueryOSImageProposalRequest,
  QueryOSImageProposalResponse,
  QueryOSImageProposalsRequest,
  QueryOSImageProposalsResponse,
  QueryParamsRequest,
  QueryParamsResponse,
  QueryPinsRequest,
  QueryPinsResponse,
  QueryProgramRequest,
  QueryProgramResponse,
  QueryProgramsRequest,
  QueryProgramsResponse,
  QueryVersionsRequest,
  QueryVersionsResponse,
} from "../grpc_gateway/secret/program/query.pb";

export {
  QueryBindFeeRequest,
  QueryBindFeeResponse,
  QueryGovOSRequest,
  QueryGovOSResponse,
  QueryKmsActivationsRequest,
  QueryKmsActivationsResponse,
  QueryKmsMembersRequest,
  QueryKmsMembersResponse,
  QueryKmsPendingRequest,
  QueryKmsPendingResponse,
  QueryMachinesRequest,
  QueryMachinesResponse,
  QueryOSGovParamsRequest,
  QueryOSGovParamsResponse,
  QueryOSImageMetaRequest,
  QueryOSImageMetaResponse,
  QueryOSImageProposalRequest,
  QueryOSImageProposalResponse,
  QueryOSImageProposalsRequest,
  QueryOSImageProposalsResponse,
  QueryParamsRequest as ProgramQueryParamsRequest,
  QueryParamsResponse as ProgramQueryParamsResponse,
  QueryPinsRequest,
  QueryPinsResponse,
  QueryProgramRequest,
  QueryProgramResponse,
  QueryProgramsRequest,
  QueryProgramsResponse,
  QueryVersionsRequest,
  QueryVersionsResponse,
} from "../grpc_gateway/secret/program/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/program` module. */
export class ProgramQuerier {
  constructor(private url: string) {}

  program(
    req: QueryProgramRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryProgramResponse> {
    return Query.Program(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  versions(
    req: QueryVersionsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryVersionsResponse> {
    return Query.Versions(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  machines(
    req: QueryMachinesRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryMachinesResponse> {
    return Query.Machines(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  pins(
    req: QueryPinsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryPinsResponse> {
    return Query.Pins(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  programs(
    req: QueryProgramsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryProgramsResponse> {
    return Query.Programs(req, {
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

  bindFee(
    req: QueryBindFeeRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryBindFeeResponse> {
    return Query.BindFee(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  govOS(
    req: QueryGovOSRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryGovOSResponse> {
    return Query.GovOS(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  kmsMembers(
    req: QueryKmsMembersRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryKmsMembersResponse> {
    return Query.KmsMembers(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  kmsPending(
    req: QueryKmsPendingRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryKmsPendingResponse> {
    return Query.KmsPending(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  kmsActivations(
    req: QueryKmsActivationsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryKmsActivationsResponse> {
    return Query.KmsActivations(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  osImageMeta(
    req: QueryOSImageMetaRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryOSImageMetaResponse> {
    return Query.OSImageMeta(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  osImageProposal(
    req: QueryOSImageProposalRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryOSImageProposalResponse> {
    return Query.OSImageProposal(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  osImageProposals(
    req: QueryOSImageProposalsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryOSImageProposalsResponse> {
    return Query.OSImageProposals(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  osGovParams(
    req: QueryOSGovParamsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryOSGovParamsResponse> {
    return Query.OSGovParams(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
