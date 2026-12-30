/**
 * Canonical Secret Zone Agent API route table and URL builders.
 * Wire-compatible with the `sz` CLI route table under `/api/agent/v1`.
 */

export const AGENT_API_BASE = "/api/agent/v1";

export type RouteAuth = "none" | "bearer" | "pop";
export type RouteSource = "published" | "edge_extension";

export interface RouteSpec {
  readonly method: "GET" | "POST" | "PUT" | "DELETE";
  readonly template: string;
  readonly auth: RouteAuth;
  readonly source: RouteSource;
  readonly action: string;
}

export const AGENT_ROUTES: ReadonlyArray<RouteSpec> = [
  // Pairing
  { method: "POST", template: "/pair/start", auth: "none", source: "published", action: "pair.start" },
  { method: "POST", template: "/pair/poll", auth: "none", source: "published", action: "pair.poll" },
  // Identity & quotas
  { method: "GET", template: "/whoami", auth: "bearer", source: "published", action: "account.whoami" },
  { method: "GET", template: "/quotas", auth: "bearer", source: "published", action: "account.quotas" },
  // Secret Sites
  { method: "GET", template: "/sites", auth: "bearer", source: "published", action: "site.list" },
  { method: "GET", template: "/sites/{site}", auth: "bearer", source: "edge_extension", action: "site.get" },
  { method: "GET", template: "/sites/{site}/logs", auth: "bearer", source: "edge_extension", action: "site.logs" },
  { method: "POST", template: "/sites/{site}/stages", auth: "bearer", source: "edge_extension", action: "site.stage.create" },
  { method: "PUT", template: "/stage/{site}/{path}", auth: "bearer", source: "published", action: "site.stage.put" },
  { method: "POST", template: "/sites/{site}/publish", auth: "bearer", source: "edge_extension", action: "site.publish" },
  { method: "POST", template: "/publish", auth: "bearer", source: "published", action: "site.publish_manifest" },
  { method: "POST", template: "/promote", auth: "bearer", source: "published", action: "site.promote" },
  { method: "POST", template: "/rollback", auth: "bearer", source: "published", action: "site.rollback" },
  // Secret Bucket
  { method: "GET", template: "/buckets", auth: "bearer", source: "edge_extension", action: "bucket.list" },
  { method: "GET", template: "/buckets/{bucket}/objects", auth: "bearer", source: "edge_extension", action: "bucket.objects" },
  { method: "GET", template: "/bucket/{bucket}/{key}", auth: "bearer", source: "published", action: "bucket.get" },
  { method: "PUT", template: "/bucket/{bucket}/{key}", auth: "bearer", source: "published", action: "bucket.put" },
  { method: "DELETE", template: "/bucket/{bucket}/{key}", auth: "bearer", source: "published", action: "bucket.delete" },
  // Agent tokens
  { method: "GET", template: "/tokens", auth: "bearer", source: "edge_extension", action: "token.list" },
  { method: "POST", template: "/tokens/{token}/revoke", auth: "bearer", source: "edge_extension", action: "token.revoke" },
  // CVMs (mutating & sensitive routes require PoP)
  { method: "GET", template: "/cvms", auth: "bearer", source: "edge_extension", action: "cvm.list" },
  { method: "GET", template: "/cvms/{cvm}", auth: "bearer", source: "edge_extension", action: "cvm.get" },
  { method: "GET", template: "/cvms/{cvm}/logs", auth: "pop", source: "edge_extension", action: "cvm.logs" },
  { method: "POST", template: "/cvms/{cvm}/deploy", auth: "pop", source: "edge_extension", action: "cvm.deploy" },
  { method: "POST", template: "/cvms/{cvm}/control", auth: "pop", source: "edge_extension", action: "cvm.control" },
  { method: "POST", template: "/cvms/{cvm}/attach", auth: "pop", source: "edge_extension", action: "cvm.attach" },
  { method: "POST", template: "/cvms/{cvm}/access", auth: "pop", source: "edge_extension", action: "cvm.access" },
  { method: "POST", template: "/cvms/{cvm}/secret", auth: "pop", source: "edge_extension", action: "cvm.secret" },
  // Secret SI
  { method: "GET", template: "/si", auth: "bearer", source: "edge_extension", action: "si.status" },
  { method: "GET", template: "/si/receipts", auth: "bearer", source: "edge_extension", action: "si.receipts" },
  { method: "POST", template: "/si/runs", auth: "pop", source: "edge_extension", action: "si.run.start" },
  { method: "POST", template: "/si/runs/{run}/stop", auth: "pop", source: "edge_extension", action: "si.run.stop" },
  { method: "POST", template: "/si/secrets/{name}", auth: "pop", source: "edge_extension", action: "si.secret" },
];

