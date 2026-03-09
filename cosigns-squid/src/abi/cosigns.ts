import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './cosigns.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    ApprovalForAll: new LogEvent<([account: string, operator: string, approved: boolean] & {account: string, operator: string, approved: boolean})>(
        abi, '0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31'
    ),
    FeesUpdated: new LogEvent<([artistFee: bigint, platformFee: bigint] & {artistFee: bigint, platformFee: bigint})>(
        abi, '0x5c6323bf1c2d7aaea2c091a4751c1c87af7f2864650c336507a77d0557af37a1'
    ),
    Initialized: new LogEvent<([version: bigint] & {version: bigint})>(
        abi, '0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2'
    ),
    OwnershipTransferStarted: new LogEvent<([previousOwner: string, newOwner: string] & {previousOwner: string, newOwner: string})>(
        abi, '0x38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e22700'
    ),
    OwnershipTransferred: new LogEvent<([previousOwner: string, newOwner: string] & {previousOwner: string, newOwner: string})>(
        abi, '0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0'
    ),
    PermissionUpdated: new LogEvent<([admin: string, authScope: bigint] & {admin: string, authScope: bigint})>(
        abi, '0xd49bc1531187aed13c28272a98a97b8c51421c952682f05712907888c0dd936b'
    ),
    PlatformFeeRecipientUpdated: new LogEvent<([platformFeeRecipient: string] & {platformFeeRecipient: string})>(
        abi, '0xba887708e7d4436dd36b62187bdced03e0b9abe66caf392a66dd84386641b209'
    ),
    ReferralRewardUpdated: new LogEvent<([tokenId: bigint, rewardBPS: bigint] & {tokenId: bigint, rewardBPS: bigint})>(
        abi, '0x0ba2611e03c210377c7111f9c3f59febd751b32e081daa8d153f9e5aefc4d44a'
    ),
    TokenCreated: new LogEvent<([_tokenId: bigint, _contract: string, _artist: string, _uri: string, _contentHash: string] & {_tokenId: bigint, _contract: string, _artist: string, _uri: string, _contentHash: string})>(
        abi, '0x62778c8f26893aa0475c8a01261d587a188d002b6beed853b7238e06125dbbb9'
    ),
    TokenMinted: new LogEvent<([tokenId: bigint, artist: string, amount: bigint] & {tokenId: bigint, artist: string, amount: bigint})>(
        abi, '0x2d03118aa776f7008445f6ca8490a6782ede2db364d741513555ba656ab1879f'
    ),
    TokenPayoutAddressUpdated: new LogEvent<([tokenId: bigint, payoutAddress: string] & {tokenId: bigint, payoutAddress: string})>(
        abi, '0xdca483349b66149aab7c5862174ee905fec623634c9fb524854cade07ee4a602'
    ),
    TokenPriceUpdated: new LogEvent<([tokenPrice: bigint] & {tokenPrice: bigint})>(
        abi, '0x6b361c807733cc94a3b7bda39c1c94dcc0511e91aa47b0f7f918068e93976890'
    ),
    TokenPurchased: new LogEvent<([tokenId: bigint, amount: bigint, buyer: string, referrer0: string, referrer1: string] & {tokenId: bigint, amount: bigint, buyer: string, referrer0: string, referrer1: string})>(
        abi, '0xfefd89c6e3966488f811e7e43971c153549e3b081cdcde4a288f284e1dd47e7e'
    ),
    TransferBatch: new LogEvent<([operator: string, from: string, to: string, ids: Array<bigint>, values: Array<bigint>] & {operator: string, from: string, to: string, ids: Array<bigint>})>(
        abi, '0x4a39dc06d4c0dbc64b70af90fd698a233a518aa5d07e595d983b8c0526c8f7fb'
    ),
    TransferSingle: new LogEvent<([operator: string, from: string, to: string, id: bigint, value: bigint] & {operator: string, from: string, to: string, id: bigint, value: bigint})>(
        abi, '0xc3d58168c5ae7397731d063d5bbf3d657854427343f4c083240f7aacaa2d0f62'
    ),
    URI: new LogEvent<([value: string, id: bigint] & {value: string, id: bigint})>(
        abi, '0x6bb7ff708619ba0610cba295a58592e0451dee2622938c8755667688daf3529b'
    ),
    Upgraded: new LogEvent<([implementation: string] & {implementation: string})>(
        abi, '0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b'
    ),
}

