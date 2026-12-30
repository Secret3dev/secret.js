import { AminoEip191Signer, AminoSigner } from "../../../wallet_amino";
import { OfflineDirectSigner as DirectSigner } from "@cosmjs/proto-signing";
import {
  newPermit,
  Permission,
  Permit,
  PermitError,
  validatePermit,
} from "./index";

export class DirectSignerUnsupported extends PermitError {
  constructor() {
    super("Only amino signer is supported for permits");
  }
}

export class PermitSigner {
  signer: AminoSigner | DirectSigner | AminoEip191Signer;

  constructor(signer: AminoSigner | DirectSigner | AminoEip191Signer) {
    this.signer = signer;
  }

  private isAminoSigner = (
    signer: AminoSigner | DirectSigner | AminoEip191Signer,
  ): boolean => {
    return "signAmino" in signer;
  };

  _checkSigner() {
    if (!this.isAminoSigner(this.signer)) {
      throw new DirectSignerUnsupported();
    }
  }

  /**
   * Signs a new permit based on the input parameters.
   */
  sign(
    owner: string,
    chainId: string,
    permitName: string,
    allowedContracts: string[],
    permissions: Permission[],
    keplr: boolean = true,
  ): Promise<Permit> {
    this._checkSigner();

    return newPermit(
      //@ts-ignore
      this.signer,
      owner,
      chainId,
      permitName,
      allowedContracts,
      permissions,
      keplr,
    );
  }

  /**
   * Verify a permit according to a contract address, submitting address,
   * required permissions, and optional expected chain_id.
   * On failure an appropriate PermitError is thrown.
   */
  verify(
    permit: Permit,
    forAddress: string,
    forContract: string,
    permissions: Permission[],
    expectedChainId?: string,
  ): boolean {
    return validatePermit(
      permit,
      forAddress,
      forContract,
      permissions,
      true,
      expectedChainId,
    );
  }

  /**
   * Variant of the verify method that returns a boolean value instead of throwing exceptions.
   */
  verifyNoExcept(
    permit: Permit,
    forAddress: string,
    forContract: string,
    permissions: Permission[],
    expectedChainId?: string,
  ): boolean {
    return validatePermit(
      permit,
      forAddress,
      forContract,
      permissions,
      false,
      expectedChainId,
    );
  }
}
