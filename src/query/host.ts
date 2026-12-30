// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryChallengeRequest,
  QueryChallengeResponse,
  QueryHostRequest,
  QueryHostResponse,
  QueryHostsRequest,
  QueryHostsResponse,
  QueryParamsRequest,
  QueryParamsResponse,
  QueryPendingGrantsRequest,
  QueryPendingGrantsResponse,
  QueryPlacementRequest,
  QueryPlacementResponse,
  QueryPlacementsRequest,
  QueryPlacementsResponse,
  QueryProposalSpentRequest,
  QueryProposalSpentResponse,
  QueryRecentBlockHashRequest,
  QueryRecentBlockHashResponse,
  QueryRunPolicyRequest,
  QueryRunPolicyResponse,
  QueryRunRequest,
  QueryRunResponse,
  QuerySeatRequest,
  QuerySeatResponse,
  QuerySeatsRequest,
  QuerySeatsResponse,
} from "../grpc_gateway/secret/host/query.pb";

export {
  QueryChallengeRequest,
  QueryChallengeResponse,
  QueryHostRequest,
  QueryHostResponse,
  QueryHostsRequest,
  QueryHostsResponse,
  QueryParamsRequest as HostQueryParamsRequest,
  QueryParamsResponse as HostQueryParamsResponse,
  QueryPendingGrantsRequest,
  QueryPendingGrantsResponse,
  QueryPlacementRequest,
  QueryPlacementResponse,
  QueryPlacementsRequest,
  QueryPlacementsResponse,
  QueryProposalSpentRequest,
  QueryProposalSpentResponse,
  QueryRecentBlockHashRequest,
  QueryRecentBlockHashResponse,
  QueryRunPolicyRequest,
  QueryRunPolicyResponse,
  QueryRunRequest,
  QueryRunResponse,
  QuerySeatRequest,
  QuerySeatResponse,
  QuerySeatsRequest,
  QuerySeatsResponse,
} from "../grpc_gateway/secret/host/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/host` module. */
export class HostQuerier {
  constructor(private url: string) {}

  host(
    req: QueryHostRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryHostResponse> {
    return Query.Host(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  seat(
    req: QuerySeatRequest = {},
    headers?: HeadersInit,
  ): Promise<QuerySeatResponse> {
    return Query.Seat(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  placement(
    req: QueryPlacementRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryPlacementResponse> {
    return Query.Placement(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  hosts(
    req: QueryHostsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryHostsResponse> {
    return Query.Hosts(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  seats(
    req: QuerySeatsRequest = {},
    headers?: HeadersInit,
  ): Promise<QuerySeatsResponse> {
    return Query.Seats(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  placements(
    req: QueryPlacementsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryPlacementsResponse> {
    return Query.Placements(req, {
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

  runPolicy(
    req: QueryRunPolicyRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryRunPolicyResponse> {
    return Query.RunPolicy(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  run(
    req: QueryRunRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryRunResponse> {
    return Query.Run(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  challenge(
    req: QueryChallengeRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryChallengeResponse> {
    return Query.Challenge(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  recentBlockHash(
    req: QueryRecentBlockHashRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryRecentBlockHashResponse> {
    return Query.RecentBlockHash(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  pendingGrants(
    req: QueryPendingGrantsRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryPendingGrantsResponse> {
    return Query.PendingGrants(req, {
      headers,
      pathPrefix: this.url,
    });
  }

  proposalSpent(
    req: QueryProposalSpentRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryProposalSpentResponse> {
    return Query.ProposalSpent(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
