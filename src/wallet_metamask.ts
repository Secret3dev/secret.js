import { keccak_256 } from "@noble/hashes/sha3";
import * as secp256k1 from "@noble/secp256k1";
import { sha256 } from "@noble/hashes/sha256";
import { fromHex, toHex, toUtf8 } from "@cosmjs/encoding";
import {
  AccountData,
  AminoSignResponse,
  encodeSecp256k1Signature,
  serializeSignDoc,
  StdSignDoc,
} from "@cosmjs/amino";
import { pubkeyToAddress } from "./utils";

import { SECRET_BECH32_PREFIX } from "./wallet_amino";

const ETH_SIG_HEX_RE = /^0x[0-9a-fA-F]{130}$/;
const ETH_ADDRESS_HEX_RE = /^0x[0-9a-fA-F]{40}$/;

function parseEthSignature(sigResult: string): {
  sig: Uint8Array;
  recoveryId: number;
} {
  if (typeof sigResult !== "string" || !ETH_SIG_HEX_RE.test(sigResult)) {
    throw new Error("Invalid Ethereum signature format (expected 65-byte 0x hex)");
  }
  const sig = fromHex(sigResult.slice(2, 130));
  let recoveryId = parseInt(sigResult.slice(130, 132), 16);
  if (recoveryId >= 27) {
    recoveryId -= 27;
  }
  if (recoveryId !== 0 && recoveryId !== 1) {
    throw new Error(`Invalid Ethereum signature recovery id: ${recoveryId}`);
  }
  return { sig, recoveryId };
}

