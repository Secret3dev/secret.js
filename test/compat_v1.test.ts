import {
  EncryptionUtilsImpl,
  MsgDelegate,
  MsgExecuteContract,
  MsgInstantiateContract,
  MsgSend,
  MsgStoreCode,
  MsgUpdateParams,
  SecretNetworkClient,
  Wallet,
  fromBase64,
  toBase64,
  validatePermit,
} from "../src";

describe("SecretJS v1.x Drop-In Backward Compatibility", () => {
  test("preserves top-level exports used by wallets, explorer, and CosmWasm dApps", () => {
    expect(typeof SecretNetworkClient).toBe("function");
    expect(typeof Wallet).toBe("function");
    expect(typeof EncryptionUtilsImpl).toBe("function");
    expect(typeof MsgSend).toBe("function");
    expect(typeof MsgDelegate).toBe("function");
    expect(typeof MsgStoreCode).toBe("function");
    expect(typeof MsgInstantiateContract).toBe("function");
    expect(typeof MsgExecuteContract).toBe("function");
    expect(typeof MsgUpdateParams).toBe("function");
    expect(typeof toBase64).toBe("function");
    expect(typeof fromBase64).toBe("function");
    expect(typeof validatePermit).toBe("function");
  });

  test("Wallet derives deterministic secret1 address and signs/validates permits", async () => {
    const mnemonic =
      "grant rice replace explain federal release fix clever romance raise often wild taxi quarter soccer fiber love must tape steak together observe swap guitar";
    const wallet = new Wallet(mnemonic);
    expect(wallet.address).toMatch(/^secret1[0-9a-z]{38}$/);

    const client = new SecretNetworkClient({
      url: "https://lcd.example.invalid",
      chainId: "secret-4",
      wallet,
      walletAddress: wallet.address,
    });

    const permit = await client.utils.accessControl.permit.sign(
      wallet.address,
      "secret-4",
      "compat-permit",
      ["secret1fl48vsnmsdzcv85q5d2q4z5ajdha8yu3nln0mh"],
      ["balance"],
      false,
    );

    expect(
      validatePermit(
        permit,
        wallet.address,
        "secret1fl48vsnmsdzcv85q5d2q4z5ajdha8yu3nln0mh",
        ["balance"],
      ),
    ).toBe(true);
  });

  test("SecretNetworkClient retains compute, SNIP-20/721/1155, bank, staking, gov, and IBC surfaces", () => {
    const client = new SecretNetworkClient({
      url: "https://lcd.example.invalid",
      chainId: "secret-4",
    });

    expect(typeof client.query.compute.queryContract).toBe("function");
    expect(typeof client.query.snip20.getBalance).toBe("function");
    expect(typeof client.query.snip721.GetTokenInfo).toBe("function");
    expect(typeof client.query.snip1155.getBalance).toBe("function");
    expect(typeof client.query.bank.balance).toBe("function");
    expect(typeof client.query.staking.validators).toBe("function");
    expect(typeof client.query.gov.proposals).toBe("function");

    expect(typeof client.tx.compute.executeContract).toBe("function");
    expect(typeof client.tx.compute.instantiateContract).toBe("function");
    expect(typeof client.tx.compute.storeCode).toBe("function");
    expect(typeof client.tx.snip20.send).toBe("function");
    expect(typeof client.tx.snip20.setViewingKey).toBe("function");
    expect(typeof client.tx.snip721.mint).toBe("function");
    expect(typeof client.tx.snip1155.send).toBe("function");
    expect(typeof client.tx.emergency_button.toggleIbcSwitch).toBe("function");
  });

  test("emergency_button MsgUpdateParams retains exact original type URL", async () => {
    const msg = new MsgUpdateParams({
      authority: "secret1gov",
      params: { switch_status: "off", pauser_address: "secret1pauser" },
    });
    const proto = await msg.toProto();
    expect(proto.type_url).toBe("/secret.emergencybutton.v1beta1.MsgUpdateParams");
  });
});