export const functions = {
    AUTH_ADMIN: new Func<[], {}, number>(
        abi, '0x2668c362'
    ),
    CONTRACT_BASE_ID: new Func<[], {}, bigint>(
        abi, '0x01144201'
    ),
    UPGRADE_INTERFACE_VERSION: new Func<[], {}, string>(
        abi, '0xad3cb1cc'
    ),
    acceptOwnership: new Func<[], {}, []>(
        abi, '0x79ba5097'
    ),
    artistFee: new Func<[], {}, bigint>(
        abi, '0xb25332ae'
    ),
    authPermissions: new Func<[_: string], {}, bigint>(
        abi, '0x4104a6f0'
    ),
    balanceOf: new Func<[account: string, id: bigint], {account: string, id: bigint}, bigint>(
        abi, '0x00fdd58e'
    ),
    balanceOfBatch: new Func<[accounts: Array<string>, ids: Array<bigint>], {accounts: Array<string>, ids: Array<bigint>}, Array<bigint>>(
        abi, '0x4e1273f4'
    ),
    contractMetadata: new Func<[], {}, string>(
        abi, '0xa76b4d56'
    ),
    contractName: new Func<[], {}, string>(
        abi, '0x75d0c0dc'
    ),
    contractURI: new Func<[], {}, string>(
        abi, '0xe8a3d485'
    ),
    getL1Details: new Func<[_tokenId: bigint], {_tokenId: bigint}, [_: string, _: bigint]>(
        abi, '0x9624c1fd'
    ),
    getTokenId: new Func<[_contract: string, _tokenId: bigint], {_contract: string, _tokenId: bigint}, bigint>(
        abi, '0x29f99b9f'
    ),
    initialize: new Func<[initData: ([_owner: string, _artistShare: bigint, _platformShare: bigint, _name: string, _contractMetadataURI: string] & {_owner: string, _artistShare: bigint, _platformShare: bigint, _name: string, _contractMetadataURI: string})], {initData: ([_owner: string, _artistShare: bigint, _platformShare: bigint, _name: string, _contractMetadataURI: string] & {_owner: string, _artistShare: bigint, _platformShare: bigint, _name: string, _contractMetadataURI: string})}, []>(
        abi, '0x01b65687'
    ),
    isApprovedForAll: new Func<[account: string, operator: string], {account: string, operator: string}, boolean>(
        abi, '0xe985e9c5'
    ),
    mintTokenAdmin: new Func<[_artist: string, _tokenId: bigint, _amount: bigint, _data: string], {_artist: string, _tokenId: bigint, _amount: bigint, _data: string}, []>(
        abi, '0x2b409b7f'
    ),
    multicall: new Func<[data: Array<string>], {data: Array<string>}, Array<string>>(
        abi, '0xac9650d8'
    ),
    owner: new Func<[], {}, string>(
        abi, '0x8da5cb5b'
    ),
    pendingOwner: new Func<[], {}, string>(
        abi, '0xe30c3978'
    ),
    platformFee: new Func<[], {}, bigint>(
        abi, '0x26232a2e'
    ),
    platformFeeRecipient: new Func<[], {}, string>(
        abi, '0xeb13554f'
    ),
    proxiableUUID: new Func<[], {}, string>(
        abi, '0x52d1902d'
    ),
    purchaseToken: new Func<[_tokenId: bigint, _amount: bigint, _ref0: string, _ref1: string], {_tokenId: bigint, _amount: bigint, _ref0: string, _ref1: string}, []>(
        abi, '0x7c9f0a77'
    ),
    purchaseTokenForRecipient: new Func<[_tokenId: bigint, _amount: bigint, _recipient: string, _ref0: string, _ref1: string], {_tokenId: bigint, _amount: bigint, _recipient: string, _ref0: string, _ref1: string}, []>(
        abi, '0xc201c953'
    ),
    referralRewards: new Func<[_: bigint], {}, bigint>(
        abi, '0x4b6d10b9'
    ),
    renounceOwnership: new Func<[], {}, []>(
        abi, '0x715018a6'
    ),
    safeBatchTransferFrom: new Func<[_: string, _: string, _: Array<bigint>, _: Array<bigint>, _: string], {}, []>(
        abi, '0x2eb2c2d6'
    ),
    safeTransferFrom: new Func<[_: string, _: string, _: bigint, _: bigint, _: string], {}, []>(
        abi, '0xf242432a'
    ),
    setAdminPermission: new Func<[_admin: string, _authScope: bigint], {_admin: string, _authScope: bigint}, []>(
        abi, '0x6da1efa7'
    ),
    setApprovalForAll: new Func<[_: string, _: boolean], {}, []>(
        abi, '0xa22cb465'
    ),
    setFees: new Func<[_artistFee: bigint, _platformFee: bigint], {_artistFee: bigint, _platformFee: bigint}, []>(
        abi, '0x0b78f9c0'
    ),
    setPlatformFeeRecipient: new Func<[_platformFeeRecipient: string], {_platformFeeRecipient: string}, []>(
        abi, '0x1871e243'
    ),
    setReferralReward: new Func<[_tokenId: bigint, _rewardBPS: bigint], {_tokenId: bigint, _rewardBPS: bigint}, []>(
        abi, '0x88a2c31a'
    ),
    setTokenPrice: new Func<[_tokenPrice: bigint], {_tokenPrice: bigint}, []>(
        abi, '0x6a61e5fc'
    ),
    setupToken: new Func<[_input: ([artist: string, artistPayoutAddress: string, L1ContractAddress: string, contentHash: string, L1TokenId: bigint, uri: string] & {artist: string, artistPayoutAddress: string, L1ContractAddress: string, contentHash: string, L1TokenId: bigint, uri: string}), _referralRewardBPS: bigint], {_input: ([artist: string, artistPayoutAddress: string, L1ContractAddress: string, contentHash: string, L1TokenId: bigint, uri: string] & {artist: string, artistPayoutAddress: string, L1ContractAddress: string, contentHash: string, L1TokenId: bigint, uri: string}), _referralRewardBPS: bigint}, bigint>(
        abi, '0xb5f48055'
    ),
    supportsInterface: new Func<[interfaceId: string], {interfaceId: string}, boolean>(
        abi, '0x01ffc9a7'
    ),
    tokenInfo: new Func<[_tokenId: bigint], {_tokenId: bigint}, ([artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})] & {artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})})>(
        abi, '0xcc33c875'
    ),
    tokenInfoByRecord: new Func<[_L1TokenId: bigint, _L1ContractAddress: string], {_L1TokenId: bigint, _L1ContractAddress: string}, ([artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})] & {artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})})>(
        abi, '0xe2facc49'
    ),
    tokenPrice: new Func<[], {}, bigint>(
        abi, '0x7ff9b596'
    ),
    transferOwnership: new Func<[newOwner: string], {newOwner: string}, []>(
        abi, '0xf2fde38b'
    ),
    updateContractURI: new Func<[_uri: string], {_uri: string}, []>(
        abi, '0x7e5b1e24'
    ),
    updateTokenArtistPayoutAddress: new Func<[_tokenId: bigint, _artistPayoutAddress: string], {_tokenId: bigint, _artistPayoutAddress: string}, []>(
        abi, '0x2d06c833'
    ),
    updateTokenURI: new Func<[_tokenId: bigint, _uri: string], {_tokenId: bigint, _uri: string}, []>(
        abi, '0x18e97fd1'
    ),
    upgradeToAndCall: new Func<[newImplementation: string, data: string], {newImplementation: string, data: string}, []>(
        abi, '0x4f1ef286'
    ),
    uri: new Func<[_id: bigint], {_id: bigint}, string>(
        abi, '0x0e89341c'
    ),
    withdraw: new Func<[], {}, []>(
        abi, '0x3ccfd60b'
    ),
}