function getSafeLocalStorage(): Storage | undefined {
  try {
    if (
      typeof localStorage !== "undefined" &&
      typeof localStorage.getItem === "function" &&
      typeof localStorage.setItem === "function" &&
      typeof localStorage.removeItem === "function"
    ) {
      return localStorage;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * MetaMaskWallet is a wallet capable of signing on transactions using MetaMask.
 */
export class MetaMaskWallet {
  /** The account's secret address, derived from `publicKey` */
  public readonly address: string;

  private constructor(
    public ethProvider: any,
    public ethAddress: string,
    public publicKey: Uint8Array,
  ) {
    this.address = pubkeyToAddress(this.publicKey, SECRET_BECH32_PREFIX);
  }

  static async create(
    ethProvider: any,
    ethAddress: string,
  ): Promise<MetaMaskWallet> {
    if (typeof ethAddress !== "string" || !ETH_ADDRESS_HEX_RE.test(ethAddress)) {
      throw new Error("Invalid Ethereum address format");
    }

    const storage = getSafeLocalStorage();
    const localStorageKey = `secretjs_${ethAddress}_pubkey`;
    let publicKeyHex: string | null | undefined;
    try {
      publicKeyHex = storage?.getItem(localStorageKey);
    } catch {
      publicKeyHex = undefined;
    }
    const ethAddressBytes = ethAddress.slice(2).toLowerCase();

    if (publicKeyHex && /^(02|03)[0-9a-fA-F]{64}$/.test(publicKeyHex)) {
      // verify that ethAddress can be derived from publicKeyHex
      // this prevents reading wrong/corrupted data from localStorage
      try {
        const derivedEthAddressBytes = toHex(
          keccak_256(decompressSecp256k1PublicKey(publicKeyHex).slice(1)).slice(
            -20,
          ),
        ).toLowerCase();

        if (derivedEthAddressBytes === ethAddressBytes) {
          return new MetaMaskWallet(
            ethProvider,
            ethAddress,
            fromHex(publicKeyHex),
          );
        }
      } catch {
        // Corrupted cached key; clear and recover fresh below
      }

      try {
        storage?.removeItem(localStorageKey);
      } catch {
        // ignore restricted storage errors
      }
    }

    // On ETHland pubkeys are recovered from signatures, so we're going to:
    // 1. sign something
    // 2. recover the pubkey from the signature
    // 3. derive a secret address from the pubkey

    const rawMsg = toUtf8("Get secret address");
    const msgToSign = `0x${toHex(rawMsg)}`;

    const sigResult: string = (await ethProvider.request({
      method: "personal_sign",
      params: [msgToSign, ethAddress],
    }))!.toString();

    const { sig, recoveryId } = parseEthSignature(sigResult);

    const eip191MessagePrefix = toUtf8("\x19Ethereum Signed Message:\n");
    const rawMsgLength = toUtf8(String(rawMsg.length));

    const publicKey = secp256k1.recoverPublicKey(
      keccak_256(
        new Uint8Array([...eip191MessagePrefix, ...rawMsgLength, ...rawMsg]),
      ),
      sig,
      recoveryId,
      true,
    );

    const recoveredEthAddress = toHex(
      keccak_256(decompressSecp256k1PublicKey(toHex(publicKey)).slice(1)).slice(
        -20,
      ),
    ).toLowerCase();
    if (recoveredEthAddress !== ethAddressBytes) {
      throw new Error(
        "Recovered public key does not match provided Ethereum address",
      );
    }

    try {
      storage?.setItem(localStorageKey, toHex(publicKey));
    } catch {
      // ignore restricted storage / quota errors
    }

    return new MetaMaskWallet(ethProvider, ethAddress, publicKey);
  }

  public async getAccounts(): Promise<readonly AccountData[]> {
    return [
      {
        address: this.address,
        algo: "secp256k1",
        pubkey: this.publicKey,
      },
    ];
  }

  public async getSignMode(): Promise<
    import("./protobuf/cosmos/tx/signing/v1beta1/signing").SignMode
  > {
    return (await import("./protobuf/cosmos/tx/signing/v1beta1/signing"))
      .SignMode.SIGN_MODE_EIP_191;
  }

  public async signAmino(
    address: string,
    signDoc: StdSignDoc,
  ): Promise<AminoSignResponse> {
    if (address !== pubkeyToAddress(this.publicKey, SECRET_BECH32_PREFIX)) {
      throw new Error(`Address ${address} not found in wallet`);
    }

    const msgToSign = `0x${toHex(prettySerializeStdSignDoc(signDoc))}`;
    const sigResult: string = await this.ethProvider.request({
      method: "personal_sign",
      params: [msgToSign, this.ethAddress],
    });

    const { sig } = parseEthSignature(sigResult);
    const canonicalSig = secp256k1.Signature.fromCompact(sig)
      .normalizeS()
      .toCompactRawBytes();

    return {
      signed: signDoc,
      signature: encodeSecp256k1Signature(this.publicKey, canonicalSig),
    };
  }

  public async signPermit(
    address: string,
    signDoc: StdSignDoc,
  ): Promise<AminoSignResponse> {
    if (address !== pubkeyToAddress(this.publicKey, SECRET_BECH32_PREFIX)) {
      throw new Error(`Address ${address} not found in wallet`);
    }

    const messageHash = sha256(serializeSignDoc(signDoc));
    const sigResult: string = await this.ethProvider.request({
      method: "eth_sign",
      params: [this.ethAddress, "0x" + toHex(messageHash)],
    });

    const { sig } = parseEthSignature(sigResult);
    const canonicalSig = secp256k1.Signature.fromCompact(sig)
      .normalizeS()
      .toCompactRawBytes();

    return {
      signed: signDoc,
      signature: encodeSecp256k1Signature(this.publicKey, canonicalSig),
    };
  }
}

function decompressSecp256k1PublicKey(publicKeyHex: string): Uint8Array {
  const point = secp256k1.Point.fromHex(publicKeyHex);
  return point.toRawBytes(false);
}

function sortObject(obj: any): any {
  if (typeof obj !== "object" || obj === null) {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map(sortObject);
  }
  const sortedKeys = Object.keys(obj).sort();
  const result: Record<string, any> = {};
  // NOTE: Use forEach instead of reduce for performance with large objects eg Wasm code
  sortedKeys.forEach((key) => {
    result[key] = sortObject(obj[key]);
  });
  return result;
}

/** Returns a JSON string with objects sorted by key, used for pretty Amino EIP191 signing */
function prettyJsonSortedStringify(obj: any): string {
  return JSON.stringify(sortObject(obj), null, 4);
}

function prettySerializeStdSignDoc(signDoc: StdSignDoc): Uint8Array {
  return toUtf8(prettyJsonSortedStringify(signDoc));
}
