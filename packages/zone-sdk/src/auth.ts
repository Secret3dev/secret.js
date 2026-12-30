/**
 * Secret Zone Agent API Proof-of-Possession (`SZ-CLI-POP-1`) and Bearer auth
 * primitives, wire-compatible with `tools/sz/src/pop.rs`.
 */

import { sha256 } from "@noble/hashes/sha256";
import {
  bytesToBase64,
  bytesToBase64Url,
  concatBytes,
  utf8ToBytes,
} from "./encoding";
import { RouteAuth } from "./routes";

export const POP_DOMAIN = utf8ToBytes("SZ-CLI-POP-1");
export const POP_MAX_SKEW_SECS = 120;
export const POP_REPLAY_WINDOW_SECS = 300;

export enum PopKeyType {
  Bearer = 0,
  P256 = 2,
  Ed25519 = 3,
}

export class ZoneAuthError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "ZoneAuthError";
  }
}

export interface PopRoute {
  readonly method: string;
  readonly host: string;
  readonly pathAndQuery: string;
  readonly action: string;
}

export interface PopPreimageInput {
  readonly keyType: PopKeyType;
  readonly agentKeyId: Uint8Array;
  readonly route: PopRoute;
  readonly timestampSecs: number;
  readonly nonce: Uint8Array;
  readonly bodySha256: Uint8Array;
}

export interface PopSigner {
  readonly keyType: PopKeyType.P256 | PopKeyType.Ed25519;
  readonly agentKeyId: Uint8Array;
  sign(preimage: Uint8Array): Promise<Uint8Array> | Uint8Array;
}

export interface PopHeaders {
  readonly authorization: string;
  readonly contentDigest: string;
}

export interface ZoneCredentials {
  readonly bearerToken?: string;
  readonly popSigner?: PopSigner;
}

function u16be(n: number): Uint8Array {
  if (!Number.isInteger(n) || n < 0 || n > 0xffff) {
    throw new ZoneAuthError("usage", "PoP field exceeds u16 length limit");
  }
  return new Uint8Array([(n >> 8) & 0xff, n & 0xff]);
}

function i64be(n: number): Uint8Array {
  if (!Number.isSafeInteger(n)) {
    throw new ZoneAuthError("usage", "PoP timestamp must be a safe integer");
  }
  const buf = new ArrayBuffer(8);
  const view = new DataView(buf);
  const hi = Math.floor(n / 0x100000000);
  const lo = n >>> 0;
  view.setInt32(0, hi, false);
  view.setUint32(4, lo, false);
  return new Uint8Array(buf);
}

/** Lowercase host with `:port` omitted when 443, IPv6 bracketed. */
export function canonicalHost(endpoint: URL): string {
  const host = endpoint.hostname.toLowerCase();
  const formatted = host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
  const port = endpoint.port ? Number(endpoint.port) : endpoint.protocol === "http:" ? 80 : 443;
  return port === 443 ? formatted : `${formatted}:${port}`;
}

/**
 * Build the exact `SZ-CLI-POP-1` signed preimage:
 * `"SZ-CLI-POP-1" || 0x00 || u8(key_type) || agent_key_id(16) || u16be||method || u16be||host || u16be||path_and_query || i64be(ts) || nonce(16) || body_sha256(32) || u16be||action`
 */
export function buildPopPreimage(input: PopPreimageInput): Uint8Array {
  if (input.keyType !== PopKeyType.P256 && input.keyType !== PopKeyType.Ed25519) {
    throw new ZoneAuthError(
      "pop_required",
      "A bearer-only key cannot sign a PoP request",
    );
  }
  if (input.agentKeyId.length !== 16) {
    throw new ZoneAuthError("pop_key_invalid", "agentKeyId must be 16 bytes");
  }
  if (input.nonce.length !== 16) {
    throw new ZoneAuthError("usage", "PoP nonce must be 16 bytes");
  }
  if (input.bodySha256.length !== 32) {
    throw new ZoneAuthError("usage", "bodySha256 must be 32 bytes");
  }
  const { method, host, pathAndQuery, action } = input.route;
  if (!method || !/^[A-Z]+$/.test(method)) {
    throw new ZoneAuthError("usage", "PoP method must be uppercase ASCII");
  }
  if (!host || /[A-Z\s]/.test(host)) {
    throw new ZoneAuthError("usage", "PoP host must be lowercase ASCII without spaces");
  }
  if (!pathAndQuery.startsWith("/") || /\s/.test(pathAndQuery)) {
    throw new ZoneAuthError("usage", "PoP pathAndQuery must start with / and contain no spaces");
  }
  if (!action || !/^[a-z._]+$/.test(action)) {
    throw new ZoneAuthError("usage", "PoP action name is invalid");
  }

  const methodBytes = utf8ToBytes(method);
  const hostBytes = utf8ToBytes(host);
  const pathBytes = utf8ToBytes(pathAndQuery);
  const actionBytes = utf8ToBytes(action);

  return concatBytes(
    POP_DOMAIN,
    new Uint8Array([0x00, input.keyType]),
    input.agentKeyId,
    u16be(methodBytes.length),
    methodBytes,
    u16be(hostBytes.length),
    hostBytes,
    u16be(pathBytes.length),
    pathBytes,
    i64be(input.timestampSecs),
    input.nonce,
    input.bodySha256,
    u16be(actionBytes.length),
    actionBytes,
  );
}

