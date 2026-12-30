import { fromBase64, fromHex, toUtf8 } from "@cosmjs/encoding";
import { hkdf } from "@noble/hashes/hkdf";
import { sha256 } from "@noble/hashes/sha256";
import { generateKeyPair, sharedKey as x25519 } from "curve25519-js";
import * as miscreant from "miscreant";
import { Query } from "./grpc_gateway/secret/registration/v1beta1/query.pb";

const cryptoProvider = new miscreant.PolyfillCryptoProvider();

/** Fail-closed CSPRNG using WebCrypto getRandomValues (or Node crypto.randomFillSync). */
function getSecureRandomBytes(length: number): Uint8Array {
  if (!Number.isInteger(length) || length <= 0) {
    throw new Error("Random byte length must be a positive integer");
  }
  const buf = new Uint8Array(length);
  const webCrypto = (
    globalThis as { crypto?: { getRandomValues?: (arr: Uint8Array) => Uint8Array } }
  ).crypto;
  if (webCrypto && typeof webCrypto.getRandomValues === "function") {
    webCrypto.getRandomValues(buf);
    return buf;
  }
  // Node.js fallback for older runtimes where globalThis.crypto is not exposed
  if (typeof require === "function") {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const nodeCrypto = require("crypto") as {
      randomFillSync?: (arr: Uint8Array) => Uint8Array;
    };
    if (nodeCrypto && typeof nodeCrypto.randomFillSync === "function") {
      nodeCrypto.randomFillSync(buf);
      return buf;
    }
  }
  throw new Error(
    "No cryptographically secure random number generator available in this runtime",
  );
}

/** Constant-time check that all bytes in a buffer are zero. */
function isAllZero(bytes: Uint8Array): boolean {
  let acc = 0;
  for (let i = 0; i < bytes.length; i++) {
    acc |= bytes[i];
  }
  return acc === 0;
}

export interface EncryptionUtils {
  getPubkey: () => Promise<Uint8Array>;
  decrypt: (ciphertext: Uint8Array, nonce: Uint8Array) => Promise<Uint8Array>;
  encrypt: (contractCodeHash: string, msg: object) => Promise<Uint8Array>;
  getTxEncryptionKey: (nonce: Uint8Array) => Promise<Uint8Array>;
}

const hkdfSalt: Uint8Array = fromHex(
  "000000000000000000024bead8df69990852c202db0e0097c1a12ea637d7e96d",
);

export class EncryptionUtilsImpl implements EncryptionUtils {
  private readonly seed: Uint8Array;
  private readonly privkey: Uint8Array;
  public readonly pubkey: Uint8Array;
  private consensusIoPubKey: Uint8Array = new Uint8Array(); // cache

  public constructor(private url: string, seed?: Uint8Array) {
    if (!seed) {
      this.seed = EncryptionUtilsImpl.GenerateNewSeed();
    } else {
      if (!(seed instanceof Uint8Array) || seed.length !== 32) {
        throw new Error("encryptionSeed must be a Uint8Array of length 32");
      }
      this.seed = Uint8Array.from(seed);
    }

    const { privkey, pubkey } = EncryptionUtilsImpl.GenerateNewKeyPairFromSeed(
      this.seed,
    );
    this.privkey = privkey;
    this.pubkey = pubkey;
  }

  public static GenerateNewKeyPair(): {
    privkey: Uint8Array;
    pubkey: Uint8Array;
  } {
    return EncryptionUtilsImpl.GenerateNewKeyPairFromSeed(
      EncryptionUtilsImpl.GenerateNewSeed(),
    );
  }

  public static GenerateNewSeed(): Uint8Array {
    return getSecureRandomBytes(32);
  }

  public static GenerateNewKeyPairFromSeed(seed: Uint8Array): {
    privkey: Uint8Array;
    pubkey: Uint8Array;
  } {
    if (!(seed instanceof Uint8Array) || seed.length !== 32) {
      throw new Error("seed must be a Uint8Array of length 32");
    }
    const { private: privkey, public: pubkey } = generateKeyPair(seed);
    return { privkey, pubkey };
  }

  private async getConsensusIoPubKey(): Promise<Uint8Array> {
    if (this.consensusIoPubKey.length === 32) {
      return this.consensusIoPubKey;
    }

    const { key } = await Query.TxKey({}, { pathPrefix: this.url });
    const rawKey: unknown = key;
    let decoded: Uint8Array;
    if (typeof rawKey === "string" && rawKey.length > 0) {
      decoded = fromBase64(rawKey);
    } else if (rawKey instanceof Uint8Array && rawKey.length > 0) {
      decoded = rawKey;
    } else {
      throw new Error("Invalid consensus IO public key received from chain");
    }
    if (decoded.length !== 32 || isAllZero(decoded)) {
      throw new Error(
        "Consensus IO public key must be a non-zero 32-byte X25519 key",
      );
    }
    const probeIkm = x25519(this.privkey, decoded);
    if (probeIkm.length !== 32 || isAllZero(probeIkm)) {
      throw new Error("Invalid X25519 shared secret (low-order public key)");
    }
    this.consensusIoPubKey = Uint8Array.from(decoded);

    return this.consensusIoPubKey;
  }

  public async getTxEncryptionKey(nonce: Uint8Array): Promise<Uint8Array> {
    if (!(nonce instanceof Uint8Array) || nonce.length !== 32) {
      throw new Error("nonce must be a Uint8Array of length 32");
    }
    const consensusIoPubKey = await this.getConsensusIoPubKey();

    const txEncryptionIkm = x25519(this.privkey, consensusIoPubKey);
    if (txEncryptionIkm.length !== 32 || isAllZero(txEncryptionIkm)) {
      throw new Error("Invalid X25519 shared secret (low-order public key)");
    }
    const txEncryptionKey = hkdf(
      sha256,
      Uint8Array.from([...txEncryptionIkm, ...nonce]),
      hkdfSalt,
      "",
      32,
    );
    return txEncryptionKey;
  }

  public async encrypt(
    contractCodeHash: string,
    msg: object,
  ): Promise<Uint8Array> {
    const nonce = getSecureRandomBytes(32);

    const txEncryptionKey = await this.getTxEncryptionKey(nonce);

    const siv = await miscreant.SIV.importKey(
      txEncryptionKey,
      "AES-SIV",
      cryptoProvider,
    );

    const plaintext = toUtf8(contractCodeHash + JSON.stringify(msg));

    const ciphertext = await siv.seal(plaintext, [new Uint8Array()]);

    // ciphertext = nonce(32) || wallet_pubkey(32) || ciphertext
    return Uint8Array.from([...nonce, ...this.pubkey, ...ciphertext]);
  }

  public async decrypt(
    ciphertext: Uint8Array,
    nonce: Uint8Array,
  ): Promise<Uint8Array> {
    if (!(ciphertext instanceof Uint8Array) || ciphertext.length < 16) {
      throw new Error(
        "ciphertext must be a Uint8Array of at least 16 bytes (AES-SIV tag)",
      );
    }

    const txEncryptionKey = await this.getTxEncryptionKey(nonce);

    const siv = await miscreant.SIV.importKey(
      txEncryptionKey,
      "AES-SIV",
      cryptoProvider,
    );

    const plaintext = await siv.open(ciphertext, [new Uint8Array()]);
    return plaintext;
  }

  getPubkey(): Promise<Uint8Array> {
    return Promise.resolve(this.pubkey);
  }
}
