/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static Host(req: Types.QueryHostRequest, initReq?: fm.InitReq): Promise<Types.QueryHostResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/host?${qs}` : `/secret/host/host`;
    return fm.fetchReq<Types.QueryHostRequest, Types.QueryHostResponse>(path, { ...initReq, method: "GET" });
  }
  static Seat(req: Types.QuerySeatRequest, initReq?: fm.InitReq): Promise<Types.QuerySeatResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/seat?${qs}` : `/secret/host/seat`;
    return fm.fetchReq<Types.QuerySeatRequest, Types.QuerySeatResponse>(path, { ...initReq, method: "GET" });
  }
  static Placement(req: Types.QueryPlacementRequest, initReq?: fm.InitReq): Promise<Types.QueryPlacementResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/placement?${qs}` : `/secret/host/placement`;
    return fm.fetchReq<Types.QueryPlacementRequest, Types.QueryPlacementResponse>(path, { ...initReq, method: "GET" });
  }
  static Hosts(req: Types.QueryHostsRequest, initReq?: fm.InitReq): Promise<Types.QueryHostsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/hosts?${qs}` : `/secret/host/hosts`;
    return fm.fetchReq<Types.QueryHostsRequest, Types.QueryHostsResponse>(path, { ...initReq, method: "GET" });
  }
  static Seats(req: Types.QuerySeatsRequest, initReq?: fm.InitReq): Promise<Types.QuerySeatsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/seats?${qs}` : `/secret/host/seats`;
    return fm.fetchReq<Types.QuerySeatsRequest, Types.QuerySeatsResponse>(path, { ...initReq, method: "GET" });
  }
  static Placements(req: Types.QueryPlacementsRequest, initReq?: fm.InitReq): Promise<Types.QueryPlacementsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/placements?${qs}` : `/secret/host/placements`;
    return fm.fetchReq<Types.QueryPlacementsRequest, Types.QueryPlacementsResponse>(path, { ...initReq, method: "GET" });
  }
  static Params(req: Types.QueryParamsRequest, initReq?: fm.InitReq): Promise<Types.QueryParamsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/params?${qs}` : `/secret/host/params`;
    return fm.fetchReq<Types.QueryParamsRequest, Types.QueryParamsResponse>(path, { ...initReq, method: "GET" });
  }
  static RunPolicy(req: Types.QueryRunPolicyRequest, initReq?: fm.InitReq): Promise<Types.QueryRunPolicyResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/run_policy?${qs}` : `/secret/host/run_policy`;
    return fm.fetchReq<Types.QueryRunPolicyRequest, Types.QueryRunPolicyResponse>(path, { ...initReq, method: "GET" });
  }
  static Run(req: Types.QueryRunRequest, initReq?: fm.InitReq): Promise<Types.QueryRunResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/run?${qs}` : `/secret/host/run`;
    return fm.fetchReq<Types.QueryRunRequest, Types.QueryRunResponse>(path, { ...initReq, method: "GET" });
  }
  static Challenge(req: Types.QueryChallengeRequest, initReq?: fm.InitReq): Promise<Types.QueryChallengeResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/challenge?${qs}` : `/secret/host/challenge`;
    return fm.fetchReq<Types.QueryChallengeRequest, Types.QueryChallengeResponse>(path, { ...initReq, method: "GET" });
  }
  static RecentBlockHash(req: Types.QueryRecentBlockHashRequest, initReq?: fm.InitReq): Promise<Types.QueryRecentBlockHashResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/recent_block_hash?${qs}` : `/secret/host/recent_block_hash`;
    return fm.fetchReq<Types.QueryRecentBlockHashRequest, Types.QueryRecentBlockHashResponse>(path, { ...initReq, method: "GET" });
  }
  static PendingGrants(req: Types.QueryPendingGrantsRequest, initReq?: fm.InitReq): Promise<Types.QueryPendingGrantsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/pending_grants?${qs}` : `/secret/host/pending_grants`;
    return fm.fetchReq<Types.QueryPendingGrantsRequest, Types.QueryPendingGrantsResponse>(path, { ...initReq, method: "GET" });
  }
  static ProposalSpent(req: Types.QueryProposalSpentRequest, initReq?: fm.InitReq): Promise<Types.QueryProposalSpentResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/host/proposal_spent?${qs}` : `/secret/host/proposal_spent`;
    return fm.fetchReq<Types.QueryProposalSpentRequest, Types.QueryProposalSpentResponse>(path, { ...initReq, method: "GET" });
  }
}