export function encodeSegment(value: string): string {
  if (
    !value ||
    value === "." ||
    value === ".." ||
    value.includes("/") ||
    value.includes("\\") ||
    /[\x00-\x1f\x7f]/.test(value)
  ) {
    throw new Error(`Invalid path segment: "${value}"`);
  }
  return encodeURIComponent(value);
}

export function encodeRelativePath(relPath: string): string {
  const trimmed = relPath.replace(/^\/+/, "");
  if (!trimmed) {
    throw new Error("Relative path must not be empty");
  }
  const parts = trimmed.split("/");
  return parts.map(encodeSegment).join("/");
}

function at(rel: string): string {
  return `${AGENT_API_BASE}${rel}`;
}

export const routes = {
  pairStart: () => at("/pair/start"),
  pairPoll: () => at("/pair/poll"),
  whoami: () => at("/whoami"),
  quotas: () => at("/quotas"),

  sites: () => at("/sites"),
  site: (site: string) => at(`/sites/${encodeSegment(site)}`),
  siteLogs: (site: string) => at(`/sites/${encodeSegment(site)}/logs`),
  siteStages: (site: string) => at(`/sites/${encodeSegment(site)}/stages`),
  stageFile: (site: string, filePath: string, stageId?: string) => {
    const base = at(`/stage/${encodeSegment(site)}/${encodeRelativePath(filePath)}`);
    return stageId ? `${base}?stage=${encodeURIComponent(stageId)}` : base;
  },
  sitePublish: (site: string) => at(`/sites/${encodeSegment(site)}/publish`),
  publishManifest: () => at("/publish"),
  promote: () => at("/promote"),
  rollback: () => at("/rollback"),

  buckets: () => at("/buckets"),
  bucketObjects: (bucket: string, prefix?: string) => {
    const base = at(`/buckets/${encodeSegment(bucket)}/objects`);
    return prefix ? `${base}?prefix=${encodeURIComponent(prefix)}` : base;
  },
  bucketObject: (bucket: string, key: string) =>
    at(`/bucket/${encodeSegment(bucket)}/${encodeRelativePath(key)}`),

  tokens: () => at("/tokens"),
  revokeToken: (tokenId: string) => at(`/tokens/${encodeSegment(tokenId)}/revoke`),

  cvms: () => at("/cvms"),
  cvm: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}`),
  cvmLogs: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/logs`),
  cvmDeploy: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/deploy`),
  cvmControl: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/control`),
  cvmAttach: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/attach`),
  cvmAccess: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/access`),
  cvmSecret: (cvm: string) => at(`/cvms/${encodeSegment(cvm)}/secret`),

  siStatus: () => at("/si"),
  siReceipts: () => at("/si/receipts"),
  siRuns: () => at("/si/runs"),
  siRunStop: (runId: string) => at(`/si/runs/${encodeSegment(runId)}/stop`),
  siSecret: (name: string) => at(`/si/secrets/${encodeSegment(name)}`),

  edgeAttestation: (nonceHex: string) => {
    if (!/^[0-9a-fA-F]{1,128}$/.test(nonceHex) || nonceHex.length % 2 !== 0) {
      throw new Error("Attestation nonce must be a valid even-length hex string");
    }
    return `/secret-zone-1/attestation?nonce=${nonceHex.toLowerCase()}`;
  },
} as const;