export class Contract extends ContractBase {

    AUTH_ADMIN(): Promise<number> {
        return this.eth_call(functions.AUTH_ADMIN, [])
    }

    CONTRACT_BASE_ID(): Promise<bigint> {
        return this.eth_call(functions.CONTRACT_BASE_ID, [])
    }

    UPGRADE_INTERFACE_VERSION(): Promise<string> {
        return this.eth_call(functions.UPGRADE_INTERFACE_VERSION, [])
    }

    artistFee(): Promise<bigint> {
        return this.eth_call(functions.artistFee, [])
    }

    authPermissions(arg0: string): Promise<bigint> {
        return this.eth_call(functions.authPermissions, [arg0])
    }

    balanceOf(account: string, id: bigint): Promise<bigint> {
        return this.eth_call(functions.balanceOf, [account, id])
    }

    balanceOfBatch(accounts: Array<string>, ids: Array<bigint>): Promise<Array<bigint>> {
        return this.eth_call(functions.balanceOfBatch, [accounts, ids])
    }

    contractMetadata(): Promise<string> {
        return this.eth_call(functions.contractMetadata, [])
    }

    contractName(): Promise<string> {
        return this.eth_call(functions.contractName, [])
    }

    contractURI(): Promise<string> {
        return this.eth_call(functions.contractURI, [])
    }

