import { EncryptionUtilsImpl, SecretNetworkClient } from "../src";

const TRINITY_LCD = process.env.TRINITY_A_LCD_URL;
const MAINNET_LCD = process.env.MAINNET_LCD_URL;
const describeTrinity = TRINITY_LCD ? describe : describe.skip;
const describeMainnet = MAINNET_LCD ? describe : describe.skip;

describeTrinity("Live trinity-a v2.0.0 Compatibility Suite", () => {
  const client = new SecretNetworkClient({
    url: TRINITY_LCD ?? "https://lcd.secret.trinity-a.secret3.dev",
    chainId: process.env.TRINITY_A_CHAIN_ID ?? "trinity-a",
  });

  test("queries standard Cosmos SDK + all v2.0.0 module endpoints cleanly", async () => {
    const info = await client.query.tendermint.getNodeInfo({});
    expect(info.default_node_info?.network).toBe("trinity-a");

    const [
      validators,
      govParams,
      hostParams,
      hosts,
      cpParams,
      headerMmr,
      progParams,
      programs,
      govOs,
      unwrapParams,
      unwrapEscrows,
      allowedAdvisories,
    ] = await Promise.all([
      client.query.staking.validators({}),
      client.query.gov.params({ params_type: "voting" }),
      client.query.host.params(),
      client.query.host.hosts({}),
      client.query.checkpoint.params(),
      client.query.checkpoint.headerMMR(),
      client.query.program.params(),
      client.query.program.programs({}),
      client.query.program.govOS(),
      client.query.legacyunwrap.params(),
      client.query.legacyunwrap.allEscrows(),
      client.query.pccs.allowedAdvisories({}),
    ]);

    expect(Array.isArray(validators.validators)).toBe(true);
    expect(govParams.params).toBeDefined();
    expect(hostParams.seat_burn_amount).toBeDefined();
    expect(hostParams.compute_liveness_window).toBeDefined();
    expect(hosts).toBeDefined();
    expect(cpParams).toBeDefined();
    expect(headerMmr.state?.chain_id).toBe("trinity-a");
    expect(progParams).toBeDefined();
    expect(programs).toBeDefined();
    expect(govOs).toBeDefined();
    expect(unwrapParams.params).toBeDefined();
    expect(unwrapEscrows.escrows === undefined || Array.isArray(unwrapEscrows.escrows)).toBe(true);
    expect(allowedAdvisories).toBeDefined();
  });
});

describeMainnet("Live secret-4 v1.x Mainnet Compatibility Suite", () => {
  const client = new SecretNetworkClient({
    url: MAINNET_LCD ?? "https://lcd.secret.mainnet.secret3.dev",
    chainId: process.env.MAINNET_CHAIN_ID ?? "secret-4",
  });

  test("queries secret-4 v1.x Cosmos, compute, and enigma IO pubkey seamlessly", async () => {
    const info = await client.query.tendermint.getNodeInfo({});
    expect(info.default_node_info?.network).toBe("secret-4");

    const [validators, supply, codes, txKey] = await Promise.all([
      client.query.staking.validators({ pagination: { limit: "3" } }),
      client.query.bank.supplyOf({ denom: "uscrt" }),
      client.query.compute.codes({}),
      client.query.registration.txKey({}),
    ]);

    expect((validators.validators ?? []).length).toBeGreaterThan(0);
    expect(supply.amount?.denom).toBe("uscrt");
    expect(Array.isArray(codes.code_infos)).toBe(true);
    expect(txKey.key).toBeDefined();

    // Verify live encryption envelope works against live secret-4 consensus IO pubkey
    const enc = new EncryptionUtilsImpl(MAINNET_LCD!);
    const ct = await enc.encrypt("0".repeat(64), { token_info: {} });
    expect(ct.length).toBeGreaterThan(64);
  });
});
