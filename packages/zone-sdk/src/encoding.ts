/**
 * Constant-time comparison, strict hex, base64, base64url, and UTF-8 helpers
 * shared across browser and Node.js runtimes.
 */

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder("utf-8", { fatal: true });

export function utf8ToBytes(input: string): Uint8Array {
  return textEncoder.encode(input);
}

export function bytesToUtf8(bytes: Uint8Array): string {
  return textDecoder.decode(bytes);
}

/** Constant-time equality over equal-length byte arrays. */
export function ctEq(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

export function isAllZero(bytes: Uint8Array): boolean {
  let acc = 0;
  for (let i = 0; i < bytes.length; i++) {
    acc |= bytes[i];
  }
  return acc === 0;
}

export function bytesToHex(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += bytes[i].toString(16).padStart(2, "0");
  }
  return out;
}

/** Strict lowercase hex decoder; rejects uppercase, odd length, or non-hex bytes. */
export function parseStrictLowerHex(
  hex: string,
  expectedBytes?: number,
): Uint8Array | null {
  if (typeof hex !== "string" || hex.length % 2 !== 0) return null;
  if (expectedBytes !== undefined && hex.length !== expectedBytes * 2) {
    return null;
  }
  if (!/^[0-9a-f]*$/.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

const B64_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

export function bytesToBase64(bytes: Uint8Array): string {
  let out = "";
  const len = bytes.length;
  for (let i = 0; i < len; i += 3) {
    const a = bytes[i];
    const b = i + 1 < len ? bytes[i + 1] : 0;
    const c = i + 2 < len ? bytes[i + 2] : 0;
    const triple = (a << 16) | (b << 8) | c;
    out += B64_CHARS[(triple >> 18) & 0x3f];
    out += B64_CHARS[(triple >> 12) & 0x3f];
    out += i + 1 < len ? B64_CHARS[(triple >> 6) & 0x3f] : "=";
    out += i + 2 < len ? B64_CHARS[triple & 0x3f] : "=";
  }
  return out;
}

export function base64ToBytes(b64: string): Uint8Array {
  if (typeof b64 !== "string" || b64.length % 4 !== 0) {
    throw new Error("Invalid base64 string length");
  }
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(b64)) {
    throw new Error("Invalid base64 encoding");
  }
  const pad = b64.endsWith("==") ? 2 : b64.endsWith("=") ? 1 : 0;
  const outLen = (b64.length / 4) * 3 - pad;
  const out = new Uint8Array(outLen);
  let pos = 0;
  for (let i = 0; i < b64.length; i += 4) {
    const c0 = B64_CHARS.indexOf(b64[i]);
    const c1 = B64_CHARS.indexOf(b64[i + 1]);
    const c2 = b64[i + 2] === "=" ? 0 : B64_CHARS.indexOf(b64[i + 2]);
    const c3 = b64[i + 3] === "=" ? 0 : B64_CHARS.indexOf(b64[i + 3]);
    const triple = (c0 << 18) | (c1 << 12) | (c2 << 6) | c3;
    if (pos < outLen) out[pos++] = (triple >> 16) & 0xff;
    if (pos < outLen) out[pos++] = (triple >> 8) & 0xff;
    if (pos < outLen) out[pos++] = triple & 0xff;
  }
  return out;
}

export function bytesToBase64Url(bytes: Uint8Array): string {
  return bytesToBase64(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function base64UrlToBytes(input: string): Uint8Array {
  if (typeof input !== "string" || !/^[A-Za-z0-9_-]*$/.test(input)) {
    throw new Error("Invalid base64url encoding");
  }
  const rem = input.length % 4;
  if (rem === 1) throw new Error("Invalid base64url length");
  const padded =
    input.replace(/-/g, "+").replace(/_/g, "/") +
    (rem === 0 ? "" : "=".repeat(4 - rem));
  return base64ToBytes(padded);
}

export function concatBytes(...parts: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const p of parts) total += p.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const p of parts) {
    out.set(p, offset);
    offset += p.length;
  }
  return out;
}
