/**
 * Typed TypeScript client for Secret Zone TDs: Secret Sites, Secret Bucket,
 * CVMs, Secret SI, Agent Tokens, Edge Attestation, and Secret Router handles.
 */

import {
  canonicalHost,
  selectAuthMode,
  signPopRequest,
  ZoneCredentials,
} from "./auth";
import { utf8ToBytes } from "./encoding";
import { encodeSegment, RouteAuth, routes } from "./routes";
import { EdgeSessionAttestation } from "./tdx";

export type FetchLike = (
  input: string,
  init?: RequestInit,
) => Promise<Response>;

export interface SecretZoneClientOptions {
  /** Base origin URL of the Secret Zone endpoint (e.g. `https://secret.zone`). */
  readonly baseUrl: string;
  /** Optional Secret Router base origin URL (defaults to `baseUrl`). */
  readonly routerBaseUrl?: string;
  readonly credentials?: ZoneCredentials;
  /** Custom fetch implementation (defaults to `globalThis.fetch`). */
  readonly fetch?: FetchLike;
  /** Allow plaintext http:// to non-loopback hosts (default: false; fail-closed). */
  readonly allowInsecureHttp?: boolean;
  /** Fetch redirect policy (default: "error" to prevent redirect SSRF and credential leaks). */
  readonly redirect?: RequestRedirect;
}

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]", "::1"]);

function validateEndpointUrl(rawUrl: string, allowInsecureHttp: boolean): URL {
  const parsed = new URL(rawUrl.replace(/\/+$/, ""));
  if (parsed.username || parsed.password) {
    throw new Error("Endpoint URL must not contain embedded credentials");
  }
  if (parsed.protocol === "https:") {
    return parsed;
  }
  if (
    parsed.protocol === "http:" &&
    (allowInsecureHttp || LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase()))
  ) {
    return parsed;
  }
  throw new Error(
    `Refusing insecure or unsupported endpoint URL scheme "${parsed.protocol}" for host "${parsed.hostname}"`,
  );
}

export class ZoneApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: unknown,
    message?: string,
  ) {
    super(message ?? `Secret Zone API error (HTTP ${status})`);
    this.name = "ZoneApiError";
  }
}

export interface SiteSummary {
  name: string;
  url?: string;
  active_stage?: string;
  updated_at?: string;
}

export interface BucketObjectEntry {
  key: string;
  size: number;
  etag?: string;
  last_modified?: string;
}

export interface CvmSummary {
  name: string;
  status: string;
  image_hash?: string;
  compose_sha256?: string;
}

export interface SiRunRequest {
  model: string;
  payload: Record<string, unknown>;
}

export interface RouterHandleRecord {
  handle: string;
  endpoint?: string;
  active?: boolean;
  attestation_url?: string;
  [key: string]: unknown;
}

export class SecretZoneClient {
  private readonly baseUrl: URL;
  private readonly routerBaseUrl: URL;
  private readonly credentials?: ZoneCredentials;
  private readonly fetchImpl: FetchLike;
  private readonly redirectPolicy: RequestRedirect;