    getL1Details(_tokenId: bigint): Promise<[_: string, _: bigint]> {
        return this.eth_call(functions.getL1Details, [_tokenId])
    }

    getTokenId(_contract: string, _tokenId: bigint): Promise<bigint> {
        return this.eth_call(functions.getTokenId, [_contract, _tokenId])
    }

    isApprovedForAll(account: string, operator: string): Promise<boolean> {
        return this.eth_call(functions.isApprovedForAll, [account, operator])
    }

    owner(): Promise<string> {
        return this.eth_call(functions.owner, [])
    }

    pendingOwner(): Promise<string> {
        return this.eth_call(functions.pendingOwner, [])
    }

    platformFee(): Promise<bigint> {
        return this.eth_call(functions.platformFee, [])
    }

    platformFeeRecipient(): Promise<string> {
        return this.eth_call(functions.platformFeeRecipient, [])
    }

    proxiableUUID(): Promise<string> {
        return this.eth_call(functions.proxiableUUID, [])
    }

    referralRewards(arg0: bigint): Promise<bigint> {
        return this.eth_call(functions.referralRewards, [arg0])
    }

    supportsInterface(interfaceId: string): Promise<boolean> {
        return this.eth_call(functions.supportsInterface, [interfaceId])
    }

    tokenInfo(_tokenId: bigint): Promise<([artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})] & {artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})})> {
        return this.eth_call(functions.tokenInfo, [_tokenId])
    }

    tokenInfoByRecord(_L1TokenId: bigint, _L1ContractAddress: string): Promise<([artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})] & {artist: string, artistPayoutAddress: string, contentHash: string, uri: ([arweaveURI: string, normal: string] & {arweaveURI: string, normal: string})})> {
        return this.eth_call(functions.tokenInfoByRecord, [_L1TokenId, _L1ContractAddress])
    }

    tokenPrice(): Promise<bigint> {
        return this.eth_call(functions.tokenPrice, [])
    }

    uri(_id: bigint): Promise<string> {
        return this.eth_call(functions.uri, [_id])
    }
}
