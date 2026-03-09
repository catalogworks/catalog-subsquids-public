import * as p from '@subsquid/evm-codec'
import { event, fun, viewFun, indexed, ContractBase } from '@subsquid/evm-abi'
import type { EventParams as EParams, FunctionArguments, FunctionReturn } from '@subsquid/evm-abi'

export const events = {
    AlbumMintConfigurationUpdated: event("0xa61794834293d92db96062367a14367de4f65d687225db11abfd84257496ef03", "AlbumMintConfigurationUpdated(address,uint256,(uint96,address,uint256[]))", {"releaseContract": indexed(p.address), "albumId": indexed(p.uint256), "configuration": p.struct({"albumPrice": p.uint96, "fundsRecipient": p.address, "tokenIds": p.array(p.uint256)})}),
    MintConfigurationUpdated: event("0xb0b068bac68830c1090e101fcb33a559321bd05d8e1bf20f7f2d9d72c7608461", "MintConfigurationUpdated(address,uint256,(uint96,address))", {"releaseContract": indexed(p.address), "tokenId": indexed(p.uint256), "configuration": p.struct({"pricePerToken": p.uint96, "fundsRecipient": p.address})}),
    OwnershipTransferStarted: event("0x38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e22700", "OwnershipTransferStarted(address,address)", {"previousOwner": indexed(p.address), "newOwner": indexed(p.address)}),
    OwnershipTransferred: event("0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0", "OwnershipTransferred(address,address)", {"previousOwner": indexed(p.address), "newOwner": indexed(p.address)}),
    ProtocolFeePercentageUpdated: event("0xe619604d44f6f448966368468c4ac1684b9e86e60264aef309b431d2628069e9", "ProtocolFeePercentageUpdated(uint96)", {"protocolFeePercentage": indexed(p.uint96)}),
    ReferralRewardBPSUpdated: event("0x24753a8430da366cc7dd1287a68cfc2ab833c8ccd9e365ea3c1cbabcf13692e1", "ReferralRewardBPSUpdated(uint96)", {"referralRewardBPS": indexed(p.uint96)}),
    ReferralRewardToggled: event("0x0bab9e0732c0f9c6b21043d3b91892c77a7b8e7b1b479544810e093ce3a8c423", "ReferralRewardToggled(address,bool)", {"releaseContract": indexed(p.address), "enabled": p.bool}),
}