  public readonly sites: {
    whoami: () => Promise<Record<string, unknown>>;
    quotas: () => Promise<Record<string, unknown>>;
    list: () => Promise<{ sites: SiteSummary[] }>;
    get: (site: string) => Promise<Record<string, unknown>>;
    logs: (site: string) => Promise<Record<string, unknown>>;
    createStage: (site: string, body?: Record<string, unknown>) => Promise<Record<string, unknown>>;
    putStageFile: (
      site: string,
      filePath: string,
      content: Uint8Array | string,
      stageId?: string,
      contentType?: string,
    ) => Promise<Record<string, unknown>>;
    publishStage: (site: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    publishManifest: (body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    promote: (body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    rollback: (body: Record<string, unknown>) => Promise<Record<string, unknown>>;
  };

  public readonly bucket: {
    listBuckets: () => Promise<Record<string, unknown>>;
    listObjects: (bucket: string, prefix?: string) => Promise<{ objects: BucketObjectEntry[] }>;
    getObject: (bucket: string, key: string) => Promise<Uint8Array>;
    putObject: (
      bucket: string,
      key: string,
      content: Uint8Array | string,
      contentType?: string,
    ) => Promise<Record<string, unknown>>;
    deleteObject: (bucket: string, key: string) => Promise<Record<string, unknown>>;
  };

  public readonly cvm: {
    list: () => Promise<{ cvms: CvmSummary[] }>;
    get: (cvm: string) => Promise<Record<string, unknown>>;
    logs: (cvm: string) => Promise<Record<string, unknown>>;
    deploy: (cvm: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    control: (cvm: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    attach: (cvm: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    access: (cvm: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    setSecret: (cvm: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
  };

  public readonly si: {
    status: () => Promise<Record<string, unknown>>;
    receipts: () => Promise<Record<string, unknown>>;
    startRun: (body: SiRunRequest) => Promise<Record<string, unknown>>;
    stopRun: (runId: string) => Promise<Record<string, unknown>>;
    setSecret: (name: string, body: Record<string, unknown>) => Promise<Record<string, unknown>>;
  };

  public readonly tokens: {
    pairStart: (body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    pairPoll: (body: Record<string, unknown>) => Promise<Record<string, unknown>>;
    list: () => Promise<Record<string, unknown>>;
    revoke: (tokenId: string) => Promise<Record<string, unknown>>;
  };

  public readonly router: {
    resolveHandle: (handle: string) => Promise<RouterHandleRecord>;
    getHandleStatus: (handle: string) => Promise<Record<string, unknown>>;
    getAttestation: () => Promise<Record<string, unknown>>;
  };

  public readonly attestation: {
    fetchEdgeSession: (nonceHex: string) => Promise<EdgeSessionAttestation>;
  };

  constructor(options: SecretZoneClientOptions) {
    const allowInsecureHttp = Boolean(options.allowInsecureHttp);
    this.baseUrl = validateEndpointUrl(options.baseUrl, allowInsecureHttp);
    this.routerBaseUrl = options.routerBaseUrl
      ? validateEndpointUrl(options.routerBaseUrl, allowInsecureHttp)
      : this.baseUrl;
    if (
      options.credentials?.bearerToken !== undefined &&
      (/[\r\n\s\x00-\x1f\x7f]/.test(options.credentials.bearerToken) ||
        options.credentials.bearerToken.length === 0)
    ) {
      throw new Error("Bearer token must be non-empty and contain no whitespace or control characters");
    }
    this.credentials = options.credentials;
    this.redirectPolicy = options.redirect ?? "error";
    this.fetchImpl =
      options.fetch ??
      ((input, init) => {
        if (typeof globalThis.fetch !== "function") {
          throw new Error("No fetch implementation available");
        }
        return globalThis.fetch(input, init);
      });

    this.sites = {
      whoami: () => this.requestJson("GET", routes.whoami(), "bearer", "account.whoami"),
      quotas: () => this.requestJson("GET", routes.quotas(), "bearer", "account.quotas"),
      list: () => this.requestJson("GET", routes.sites(), "bearer", "site.list"),
      get: (site) => this.requestJson("GET", routes.site(site), "bearer", "site.get"),
      logs: (site) => this.requestJson("GET", routes.siteLogs(site), "bearer", "site.logs"),
      createStage: (site, body = {}) =>
        this.requestJson("POST", routes.siteStages(site), "bearer", "site.stage.create", body),
      putStageFile: (site, filePath, content, stageId, contentType) =>
        this.requestRawJson(
          "PUT",
          routes.stageFile(site, filePath, stageId),
          "bearer",
          "site.stage.put",
          typeof content === "string" ? utf8ToBytes(content) : content,
          contentType ?? "application/octet-stream",
        ),
      publishStage: (site, body) =>
        this.requestJson("POST", routes.sitePublish(site), "bearer", "site.publish", body),
      publishManifest: (body) =>
        this.requestJson("POST", routes.publishManifest(), "bearer", "site.publish_manifest", body),
      promote: (body) =>
        this.requestJson("POST", routes.promote(), "bearer", "site.promote", body),
      rollback: (body) =>
        this.requestJson("POST", routes.rollback(), "bearer", "site.rollback", body),
    };

    this.bucket = {
      listBuckets: () => this.requestJson("GET", routes.buckets(), "bearer", "bucket.list"),
      listObjects: (bucket, prefix) =>
        this.requestJson("GET", routes.bucketObjects(bucket, prefix), "bearer", "bucket.objects"),
      getObject: (bucket, key) =>
        this.requestBytes("GET", routes.bucketObject(bucket, key), "bearer", "bucket.get"),
      putObject: (bucket, key, content, contentType) =>
        this.requestRawJson(
          "PUT",
          routes.bucketObject(bucket, key),
          "bearer",
          "bucket.put",
          typeof content === "string" ? utf8ToBytes(content) : content,
          contentType ?? "application/octet-stream",
        ),
      deleteObject: (bucket, key) =>
        this.requestJson("DELETE", routes.bucketObject(bucket, key), "bearer", "bucket.delete"),
    };

    this.cvm = {
      list: () => this.requestJson("GET", routes.cvms(), "bearer", "cvm.list"),
      get: (cvm) => this.requestJson("GET", routes.cvm(cvm), "bearer", "cvm.get"),
      logs: (cvm) => this.requestJson("GET", routes.cvmLogs(cvm), "pop", "cvm.logs"),
      deploy: (cvm, body) =>
        this.requestJson("POST", routes.cvmDeploy(cvm), "pop", "cvm.deploy", body),
      control: (cvm, body) =>
        this.requestJson("POST", routes.cvmControl(cvm), "pop", "cvm.control", body),
      attach: (cvm, body) =>
        this.requestJson("POST", routes.cvmAttach(cvm), "pop", "cvm.attach", body),
      access: (cvm, body) =>
        this.requestJson("POST", routes.cvmAccess(cvm), "pop", "cvm.access", body),
      setSecret: (cvm, body) =>
        this.requestJson("POST", routes.cvmSecret(cvm), "pop", "cvm.secret", body),
    };

    this.si = {
      status: () => this.requestJson("GET", routes.siStatus(), "bearer", "si.status"),
      receipts: () => this.requestJson("GET", routes.siReceipts(), "bearer", "si.receipts"),
      startRun: (body) =>
        this.requestJson("POST", routes.siRuns(), "pop", "si.run.start", body),
      stopRun: (runId) =>
        this.requestJson("POST", routes.siRunStop(runId), "pop", "si.run.stop", {}),
      setSecret: (name, body) =>
        this.requestJson("POST", routes.siSecret(name), "pop", "si.secret", body),
    };

    this.tokens = {
      pairStart: (body) =>
        this.requestJson("POST", routes.pairStart(), "none", "pair.start", body),
      pairPoll: (body) =>
        this.requestJson("POST", routes.pairPoll(), "none", "pair.poll", body),
      list: () => this.requestJson("GET", routes.tokens(), "bearer", "token.list"),
      revoke: (tokenId) =>
        this.requestJson("POST", routes.revokeToken(tokenId), "bearer", "token.revoke", {}),
    };

    this.router = {
      resolveHandle: (handle) =>
        this.requestRouterJson(
          "GET",
          `/v1/handles/${encodeSegment(handle)}`,
        ),
      getHandleStatus: (handle) =>
        this.requestRouterJson(
          "GET",
          `/v1/handles/${encodeSegment(handle)}/status`,
        ),
      getAttestation: () =>
        this.requestRouterJson("GET", "/attestation"),
    };

    this.attestation = {
      fetchEdgeSession: (nonceHex) =>
        this.requestJson("GET", routes.edgeAttestation(nonceHex), "none", "attest.session"),
    };
  }

  private async buildHeaders(
    method: string,
    pathAndQuery: string,
    routeAuth: RouteAuth,
    action: string,
    bodyBytes: Uint8Array,
    contentType?: string,
  ): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    if (contentType) {
      if (/[\r\n\x00-\x1f\x7f]/.test(contentType)) {
        throw new Error("Content-Type header must not contain control characters");
      }
      headers["Content-Type"] = contentType;
    }

    const mode = selectAuthMode(routeAuth, this.credentials);
    if (mode === "bearer" && this.credentials?.bearerToken) {
      headers["Authorization"] = `Bearer ${this.credentials.bearerToken}`;
    } else if (mode === "pop" && this.credentials?.popSigner) {
      const pop = await signPopRequest(
        this.credentials.popSigner,
        {
          method,
          host: canonicalHost(this.baseUrl),
          pathAndQuery,
          action,
        },
        bodyBytes,
      );
      headers["Authorization"] = pop.authorization;
      headers["Content-Digest"] = pop.contentDigest;
    }

    return headers;
  }

  private async requestJson<T>(
    method: string,
    pathAndQuery: string,
    routeAuth: RouteAuth,
    action: string,
    body?: unknown,
  ): Promise<T> {
    const bodyBytes =
      body !== undefined ? utf8ToBytes(JSON.stringify(body)) : new Uint8Array(0);
    return this.requestRawJson<T>(
      method,
      pathAndQuery,
      routeAuth,
      action,
      bodyBytes,
      body !== undefined ? "application/json" : undefined,
    );
  }

  private async requestRawJson<T>(
    method: string,
    pathAndQuery: string,
    routeAuth: RouteAuth,
    action: string,
    bodyBytes: Uint8Array,
    contentType?: string,
  ): Promise<T> {
    const headers = await this.buildHeaders(
      method,
      pathAndQuery,
      routeAuth,
      action,
      bodyBytes,
      contentType,
    );
    const url = `${this.baseUrl.origin}${pathAndQuery}`;
    const res = await this.fetchImpl(url, {
      method,
      headers,
      redirect: this.redirectPolicy,
      body: method === "GET" || method === "HEAD" ? undefined : (bodyBytes as unknown as BodyInit),
    });
    const text = await res.text();
    let parsed: unknown = {};
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }
    if (!res.ok) {
      throw new ZoneApiError(res.status, parsed);
    }
    return parsed as T;
  }

  private async requestBytes(
    method: string,
    pathAndQuery: string,
    routeAuth: RouteAuth,
    action: string,
  ): Promise<Uint8Array> {
    const headers = await this.buildHeaders(
      method,
      pathAndQuery,
      routeAuth,
      action,
      new Uint8Array(0),
    );
    const url = `${this.baseUrl.origin}${pathAndQuery}`;
    const res = await this.fetchImpl(url, { method, headers, redirect: this.redirectPolicy });
    if (!res.ok) {
      const text = await res.text();
      throw new ZoneApiError(res.status, text);
    }
    return new Uint8Array(await res.arrayBuffer());
  }

  private async requestRouterJson<T>(
    method: string,
    pathAndQuery: string,
  ): Promise<T> {
    const url = `${this.routerBaseUrl.origin}${pathAndQuery}`;
    const res = await this.fetchImpl(url, { method, redirect: this.redirectPolicy });
    const text = await res.text();
    let parsed: unknown = {};
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }
    if (!res.ok) {
      throw new ZoneApiError(res.status, parsed);
    }
    return parsed as T;
  }
}
