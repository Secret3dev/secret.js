// Code generated from proto/secret-v2.0.pb by scripts/generate_v2_grpc_gateway.js.
import {
  Query,
  QueryVaultRequest,
  QueryVaultResponse,
} from "../grpc_gateway/secret/vault/query.pb";

export {
  QueryVaultRequest,
  QueryVaultResponse,
} from "../grpc_gateway/secret/vault/query.pb";

/** Typed REST/gRPC-Gateway querier for the Secret Network v2.0 `x/vault` module. */
export class VaultQuerier {
  constructor(private url: string) {}

  vault(
    req: QueryVaultRequest = {},
    headers?: HeadersInit,
  ): Promise<QueryVaultResponse> {
    return Query.Vault(req, {
      headers,
      pathPrefix: this.url,
    });
  }

}