export const functions = {
    PROTOCOL_FEE_PERCENTAGE: viewFun("0xe4d7d6dc", "PROTOCOL_FEE_PERCENTAGE()", {}, p.uint16),
    REFERRAL_REWARD_BPS: viewFun("0xef1b2a97", "REFERRAL_REWARD_BPS()", {}, p.uint96),
    acceptOwnership: fun("0x79ba5097", "acceptOwnership()", {}, ),
    approveContract: fun("0x07f7aafb", "approveContract(address)", {"contractAddress": p.address}, ),
    approvedContracts: viewFun("0x26749ad7", "approvedContracts(address)", {"_0": p.address}, p.bool),
    enableReferralRewards: fun("0xdab4d66d", "enableReferralRewards(bool)", {"enabled": p.bool}, ),
    factoryContract: viewFun("0xde11c94a", "factoryContract()", {}, p.address),
    getAlbumMintConfiguration: viewFun("0x0af85a71", "getAlbumMintConfiguration(address,uint256)", {"_contract": p.address, "_albumId": p.uint256}, p.struct({"albumPrice": p.uint96, "fundsRecipient": p.address, "tokenIds": p.array(p.uint256)})),
    getAlbumMintPrice: viewFun("0xb4521c88", "getAlbumMintPrice(address,uint256)", {"_contract": p.address, "_albumId": p.uint256}, p.uint256),
    getMintCurrency: viewFun("0xdc228cbd", "getMintCurrency(address,uint256)", {"_0": p.address, "_1": p.uint256}, p.address),
    getTokenMintConfiguration: viewFun("0x893fb164", "getTokenMintConfiguration(address,uint256)", {"_contract": p.address, "_tokenId": p.uint256}, p.struct({"pricePerToken": p.uint96, "fundsRecipient": p.address})),
    getTokenMintPrice: viewFun("0x3521320e", "getTokenMintPrice(address,uint256)", {"_contract": p.address, "_tokenId": p.uint256}, p.uint256),
    handleAlbumPurchase: fun("0x8f27a398", "handleAlbumPurchase(address,address,address,address,uint256,uint256)", {"buyer": p.address, "recipient": p.address, "ref0": p.address, "ref1": p.address, "albumId": p.uint256, "value": p.uint256}, ),
    handlePurchase: fun("0xf8c8ae00", "handlePurchase(address,address,address,address,uint256,uint256,uint256)", {"buyer": p.address, "recipient": p.address, "ref0": p.address, "ref1": p.address, "tokenId": p.uint256, "amount": p.uint256, "value": p.uint256}, ),
    'isReferralRewardEnabled(address)': viewFun("0x7017bbc3", "isReferralRewardEnabled(address)", {"_contract": p.address}, p.bool),
    'isReferralRewardEnabled()': viewFun("0xd05195a2", "isReferralRewardEnabled()", {}, p.bool),
    owner: viewFun("0x8da5cb5b", "owner()", {}, p.address),
    pendingOwner: viewFun("0xe30c3978", "pendingOwner()", {}, p.address),
    referralRewardEnabled: viewFun("0x06aad683", "referralRewardEnabled(address)", {"_0": p.address}, p.bool),
    removeAlbumMintConfiguration: fun("0x69db4864", "removeAlbumMintConfiguration(uint256)", {"albumId": p.uint256}, ),
    removeTokenMintConfiguration: fun("0x3942ce62", "removeTokenMintConfiguration(uint256)", {"tokenId": p.uint256}, ),
    renounceOwnership: fun("0x715018a6", "renounceOwnership()", {}, ),
    revokeContract: fun("0xcc2e3ee1", "revokeContract(address)", {"contractAddress": p.address}, ),
    setAlbumFundsRecipient: fun("0x4d578f83", "setAlbumFundsRecipient(uint256,address)", {"albumId": p.uint256, "fundsRecipient": p.address}, ),
    setAlbumMintConfiguration: fun("0xa19478bc", "setAlbumMintConfiguration((uint96,address,uint256[]))", {"configuration": p.struct({"albumPrice": p.uint96, "fundsRecipient": p.address, "tokenIds": p.array(p.uint256)})}, p.uint256),
    setFactoryContract: fun("0xd4241341", "setFactoryContract(address)", {"_factoryContract": p.address}, ),
    setProtocolFeePercentage: fun("0x14496609", "setProtocolFeePercentage(uint16)", {"_protocolFeePercentage": p.uint16}, ),
    setReferralRewardBPS: fun("0x9981971f", "setReferralRewardBPS(uint96)", {"referralRewardBPS": p.uint96}, ),
    setTokenFundsRecipient: fun("0x5b600ebf", "setTokenFundsRecipient(uint256,address)", {"tokenId": p.uint256, "fundsRecipient": p.address}, ),
    setTokenMintConfiguration: fun("0x5b2705de", "setTokenMintConfiguration(uint256,(uint96,address))", {"tokenId": p.uint256, "configuration": p.struct({"pricePerToken": p.uint96, "fundsRecipient": p.address})}, ),
    transferOwnership: fun("0xf2fde38b", "transferOwnership(address)", {"newOwner": p.address}, ),
}

export class Contract extends ContractBase {

    PROTOCOL_FEE_PERCENTAGE() {
        return this.eth_call(functions.PROTOCOL_FEE_PERCENTAGE, {})
    }

    REFERRAL_REWARD_BPS() {
        return this.eth_call(functions.REFERRAL_REWARD_BPS, {})
    }

    approvedContracts(_0: ApprovedContractsParams["_0"]) {
        return this.eth_call(functions.approvedContracts, {_0})
    }

    factoryContract() {
        return this.eth_call(functions.factoryContract, {})
    }

    getAlbumMintConfiguration(_contract: GetAlbumMintConfigurationParams["_contract"], _albumId: GetAlbumMintConfigurationParams["_albumId"]) {
        return this.eth_call(functions.getAlbumMintConfiguration, {_contract, _albumId})
    }

    getAlbumMintPrice(_contract: GetAlbumMintPriceParams["_contract"], _albumId: GetAlbumMintPriceParams["_albumId"]) {
        return this.eth_call(functions.getAlbumMintPrice, {_contract, _albumId})
    }