/** RFC 9530 `Content-Digest: sha-256=:<base64>:` header value. */
export function formatContentDigest(body: Uint8Array): string {
  return `sha-256=:${bytesToBase64(sha256(body))}:`;
}

function randomBytes16(): Uint8Array {
  const buf = new Uint8Array(16);
  const gCrypto = (globalThis as { crypto?: { getRandomValues?: (b: Uint8Array) => Uint8Array } }).crypto;
  if (gCrypto && typeof gCrypto.getRandomValues === "function") {
    gCrypto.getRandomValues(buf);
    return buf;
  }
  // Node.js fallback when WebCrypto global is not injected
  if (typeof require === "function") {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const nodeCrypto = require("crypto") as { randomFillSync: (b: Uint8Array) => Uint8Array };
    nodeCrypto.randomFillSync(buf);
    return buf;
  }
  throw new ZoneAuthError("usage", "No cryptographically secure random number generator available");
}

/** Sign an Agent API request using `SZ-PoP v=1`. */
export async function signPopRequest(
  signer: PopSigner,
  route: PopRoute,
  body: Uint8Array,
  options?: { timestampSecs?: number; nonce?: Uint8Array },
): Promise<PopHeaders> {
  const ts = options?.timestampSecs ?? Math.floor(Date.now() / 1000);
  const nonce = options?.nonce ?? randomBytes16();
  const bodyHash = sha256(body);
  const preimage = buildPopPreimage({
    keyType: signer.keyType,
    agentKeyId: signer.agentKeyId,
    route,
    timestampSecs: ts,
    nonce,
    bodySha256: bodyHash,
  });
  if (!Number.isSafeInteger(ts) || ts <= 0) {
    throw new ZoneAuthError("usage", "PoP timestamp must be a positive safe integer");
  }
  const sig = await signer.sign(preimage);
  if (!(sig instanceof Uint8Array) || sig.length === 0) {
    throw new ZoneAuthError("pop_sig_invalid", "PoP signer returned an empty signature");
  }
  const authorization = [
    `SZ-PoP v=1`,
    `key=${bytesToBase64Url(signer.agentKeyId)}`,
    `ts=${ts}`,
    `nonce=${bytesToBase64Url(nonce)}`,
    `sig=${bytesToBase64Url(sig)}`,
  ].join(", ");
  return {
    authorization,
    contentDigest: `sha-256=:${bytesToBase64(bodyHash)}:`,
  };
}

/**
 * Enforce Secret Zone credential separation:
 * - Never send both Bearer and PoP on the same request (`auth_ambiguous`).
 * - Never fall back to a Bearer token on a PoP-only route (`pop_required`).
 */
export function selectAuthMode(
  routeAuth: RouteAuth,
  creds?: ZoneCredentials,
): "none" | "bearer" | "pop" {
  if (routeAuth === "none") return "none";

  const hasBearer = Boolean(creds?.bearerToken);
  const hasPop = Boolean(creds?.popSigner);

  if (routeAuth === "pop") {
    if (!hasPop) {
      throw new ZoneAuthError(
        "pop_required",
        "This route requires a Proof-of-Possession key; bearer tokens are refused",
      );
    }
    return "pop";
  }

  // Bearer-eligible route: prefer PoP if only PoP is configured, or Bearer if
  // only Bearer is configured; reject if caller explicitly passes both without
  // choosing one only when route is strict, or use PoP cleanly when both exist?
  // Mirror `tools/sz`: never attach both headers simultaneously.
  if (hasPop && !hasBearer) return "pop";
  if (hasBearer) return "bearer";

  throw new ZoneAuthError(
    "auth_missing",
    "Route requires a bearer token or PoP signer",
  );
}
