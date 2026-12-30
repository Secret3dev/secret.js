import { keccak_256 } from "@noble/hashes/sha3";
import { sha256 } from "@noble/hashes/sha256";
import * as secp256k1 from "@noble/secp256k1";
import { serializeSignDoc } from "@cosmjs/amino";
import { makeSignBytes } from "@cosmjs/proto-signing";
import {
  ChainIdMismatch,
  EncryptionUtilsImpl,
  MetaMaskWallet,
  SecretNetworkClient,
  Wallet,
  fromBase64,
  fromHex,
  fromUtf8,
  toBase64,
  toHex,
  toUtf8,
  validatePermit,
} from "../src";
import { AminoWallet } from "../src/wallet_amino";

const TEST_MNEMONIC_A =
  "grant rice replace explain federal release fix clever romance raise often wild taxi quarter soccer fiber love must tape steak together observe swap guitar";
const TEST_MNEMONIC_B =
  "jelly shadow frog dirt dragon use armed praise universe win jungle close inmate rain oil canvas beauty pioneer chef soccer icon dizzy thunder meadow";

describe("Security & Cryptographic Regression Suite", () => {
  test("@scure/bip32 + @scure/bip39 produces exact deterministic Secret Network BIP-44 keys", () => {
    const walletA = new Wallet(TEST_MNEMONIC_A);
    const walletAIdx1 = new Wallet(TEST_MNEMONIC_A, { hdAccountIndex: 1 });
    const walletB = new Wallet(TEST_MNEMONIC_B);

    // Canonical Secret Network localsecret test account a (m/44'/529'/0'/0/0)
    expect(walletA.address).toBe("secret1ap26qrlp8mcq2pg6r47w43l0y8zkqm8a450s03");
    expect(walletA.privateKey.length).toBe(32);
    expect(walletA.publicKey.length).toBe(33);
    expect(walletAIdx1.address).not.toBe(walletA.address);
    expect(walletB.address).toBe("secret1fc3fzy78ttp0lwuujw7e52rhspxn8uj52zfyne");

    // Random mnemonic generation produces valid 24-word BIP-39 phrase
    const fresh = new Wallet();
    expect(fresh.mnemonic.split(" ").length).toBe(24);
    expect(fresh.address.startsWith("secret1")).toBe(true);

    // Rejects invalid HD indices / coinType
    expect(() => new Wallet(TEST_MNEMONIC_A, { hdAccountIndex: -1 })).toThrow();
    expect(() => new Wallet(TEST_MNEMONIC_A, { hdAccountIndex: 1.5 })).toThrow();
    expect(() => new Wallet(TEST_MNEMONIC_A, { coinType: -1 })).toThrow();
  });

  test("AminoWallet.signAmino and Wallet.signDirect produce strictly verifiable canonical low-S signatures", async () => {
    const wallet = new Wallet(TEST_MNEMONIC_A);
    const aminoWallet = new AminoWallet(TEST_MNEMONIC_A);
    expect(aminoWallet.address).toBe(wallet.address);

    const signDoc = {
      chain_id: "secret-4",
      account_number: "1",
      sequence: "2",
      fee: { amount: [{ denom: "uscrt", amount: "2500" }], gas: "100000" },
      msgs: [{ type: "cosmos-sdk/MsgSend", value: { amount: [], from_address: wallet.address, to_address: wallet.address } }],
      memo: "audit",
    };

    const aminoRes = await aminoWallet.signAmino(wallet.address, signDoc);
    const aminoSig = secp256k1.Signature.fromCompact(fromBase64(aminoRes.signature.signature));
    const aminoHash = sha256(serializeSignDoc(signDoc));
    expect(secp256k1.verify(aminoSig, aminoHash, wallet.publicKey, { strict: true })).toBe(true);
    expect(aminoSig.hasHighS()).toBe(false);

    const directDoc = {
      bodyBytes: new Uint8Array([1, 2, 3, 4]),
      authInfoBytes: new Uint8Array([5, 6, 7, 8]),
      chainId: "secret-4",
      accountNumber: BigInt(1),
    };
    const directRes = await wallet.signDirect(wallet.address, directDoc);
    const directSig = secp256k1.Signature.fromCompact(fromBase64(directRes.signature.signature));
    const directHash = sha256(makeSignBytes(directDoc));
    expect(secp256k1.verify(directSig, directHash, wallet.publicKey, { strict: true })).toBe(true);
    expect(directSig.hasHighS()).toBe(false);
  });

  test("EncryptionUtilsImpl performs AES-SIV round-trip, unique nonces, seed isolation, and rejects invalid/low-order keys", async () => {
    const chainKp = EncryptionUtilsImpl.GenerateNewKeyPair();
    const chainPubB64 = toBase64(chainKp.pubkey);

    const origFetch = global.fetch;
    let mockKeyResponse: unknown = { key: chainPubB64 };
    global.fetch = (async () => ({
      ok: true,
      json: async () => mockKeyResponse,
    })) as unknown as typeof fetch;

    try {
      const seed = EncryptionUtilsImpl.GenerateNewSeed();
      const seedCopy = Uint8Array.from(seed);
      const enc = new EncryptionUtilsImpl("https://lcd.example.invalid", seed);
      // Mutating caller buffer must not affect internal seed
      seed.fill(0);
      const enc2 = new EncryptionUtilsImpl("https://lcd.example.invalid", seedCopy);
      expect(toHex(enc.pubkey)).toBe(toHex(enc2.pubkey));

      const codeHash = "a".repeat(64);
      const msg = { balance: { address: "secret1test" } };
      const ct1 = await enc.encrypt(codeHash, msg);
      const ct2 = await enc.encrypt(codeHash, msg);

      // Unique 32-byte nonces on every encrypt call
      const nonce1 = ct1.slice(0, 32);
      const nonce2 = ct2.slice(0, 32);
      expect(toHex(nonce1)).not.toBe(toHex(nonce2));
      expect(toHex(ct1.slice(32, 64))).toBe(toHex(enc.pubkey));

      const plain1 = await enc.decrypt(ct1.slice(64), nonce1);
      expect(fromUtf8(plain1)).toBe(codeHash + JSON.stringify(msg));

      // Tampered ciphertext fails AES-SIV authentication
      const tampered = Uint8Array.from(ct1.slice(64));
      tampered[tampered.length - 1] ^= 0x01;
      await expect(enc.decrypt(tampered, nonce1)).rejects.toThrow();

      // Rejects empty or truncated (<16-byte AES-SIV tag) ciphertext — never skips MAC
      await expect(enc.decrypt(new Uint8Array(0), nonce1)).rejects.toThrow(/16 bytes/);
      await expect(enc.decrypt(new Uint8Array(15), nonce1)).rejects.toThrow(/16 bytes/);

      // Rejects invalid nonce length
      await expect(enc.decrypt(ct1.slice(64), new Uint8Array(16))).rejects.toThrow(/nonce/);

      // Rejects non-zero low-order X25519 key (bit 255 set) and does NOT cache it
      const lowOrderKey = new Uint8Array(32);
      lowOrderKey[31] = 0x80;
      mockKeyResponse = { key: toBase64(lowOrderKey) };
      const lowOrderEnc = new EncryptionUtilsImpl("https://lcd.example.invalid");
      await expect(lowOrderEnc.encrypt(codeHash, msg)).rejects.toThrow(/low-order/);
      // Recovery after valid key is served proves bad key was not cached
      mockKeyResponse = { key: chainPubB64 };
      const recoveredCt = await lowOrderEnc.encrypt(codeHash, msg);
      expect(recoveredCt.length).toBeGreaterThan(64);

      // Rejects all-zero / low-order consensus IO pubkey
      mockKeyResponse = { key: toBase64(new Uint8Array(32)) };
      const badEnc = new EncryptionUtilsImpl("https://lcd.example.invalid");
      await expect(badEnc.encrypt(codeHash, msg)).rejects.toThrow(/32-byte|non-zero/);

      // Rejects empty/malformed consensus IO pubkey
      mockKeyResponse = { key: "" };
      const badEnc2 = new EncryptionUtilsImpl("https://lcd.example.invalid");
      await expect(badEnc2.encrypt(codeHash, msg)).rejects.toThrow(/Invalid consensus IO/);
    } finally {
      global.fetch = origFetch;
    }
  });

  test("Permit verification enforces pubkey type, chain_id binding, strict compact sig, and safe verifyNoExcept", async () => {
    const wallet = new Wallet(TEST_MNEMONIC_A);
    const client = new SecretNetworkClient({
      url: "https://lcd.example.invalid",
      chainId: "secret-4",
      wallet,
      walletAddress: wallet.address,
    });

    const contract = "secret1k0jntykt7e4g3y88ltc60czgjuqdy4c9e8fzek";
    const permit = await client.utils.accessControl.permit.sign(
      wallet.address,
      "secret-4",
      "audit-permit",
      [contract],
      ["balance"],
      false,
    );

    expect(
      client.utils.accessControl.permit.verify(
        permit,
        wallet.address,
        contract,
        ["balance"],
        "secret-4",
      ),
    ).toBe(true);

    // Chain ID domain mismatch rejected
    expect(() =>
      validatePermit(permit, wallet.address, contract, ["balance"], true, "trinity-a"),
    ).toThrow(ChainIdMismatch);
    expect(
      client.utils.accessControl.permit.verifyNoExcept(
        permit,
        wallet.address,
        contract,
        ["balance"],
        "trinity-a",
      ),
    ).toBe(false);

    // Wrong pub_key.type rejected
    const badTypePermit = {
      ...permit,
      signature: {
        ...permit.signature,
        pub_key: { ...permit.signature.pub_key, type: "tendermint/PubKeyEd25519" },
      },
    };
    expect(
      client.utils.accessControl.permit.verifyNoExcept(
        badTypePermit,
        wallet.address,
        contract,
        ["balance"],
      ),
    ).toBe(false);

    // verifyNoExcept MUST NOT throw on invalid bech32 address or invalid pubkey
    expect(
      client.utils.accessControl.permit.verifyNoExcept(
        permit,
        "not-a-bech32-address",
        contract,
        ["balance"],
      ),
    ).toBe(false);
    expect(
      client.utils.accessControl.permit.verifyNoExcept(
        {
          ...permit,
          signature: {
            ...permit.signature,
            pub_key: { type: "tendermint/PubKeySecp256k1", value: "AAAA" },
          },
        },
        wallet.address,
        contract,
        ["balance"],
      ),
    ).toBe(false);
  });

  test("MetaMaskWallet validates signatures, recovers matching ethAddress, and survives SSR without localStorage", async () => {
    const privKey = fromHex("11".repeat(32));
    const pubUncompressed = secp256k1.getPublicKey(privKey, false);
    const ethAddr = "0x" + toHex(keccak_256(pubUncompressed.slice(1)).slice(-20));

    const mockProvider = {
      request: async ({ method, params }: { method: string; params: string[] }) => {
        if (method === "personal_sign") {
          const msgBytes = fromHex(params[0].slice(2));
          const prefix = toUtf8(`\x19Ethereum Signed Message:\n${msgBytes.length}`);
          const digest = keccak_256(new Uint8Array([...prefix, ...msgBytes]));
          const [sig, recId] = await secp256k1.sign(digest, privKey, {
            recovered: true,
            der: false,
            canonical: true,
          });
          return `0x${toHex(sig)}${(recId + 27).toString(16).padStart(2, "0")}`;
        }
        if (method === "eth_sign") {
          const digest = fromHex(params[1].slice(2));
          const [sig, recId] = await secp256k1.sign(digest, privKey, {
            recovered: true,
            der: false,
            canonical: true,
          });
          return `0x${toHex(sig)}${(recId + 27).toString(16).padStart(2, "0")}`;
        }
        throw new Error(`Unexpected method ${method}`);
      },
    };

    const mmWallet = await MetaMaskWallet.create(mockProvider, ethAddr);
    expect(mmWallet.address.startsWith("secret1")).toBe(true);

    const signDoc = {
      chain_id: "secret-4",
      account_number: "0",
      sequence: "0",
      fee: { amount: [{ denom: "uscrt", amount: "0" }], gas: "1" },
      msgs: [{ type: "query_permit", value: { permit_name: "p", allowed_tokens: ["c"], permissions: ["balance"] } }],
      memo: "",
    };
    const permitSig = await mmWallet.signPermit(mmWallet.address, signDoc);
    expect(fromBase64(permitSig.signature.signature).length).toBe(64);

    // Rejects mismatched Ethereum address (spoofed recovery)
    const wrongAddr = "0x" + "22".repeat(20);
    await expect(MetaMaskWallet.create(mockProvider, wrongAddr)).rejects.toThrow(
      /does not match/,
    );

    // Rejects malformed signature length
    const badProvider = {
      request: async () => "0xdeadbeef",
    };
    await expect(MetaMaskWallet.create(badProvider, ethAddr)).rejects.toThrow(
      /Invalid Ethereum signature/,
    );
  });
});