    getMintCurrency(_0: GetMintCurrencyParams["_0"], _1: GetMintCurrencyParams["_1"]) {
        return this.eth_call(functions.getMintCurrency, {_0, _1})
    }

    getTokenMintConfiguration(_contract: GetTokenMintConfigurationParams["_contract"], _tokenId: GetTokenMintConfigurationParams["_tokenId"]) {
        return this.eth_call(functions.getTokenMintConfiguration, {_contract, _tokenId})
    }

    getTokenMintPrice(_contract: GetTokenMintPriceParams["_contract"], _tokenId: GetTokenMintPriceParams["_tokenId"]) {
        return this.eth_call(functions.getTokenMintPrice, {_contract, _tokenId})
    }

    'isReferralRewardEnabled(address)'(_contract: IsReferralRewardEnabledParams_0["_contract"]) {
        return this.eth_call(functions['isReferralRewardEnabled(address)'], {_contract})
    }

    'isReferralRewardEnabled()'() {
        return this.eth_call(functions['isReferralRewardEnabled()'], {})
    }

    owner() {
        return this.eth_call(functions.owner, {})
    }

    pendingOwner() {
        return this.eth_call(functions.pendingOwner, {})
    }

    referralRewardEnabled(_0: ReferralRewardEnabledParams["_0"]) {
        return this.eth_call(functions.referralRewardEnabled, {_0})
    }
}

/// Event types
export type AlbumMintConfigurationUpdatedEventArgs = EParams<typeof events.AlbumMintConfigurationUpdated>
export type MintConfigurationUpdatedEventArgs = EParams<typeof events.MintConfigurationUpdated>
export type OwnershipTransferStartedEventArgs = EParams<typeof events.OwnershipTransferStarted>
export type OwnershipTransferredEventArgs = EParams<typeof events.OwnershipTransferred>
export type ProtocolFeePercentageUpdatedEventArgs = EParams<typeof events.ProtocolFeePercentageUpdated>
export type ReferralRewardBPSUpdatedEventArgs = EParams<typeof events.ReferralRewardBPSUpdated>
export type ReferralRewardToggledEventArgs = EParams<typeof events.ReferralRewardToggled>

/// Function types
export type PROTOCOL_FEE_PERCENTAGEParams = FunctionArguments<typeof functions.PROTOCOL_FEE_PERCENTAGE>
export type PROTOCOL_FEE_PERCENTAGEReturn = FunctionReturn<typeof functions.PROTOCOL_FEE_PERCENTAGE>

export type REFERRAL_REWARD_BPSParams = FunctionArguments<typeof functions.REFERRAL_REWARD_BPS>
export type REFERRAL_REWARD_BPSReturn = FunctionReturn<typeof functions.REFERRAL_REWARD_BPS>

export type AcceptOwnershipParams = FunctionArguments<typeof functions.acceptOwnership>
export type AcceptOwnershipReturn = FunctionReturn<typeof functions.acceptOwnership>

export type ApproveContractParams = FunctionArguments<typeof functions.approveContract>
export type ApproveContractReturn = FunctionReturn<typeof functions.approveContract>

export type ApprovedContractsParams = FunctionArguments<typeof functions.approvedContracts>
export type ApprovedContractsReturn = FunctionReturn<typeof functions.approvedContracts>

export type EnableReferralRewardsParams = FunctionArguments<typeof functions.enableReferralRewards>
export type EnableReferralRewardsReturn = FunctionReturn<typeof functions.enableReferralRewards>

export type FactoryContractParams = FunctionArguments<typeof functions.factoryContract>
export type FactoryContractReturn = FunctionReturn<typeof functions.factoryContract>

export type GetAlbumMintConfigurationParams = FunctionArguments<typeof functions.getAlbumMintConfiguration>
export type GetAlbumMintConfigurationReturn = FunctionReturn<typeof functions.getAlbumMintConfiguration>

export type GetAlbumMintPriceParams = FunctionArguments<typeof functions.getAlbumMintPrice>
export type GetAlbumMintPriceReturn = FunctionReturn<typeof functions.getAlbumMintPrice>

export type GetMintCurrencyParams = FunctionArguments<typeof functions.getMintCurrency>
export type GetMintCurrencyReturn = FunctionReturn<typeof functions.getMintCurrency>

