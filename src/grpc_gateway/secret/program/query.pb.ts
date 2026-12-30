/* eslint-disable */
// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js. DO NOT EDIT.

import * as fm from "../../fetch.pb";
import * as Types from "./types.pb";
export * from "./types.pb";

export class Query {
  static Program(req: Types.QueryProgramRequest, initReq?: fm.InitReq): Promise<Types.QueryProgramResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/program?${qs}` : `/secret/program/program`;
    return fm.fetchReq<Types.QueryProgramRequest, Types.QueryProgramResponse>(path, { ...initReq, method: "GET" });
  }
  static Versions(req: Types.QueryVersionsRequest, initReq?: fm.InitReq): Promise<Types.QueryVersionsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/versions?${qs}` : `/secret/program/versions`;
    return fm.fetchReq<Types.QueryVersionsRequest, Types.QueryVersionsResponse>(path, { ...initReq, method: "GET" });
  }
  static Machines(req: Types.QueryMachinesRequest, initReq?: fm.InitReq): Promise<Types.QueryMachinesResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/machines?${qs}` : `/secret/program/machines`;
    return fm.fetchReq<Types.QueryMachinesRequest, Types.QueryMachinesResponse>(path, { ...initReq, method: "GET" });
  }
  static Pins(req: Types.QueryPinsRequest, initReq?: fm.InitReq): Promise<Types.QueryPinsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/pins?${qs}` : `/secret/program/pins`;
    return fm.fetchReq<Types.QueryPinsRequest, Types.QueryPinsResponse>(path, { ...initReq, method: "GET" });
  }
  static Programs(req: Types.QueryProgramsRequest, initReq?: fm.InitReq): Promise<Types.QueryProgramsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/programs?${qs}` : `/secret/program/programs`;
    return fm.fetchReq<Types.QueryProgramsRequest, Types.QueryProgramsResponse>(path, { ...initReq, method: "GET" });
  }
  static Params(req: Types.QueryParamsRequest, initReq?: fm.InitReq): Promise<Types.QueryParamsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/params?${qs}` : `/secret/program/params`;
    return fm.fetchReq<Types.QueryParamsRequest, Types.QueryParamsResponse>(path, { ...initReq, method: "GET" });
  }
  static BindFee(req: Types.QueryBindFeeRequest, initReq?: fm.InitReq): Promise<Types.QueryBindFeeResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/bind_fee?${qs}` : `/secret/program/bind_fee`;
    return fm.fetchReq<Types.QueryBindFeeRequest, Types.QueryBindFeeResponse>(path, { ...initReq, method: "GET" });
  }
  static GovOS(req: Types.QueryGovOSRequest, initReq?: fm.InitReq): Promise<Types.QueryGovOSResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/gov_os?${qs}` : `/secret/program/gov_os`;
    return fm.fetchReq<Types.QueryGovOSRequest, Types.QueryGovOSResponse>(path, { ...initReq, method: "GET" });
  }
  static KmsMembers(req: Types.QueryKmsMembersRequest, initReq?: fm.InitReq): Promise<Types.QueryKmsMembersResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/kms_members?${qs}` : `/secret/program/kms_members`;
    return fm.fetchReq<Types.QueryKmsMembersRequest, Types.QueryKmsMembersResponse>(path, { ...initReq, method: "GET" });
  }
  static KmsPending(req: Types.QueryKmsPendingRequest, initReq?: fm.InitReq): Promise<Types.QueryKmsPendingResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/kms_pending?${qs}` : `/secret/program/kms_pending`;
    return fm.fetchReq<Types.QueryKmsPendingRequest, Types.QueryKmsPendingResponse>(path, { ...initReq, method: "GET" });
  }
  static KmsActivations(req: Types.QueryKmsActivationsRequest, initReq?: fm.InitReq): Promise<Types.QueryKmsActivationsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/kms_activations?${qs}` : `/secret/program/kms_activations`;
    return fm.fetchReq<Types.QueryKmsActivationsRequest, Types.QueryKmsActivationsResponse>(path, { ...initReq, method: "GET" });
  }
  static OSImageMeta(req: Types.QueryOSImageMetaRequest, initReq?: fm.InitReq): Promise<Types.QueryOSImageMetaResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/os_image_meta?${qs}` : `/secret/program/os_image_meta`;
    return fm.fetchReq<Types.QueryOSImageMetaRequest, Types.QueryOSImageMetaResponse>(path, { ...initReq, method: "GET" });
  }
  static OSImageProposal(req: Types.QueryOSImageProposalRequest, initReq?: fm.InitReq): Promise<Types.QueryOSImageProposalResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/os_image_proposal?${qs}` : `/secret/program/os_image_proposal`;
    return fm.fetchReq<Types.QueryOSImageProposalRequest, Types.QueryOSImageProposalResponse>(path, { ...initReq, method: "GET" });
  }
  static OSImageProposals(req: Types.QueryOSImageProposalsRequest, initReq?: fm.InitReq): Promise<Types.QueryOSImageProposalsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/os_image_proposals?${qs}` : `/secret/program/os_image_proposals`;
    return fm.fetchReq<Types.QueryOSImageProposalsRequest, Types.QueryOSImageProposalsResponse>(path, { ...initReq, method: "GET" });
  }
  static OSGovParams(req: Types.QueryOSGovParamsRequest, initReq?: fm.InitReq): Promise<Types.QueryOSGovParamsResponse> {
    const qs = fm.renderURLSearchParams(req as Record<string, unknown>, []);
    const path = qs ? `/secret/program/os_gov_params?${qs}` : `/secret/program/os_gov_params`;
    return fm.fetchReq<Types.QueryOSGovParamsRequest, Types.QueryOSGovParamsResponse>(path, { ...initReq, method: "GET" });
  }
}