export type GetTokenMintConfigurationParams = FunctionArguments<typeof functions.getTokenMintConfiguration>
export type GetTokenMintConfigurationReturn = FunctionReturn<typeof functions.getTokenMintConfiguration>

export type GetTokenMintPriceParams = FunctionArguments<typeof functions.getTokenMintPrice>
export type GetTokenMintPriceReturn = FunctionReturn<typeof functions.getTokenMintPrice>

export type HandleAlbumPurchaseParams = FunctionArguments<typeof functions.handleAlbumPurchase>
export type HandleAlbumPurchaseReturn = FunctionReturn<typeof functions.handleAlbumPurchase>

export type HandlePurchaseParams = FunctionArguments<typeof functions.handlePurchase>
export type HandlePurchaseReturn = FunctionReturn<typeof functions.handlePurchase>

export type IsReferralRewardEnabledParams_0 = FunctionArguments<typeof functions['isReferralRewardEnabled(address)']>
export type IsReferralRewardEnabledReturn_0 = FunctionReturn<typeof functions['isReferralRewardEnabled(address)']>

export type IsReferralRewardEnabledParams_1 = FunctionArguments<typeof functions['isReferralRewardEnabled()']>
export type IsReferralRewardEnabledReturn_1 = FunctionReturn<typeof functions['isReferralRewardEnabled()']>

export type OwnerParams = FunctionArguments<typeof functions.owner>
export type OwnerReturn = FunctionReturn<typeof functions.owner>

export type PendingOwnerParams = FunctionArguments<typeof functions.pendingOwner>
export type PendingOwnerReturn = FunctionReturn<typeof functions.pendingOwner>

export type ReferralRewardEnabledParams = FunctionArguments<typeof functions.referralRewardEnabled>
export type ReferralRewardEnabledReturn = FunctionReturn<typeof functions.referralRewardEnabled>

export type RemoveAlbumMintConfigurationParams = FunctionArguments<typeof functions.removeAlbumMintConfiguration>
export type RemoveAlbumMintConfigurationReturn = FunctionReturn<typeof functions.removeAlbumMintConfiguration>

export type RemoveTokenMintConfigurationParams = FunctionArguments<typeof functions.removeTokenMintConfiguration>
export type RemoveTokenMintConfigurationReturn = FunctionReturn<typeof functions.removeTokenMintConfiguration>

export type RenounceOwnershipParams = FunctionArguments<typeof functions.renounceOwnership>
export type RenounceOwnershipReturn = FunctionReturn<typeof functions.renounceOwnership>

export type RevokeContractParams = FunctionArguments<typeof functions.revokeContract>
export type RevokeContractReturn = FunctionReturn<typeof functions.revokeContract>

export type SetAlbumFundsRecipientParams = FunctionArguments<typeof functions.setAlbumFundsRecipient>
export type SetAlbumFundsRecipientReturn = FunctionReturn<typeof functions.setAlbumFundsRecipient>

export type SetAlbumMintConfigurationParams = FunctionArguments<typeof functions.setAlbumMintConfiguration>
export type SetAlbumMintConfigurationReturn = FunctionReturn<typeof functions.setAlbumMintConfiguration>

export type SetFactoryContractParams = FunctionArguments<typeof functions.setFactoryContract>
export type SetFactoryContractReturn = FunctionReturn<typeof functions.setFactoryContract>

export type SetProtocolFeePercentageParams = FunctionArguments<typeof functions.setProtocolFeePercentage>
export type SetProtocolFeePercentageReturn = FunctionReturn<typeof functions.setProtocolFeePercentage>

export type SetReferralRewardBPSParams = FunctionArguments<typeof functions.setReferralRewardBPS>
export type SetReferralRewardBPSReturn = FunctionReturn<typeof functions.setReferralRewardBPS>

export type SetTokenFundsRecipientParams = FunctionArguments<typeof functions.setTokenFundsRecipient>
export type SetTokenFundsRecipientReturn = FunctionReturn<typeof functions.setTokenFundsRecipient>

export type SetTokenMintConfigurationParams = FunctionArguments<typeof functions.setTokenMintConfiguration>
export type SetTokenMintConfigurationReturn = FunctionReturn<typeof functions.setTokenMintConfiguration>

export type TransferOwnershipParams = FunctionArguments<typeof functions.transferOwnership>
export type TransferOwnershipReturn = FunctionReturn<typeof functions.transferOwnership>

