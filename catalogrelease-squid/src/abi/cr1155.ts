import * as p from '@subsquid/evm-codec'
import { event, fun, viewFun, indexed, ContractBase } from '@subsquid/evm-abi'
import type { EventParams as EParams, FunctionArguments, FunctionReturn } from '@subsquid/evm-abi'

export const events = {
    AlbumPurchased: event("0x538c78be08cf7318d2c2793c9e13b7b3aa971523bced3d45ff1b272472b8b3d9", "AlbumPurchased(uint256,address,address,address)", {"albumId": indexed(p.uint256), "buyer": indexed(p.address), "referrer0": p.address, "referrer1": p.address}),
    ApprovalForAll: event("0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31", "ApprovalForAll(address,address,bool)", {"account": indexed(p.address), "operator": indexed(p.address), "approved": p.bool}),
    ContractPermissionsUpdated: event("0xfbbe070f790deaac1523ce5c5753508994824e5aa13ba642a9a98978bc429fe8", "ContractPermissionsUpdated(address,uint256)", {"user": indexed(p.address), "authScope": p.uint256}),
    CreatorAttribution: event("0x06c5a80e592816bd4f60093568e69affa68b5e378a189b2f59a1121703de47de", "CreatorAttribution(bytes32,string,string,address,bytes)", {"structHash": p.bytes32, "domainName": p.string, "version": p.string, "creator": p.address, "signature": p.bytes}),
    Initialized: event("0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2", "Initialized(uint64)", {"version": p.uint64}),
    OwnershipTransferStarted: event("0x38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e22700", "OwnershipTransferStarted(address,address)", {"previousOwner": indexed(p.address), "newOwner": indexed(p.address)}),
    OwnershipTransferred: event("0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0", "OwnershipTransferred(address,address)", {"previousOwner": indexed(p.address), "newOwner": indexed(p.address)}),
    TokenCreated: event("0x62778c8f26893aa0475c8a01261d587a188d002b6beed853b7238e06125dbbb9", "TokenCreated(uint256,address,address,string,bytes32)", {"_tokenId": indexed(p.uint256), "_contract": p.address, "_artist": indexed(p.address), "_uri": p.string, "_contentHash": indexed(p.bytes32)}),
    TokenMinted: event("0x2d03118aa776f7008445f6ca8490a6782ede2db364d741513555ba656ab1879f", "TokenMinted(uint256,address,uint256)", {"tokenId": indexed(p.uint256), "artist": indexed(p.address), "amount": p.uint256}),
    TokenPayoutAddressUpdated: event("0xdca483349b66149aab7c5862174ee905fec623634c9fb524854cade07ee4a602", "TokenPayoutAddressUpdated(uint256,address)", {"tokenId": indexed(p.uint256), "payoutAddress": indexed(p.address)}),
    TokenPermissionsUpdated: event("0x6f7e1cf34a356b86fa370f4678130c8edbc0c7e6d8fa84a384973a1e890764f6", "TokenPermissionsUpdated(uint256,address,uint256)", {"tokenId": indexed(p.uint256), "user": indexed(p.address), "authScope": p.uint256}),
    TokenPurchased: event("0xfefd89c6e3966488f811e7e43971c153549e3b081cdcde4a288f284e1dd47e7e", "TokenPurchased(uint256,uint256,address,address,address)", {"tokenId": indexed(p.uint256), "amount": indexed(p.uint256), "buyer": indexed(p.address), "referrer0": p.address, "referrer1": p.address}),
    TransferBatch: event("0x4a39dc06d4c0dbc64b70af90fd698a233a518aa5d07e595d983b8c0526c8f7fb", "TransferBatch(address,address,address,uint256[],uint256[])", {"operator": indexed(p.address), "from": indexed(p.address), "to": indexed(p.address), "ids": p.array(p.uint256), "values": p.array(p.uint256)}),
    TransferSingle: event("0xc3d58168c5ae7397731d063d5bbf3d657854427343f4c083240f7aacaa2d0f62", "TransferSingle(address,address,address,uint256,uint256)", {"operator": indexed(p.address), "from": indexed(p.address), "to": indexed(p.address), "id": p.uint256, "value": p.uint256}),
    URI: event("0x6bb7ff708619ba0610cba295a58592e0451dee2622938c8755667688daf3529b", "URI(string,uint256)", {"value": p.string, "id": indexed(p.uint256)}),
    Upgraded: event("0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b", "Upgraded(address)", {"implementation": indexed(p.address)}),
}

export const functions = {
    AUTH_SCOPE_ARTIST: viewFun("0x6dcaaa9e", "AUTH_SCOPE_ARTIST()", {}, p.uint256),
    AUTH_SCOPE_MANAGER: viewFun("0xb1770f15", "AUTH_SCOPE_MANAGER()", {}, p.uint256),
    AUTH_SCOPE_OWNER: viewFun("0x386ba28a", "AUTH_SCOPE_OWNER()", {}, p.uint256),
    CONTRACT_BASE_ID: viewFun("0x01144201", "CONTRACT_BASE_ID()", {}, p.uint256),
    MINT_CONTROLLER_CONTRACT: viewFun("0xdd5143a8", "MINT_CONTROLLER_CONTRACT()", {}, p.address),
    UPGRADE_INTERFACE_VERSION: viewFun("0xad3cb1cc", "UPGRADE_INTERFACE_VERSION()", {}, p.string),
    acceptOwnership: fun("0x79ba5097", "acceptOwnership()", {}, ),
    albumMintConfiguration: viewFun("0xa1431923", "albumMintConfiguration(uint256)", {"_albumId": p.uint256}, p.struct({"albumPrice": p.uint96, "fundsRecipient": p.address, "tokenIds": p.array(p.uint256)})),
    albumPrice: viewFun("0xec918c69", "albumPrice(uint256)", {"_albumId": p.uint256}, p.uint256),
    balanceOf: viewFun("0x00fdd58e", "balanceOf(address,uint256)", {"account": p.address, "id": p.uint256}, p.uint256),
    balanceOfBatch: viewFun("0x4e1273f4", "balanceOfBatch(address[],uint256[])", {"accounts": p.array(p.address), "ids": p.array(p.uint256)}, p.array(p.uint256)),
    contractMetadata: viewFun("0xa76b4d56", "contractMetadata()", {}, p.string),
    contractPermissions: viewFun("0x71db5499", "contractPermissions(address)", {"_0": p.address}, p.uint256),
    contractURI: viewFun("0xe8a3d485", "contractURI()", {}, p.string),
    eip712Domain: viewFun("0x84b0196e", "eip712Domain()", {}, {"fields": p.bytes1, "name": p.string, "version": p.string, "chainId": p.uint256, "verifyingContract": p.address, "salt": p.bytes32, "extensions": p.array(p.uint256)}),
    getDomainSeparator: viewFun("0xed24911d", "getDomainSeparator()", {}, p.bytes32),
    hasContractAuthScope: viewFun("0xe16123b5", "hasContractAuthScope(address,uint256)", {"_user": p.address, "_authScope": p.uint256}, p.bool),
    hasTokenAuthScope: viewFun("0x077a9cdd", "hasTokenAuthScope(uint256,address,uint256)", {"_tokenId": p.uint256, "_user": p.address, "_authScope": p.uint256}, p.bool),
    implementation: viewFun("0x5c60da1b", "implementation()", {}, p.address),
    'initialize(address,address,string,string,bytes[])': fun("0x875801c0", "initialize(address,address,string,string,bytes[])", {"_artist": p.address, "_operator": p.address, "_contractURI": p.string, "_name": p.string, "_calls": p.array(p.bytes)}, ),
    'initialize(bytes,bytes,bytes[])': fun("0xe88c1215", "initialize(bytes,bytes,bytes[])", {"_data": p.bytes, "_signature": p.bytes, "_calls": p.array(p.bytes)}, ),
    isApprovedForAll: viewFun("0xe985e9c5", "isApprovedForAll(address,address)", {"account": p.address, "operator": p.address}, p.bool),
    lzPurchaseTokenWithValue: fun("0x76b1c611", "lzPurchaseTokenWithValue(bytes,bytes,address,uint256,uint256,address,address)", {"_data": p.bytes, "_signature": p.bytes, "_recipient": p.address, "_amount": p.uint256, "_value": p.uint256, "_ref0": p.address, "_ref1": p.address}, ),
    'mintTokenAdmin(address,uint256,uint256,bytes)': fun("0x2b409b7f", "mintTokenAdmin(address,uint256,uint256,bytes)", {"_to": p.address, "_tokenId": p.uint256, "_amount": p.uint256, "_data": p.bytes}, ),
    'mintTokenAdmin(bytes,bytes,address)': fun("0x7d096713", "mintTokenAdmin(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, ),
    multicall: fun("0xac9650d8", "multicall(bytes[])", {"data": p.array(p.bytes)}, p.array(p.bytes)),
    name: viewFun("0x06fdde03", "name()", {}, p.string),
    owner: viewFun("0x8da5cb5b", "owner()", {}, p.address),
    pendingOwner: viewFun("0xe30c3978", "pendingOwner()", {}, p.address),
    proxiableUUID: viewFun("0x52d1902d", "proxiableUUID()", {}, p.bytes32),
    purchaseAlbumWithValue: fun("0x57757c4c", "purchaseAlbumWithValue(address,uint256,uint256,address,address)", {"_to": p.address, "_albumId": p.uint256, "_value": p.uint256, "_ref0": p.address, "_ref1": p.address}, ),
    purchaseTokenWithValue: fun("0x61ede947", "purchaseTokenWithValue(address,uint256,uint256,uint256,address,address)", {"_to": p.address, "_tokenid": p.uint256, "_amount": p.uint256, "_value": p.uint256, "_ref0": p.address, "_ref1": p.address}, ),
    referralReward: viewFun("0x4d683674", "referralReward()", {}, p.bool),
    removeContractAuthScope: fun("0xff900985", "removeContractAuthScope(address)", {"_user": p.address}, ),
    removeSingleContractAuthScope: fun("0x22bb2f8f", "removeSingleContractAuthScope(address,uint256)", {"_user": p.address, "_authScope": p.uint256}, ),
    removeSingleTokenAuthScope: fun("0xc3d07661", "removeSingleTokenAuthScope(uint256,address,uint256)", {"_tokenId": p.uint256, "_user": p.address, "_authScope": p.uint256}, ),
    removeTokenAuthScope: fun("0xc355740b", "removeTokenAuthScope(uint256,address)", {"_tokenId": p.uint256, "_user": p.address}, ),
    renounceOwnership: fun("0x715018a6", "renounceOwnership()", {}, ),
    royaltyInfo: viewFun("0x2a55205a", "royaltyInfo(uint256,uint256)", {"_tokenId": p.uint256, "_salePrice": p.uint256}, {"receiver": p.address, "royaltyAmount": p.uint256}),
    safeBatchTransferFrom: fun("0x2eb2c2d6", "safeBatchTransferFrom(address,address,uint256[],uint256[],bytes)", {"from": p.address, "to": p.address, "ids": p.array(p.uint256), "values": p.array(p.uint256), "data": p.bytes}, ),
    safeTransferFrom: fun("0xf242432a", "safeTransferFrom(address,address,uint256,uint256,bytes)", {"from": p.address, "to": p.address, "id": p.uint256, "value": p.uint256, "data": p.bytes}, ),
    'setAlbumMintConfiguration(bytes,bytes,address)': fun("0x4c20b2a7", "setAlbumMintConfiguration(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, p.uint256),
    'setAlbumMintConfiguration((uint96,address,uint256[]))': fun("0xa19478bc", "setAlbumMintConfiguration((uint96,address,uint256[]))", {"_config": p.struct({"albumPrice": p.uint96, "fundsRecipient": p.address, "tokenIds": p.array(p.uint256)})}, p.uint256),
    setApprovalForAll: fun("0xa22cb465", "setApprovalForAll(address,bool)", {"operator": p.address, "approved": p.bool}, ),
    setContractAuthScope: fun("0x19e33104", "setContractAuthScope(address,uint256)", {"_user": p.address, "_authScope": p.uint256}, ),
    'setReferralReward(bool)': fun("0x68b5440e", "setReferralReward(bool)", {"_enabled": p.bool}, ),
    'setReferralReward(bytes,bytes,address)': fun("0xa919749e", "setReferralReward(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, ),
    setTokenAuthScope: fun("0xf741d36f", "setTokenAuthScope(uint256,address,uint256)", {"_tokenId": p.uint256, "_user": p.address, "_authScope": p.uint256}, ),
    'setTokenMintConfiguration(uint256,(uint96,address))': fun("0x5b2705de", "setTokenMintConfiguration(uint256,(uint96,address))", {"_tokenId": p.uint256, "_config": p.struct({"pricePerToken": p.uint96, "fundsRecipient": p.address})}, ),
    'setTokenMintConfiguration(bytes,bytes,address)': fun("0xfd7b158b", "setTokenMintConfiguration(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, ),
    setupToken: fun("0x999fc8b1", "setupToken((address,address,bytes32,string,uint256))", {"_input": p.struct({"artist": p.address, "artistPayoutAddress": p.address, "contentHash": p.bytes32, "uri": p.string, "tokenPrice": p.uint256})}, p.uint256),
    supportsInterface: viewFun("0x01ffc9a7", "supportsInterface(bytes4)", {"interfaceId": p.bytes4}, p.bool),
    tokenCount: viewFun("0x9f181b5e", "tokenCount()", {}, p.uint256),
    tokenInfo: viewFun("0xcc33c875", "tokenInfo(uint256)", {"_tokenId": p.uint256}, p.struct({"artist": p.address, "contentHash": p.bytes32, "uri": p.struct({"arweaveURI": p.bytes32, "normal": p.string})})),
    tokenMintConfiguration: viewFun("0xd20aa5b0", "tokenMintConfiguration(uint256)", {"_tokenId": p.uint256}, p.struct({"pricePerToken": p.uint96, "fundsRecipient": p.address})),
    tokenPermissions: viewFun("0x93f03eed", "tokenPermissions(uint256,address)", {"_0": p.uint256, "_1": p.address}, p.uint256),
    tokenPrice: viewFun("0xd4ddce8a", "tokenPrice(uint256)", {"_tokenId": p.uint256}, p.uint256),
    transferOwnership: fun("0xf2fde38b", "transferOwnership(address)", {"newOwner": p.address}, ),
    updateContractURI: fun("0x7e5b1e24", "updateContractURI(string)", {"_uri": p.string}, ),
    'updatePayoutAddressForTokenOrAlbum(uint256,address,bool)': fun("0x52565c7a", "updatePayoutAddressForTokenOrAlbum(uint256,address,bool)", {"_id": p.uint256, "_newPayoutAddress": p.address, "_isAlbum": p.bool}, ),
    'updatePayoutAddressForTokenOrAlbum(bytes,bytes,address)': fun("0xc15560c4", "updatePayoutAddressForTokenOrAlbum(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, ),
    'updateTokenURI(uint256,string)': fun("0x18e97fd1", "updateTokenURI(uint256,string)", {"_tokenId": p.uint256, "_uri": p.string}, ),
    'updateTokenURI(bytes,bytes,address)': fun("0x88698699", "updateTokenURI(bytes,bytes,address)", {"_data": p.bytes, "_signature": p.bytes, "_signer": p.address}, ),
    upgradeToAndCall: fun("0x4f1ef286", "upgradeToAndCall(address,bytes)", {"newImplementation": p.address, "data": p.bytes}, ),
    uri: viewFun("0x0e89341c", "uri(uint256)", {"_id": p.uint256}, p.string),
    withdraw: fun("0xf940e385", "withdraw(address,address)", {"_token": p.address, "_recipient": p.address}, ),
}

export class Contract extends ContractBase {

    AUTH_SCOPE_ARTIST() {
        return this.eth_call(functions.AUTH_SCOPE_ARTIST, {})
    }

    AUTH_SCOPE_MANAGER() {
        return this.eth_call(functions.AUTH_SCOPE_MANAGER, {})
    }

    AUTH_SCOPE_OWNER() {
        return this.eth_call(functions.AUTH_SCOPE_OWNER, {})
    }

    CONTRACT_BASE_ID() {
        return this.eth_call(functions.CONTRACT_BASE_ID, {})
    }

    MINT_CONTROLLER_CONTRACT() {
        return this.eth_call(functions.MINT_CONTROLLER_CONTRACT, {})
    }

    UPGRADE_INTERFACE_VERSION() {
        return this.eth_call(functions.UPGRADE_INTERFACE_VERSION, {})
    }

    albumMintConfiguration(_albumId: AlbumMintConfigurationParams["_albumId"]) {
        return this.eth_call(functions.albumMintConfiguration, {_albumId})
    }

    albumPrice(_albumId: AlbumPriceParams["_albumId"]) {
        return this.eth_call(functions.albumPrice, {_albumId})
    }

    balanceOf(account: BalanceOfParams["account"], id: BalanceOfParams["id"]) {
        return this.eth_call(functions.balanceOf, {account, id})
    }

    balanceOfBatch(accounts: BalanceOfBatchParams["accounts"], ids: BalanceOfBatchParams["ids"]) {
        return this.eth_call(functions.balanceOfBatch, {accounts, ids})
    }

    contractMetadata() {
        return this.eth_call(functions.contractMetadata, {})
    }

    contractPermissions(_0: ContractPermissionsParams["_0"]) {
        return this.eth_call(functions.contractPermissions, {_0})
    }

    contractURI() {
        return this.eth_call(functions.contractURI, {})
    }

    eip712Domain() {
        return this.eth_call(functions.eip712Domain, {})
    }

    getDomainSeparator() {
        return this.eth_call(functions.getDomainSeparator, {})
    }

    hasContractAuthScope(_user: HasContractAuthScopeParams["_user"], _authScope: HasContractAuthScopeParams["_authScope"]) {
        return this.eth_call(functions.hasContractAuthScope, {_user, _authScope})
    }

    hasTokenAuthScope(_tokenId: HasTokenAuthScopeParams["_tokenId"], _user: HasTokenAuthScopeParams["_user"], _authScope: HasTokenAuthScopeParams["_authScope"]) {
        return this.eth_call(functions.hasTokenAuthScope, {_tokenId, _user, _authScope})
    }

    implementation() {
        return this.eth_call(functions.implementation, {})
    }

    isApprovedForAll(account: IsApprovedForAllParams["account"], operator: IsApprovedForAllParams["operator"]) {
        return this.eth_call(functions.isApprovedForAll, {account, operator})
    }

    name() {
        return this.eth_call(functions.name, {})
    }

    owner() {
        return this.eth_call(functions.owner, {})
    }

    pendingOwner() {
        return this.eth_call(functions.pendingOwner, {})
    }

    proxiableUUID() {
        return this.eth_call(functions.proxiableUUID, {})
    }

    referralReward() {
        return this.eth_call(functions.referralReward, {})
    }

    royaltyInfo(_tokenId: RoyaltyInfoParams["_tokenId"], _salePrice: RoyaltyInfoParams["_salePrice"]) {
        return this.eth_call(functions.royaltyInfo, {_tokenId, _salePrice})
    }

    supportsInterface(interfaceId: SupportsInterfaceParams["interfaceId"]) {
        return this.eth_call(functions.supportsInterface, {interfaceId})
    }

    tokenCount() {
        return this.eth_call(functions.tokenCount, {})
    }

    tokenInfo(_tokenId: TokenInfoParams["_tokenId"]) {
        return this.eth_call(functions.tokenInfo, {_tokenId})
    }

    tokenMintConfiguration(_tokenId: TokenMintConfigurationParams["_tokenId"]) {
        return this.eth_call(functions.tokenMintConfiguration, {_tokenId})
    }

    tokenPermissions(_0: TokenPermissionsParams["_0"], _1: TokenPermissionsParams["_1"]) {
        return this.eth_call(functions.tokenPermissions, {_0, _1})
    }

    tokenPrice(_tokenId: TokenPriceParams["_tokenId"]) {
        return this.eth_call(functions.tokenPrice, {_tokenId})
    }

    uri(_id: UriParams["_id"]) {
        return this.eth_call(functions.uri, {_id})
    }
}

/// Event types
export type AlbumPurchasedEventArgs = EParams<typeof events.AlbumPurchased>
export type ApprovalForAllEventArgs = EParams<typeof events.ApprovalForAll>
export type ContractPermissionsUpdatedEventArgs = EParams<typeof events.ContractPermissionsUpdated>
export type CreatorAttributionEventArgs = EParams<typeof events.CreatorAttribution>
export type InitializedEventArgs = EParams<typeof events.Initialized>
export type OwnershipTransferStartedEventArgs = EParams<typeof events.OwnershipTransferStarted>
export type OwnershipTransferredEventArgs = EParams<typeof events.OwnershipTransferred>
export type TokenCreatedEventArgs = EParams<typeof events.TokenCreated>
export type TokenMintedEventArgs = EParams<typeof events.TokenMinted>
export type TokenPayoutAddressUpdatedEventArgs = EParams<typeof events.TokenPayoutAddressUpdated>
export type TokenPermissionsUpdatedEventArgs = EParams<typeof events.TokenPermissionsUpdated>
export type TokenPurchasedEventArgs = EParams<typeof events.TokenPurchased>
export type TransferBatchEventArgs = EParams<typeof events.TransferBatch>
export type TransferSingleEventArgs = EParams<typeof events.TransferSingle>
export type URIEventArgs = EParams<typeof events.URI>
export type UpgradedEventArgs = EParams<typeof events.Upgraded>

/// Function types
export type AUTH_SCOPE_ARTISTParams = FunctionArguments<typeof functions.AUTH_SCOPE_ARTIST>
export type AUTH_SCOPE_ARTISTReturn = FunctionReturn<typeof functions.AUTH_SCOPE_ARTIST>

export type AUTH_SCOPE_MANAGERParams = FunctionArguments<typeof functions.AUTH_SCOPE_MANAGER>
export type AUTH_SCOPE_MANAGERReturn = FunctionReturn<typeof functions.AUTH_SCOPE_MANAGER>

export type AUTH_SCOPE_OWNERParams = FunctionArguments<typeof functions.AUTH_SCOPE_OWNER>
export type AUTH_SCOPE_OWNERReturn = FunctionReturn<typeof functions.AUTH_SCOPE_OWNER>

export type CONTRACT_BASE_IDParams = FunctionArguments<typeof functions.CONTRACT_BASE_ID>
export type CONTRACT_BASE_IDReturn = FunctionReturn<typeof functions.CONTRACT_BASE_ID>

export type MINT_CONTROLLER_CONTRACTParams = FunctionArguments<typeof functions.MINT_CONTROLLER_CONTRACT>
export type MINT_CONTROLLER_CONTRACTReturn = FunctionReturn<typeof functions.MINT_CONTROLLER_CONTRACT>

export type UPGRADE_INTERFACE_VERSIONParams = FunctionArguments<typeof functions.UPGRADE_INTERFACE_VERSION>
export type UPGRADE_INTERFACE_VERSIONReturn = FunctionReturn<typeof functions.UPGRADE_INTERFACE_VERSION>

export type AcceptOwnershipParams = FunctionArguments<typeof functions.acceptOwnership>
export type AcceptOwnershipReturn = FunctionReturn<typeof functions.acceptOwnership>

export type AlbumMintConfigurationParams = FunctionArguments<typeof functions.albumMintConfiguration>
export type AlbumMintConfigurationReturn = FunctionReturn<typeof functions.albumMintConfiguration>

export type AlbumPriceParams = FunctionArguments<typeof functions.albumPrice>
export type AlbumPriceReturn = FunctionReturn<typeof functions.albumPrice>

export type BalanceOfParams = FunctionArguments<typeof functions.balanceOf>
export type BalanceOfReturn = FunctionReturn<typeof functions.balanceOf>

export type BalanceOfBatchParams = FunctionArguments<typeof functions.balanceOfBatch>
export type BalanceOfBatchReturn = FunctionReturn<typeof functions.balanceOfBatch>

export type ContractMetadataParams = FunctionArguments<typeof functions.contractMetadata>
export type ContractMetadataReturn = FunctionReturn<typeof functions.contractMetadata>

export type ContractPermissionsParams = FunctionArguments<typeof functions.contractPermissions>
export type ContractPermissionsReturn = FunctionReturn<typeof functions.contractPermissions>

export type ContractURIParams = FunctionArguments<typeof functions.contractURI>
export type ContractURIReturn = FunctionReturn<typeof functions.contractURI>

export type Eip712DomainParams = FunctionArguments<typeof functions.eip712Domain>
export type Eip712DomainReturn = FunctionReturn<typeof functions.eip712Domain>

export type GetDomainSeparatorParams = FunctionArguments<typeof functions.getDomainSeparator>
export type GetDomainSeparatorReturn = FunctionReturn<typeof functions.getDomainSeparator>

export type HasContractAuthScopeParams = FunctionArguments<typeof functions.hasContractAuthScope>
export type HasContractAuthScopeReturn = FunctionReturn<typeof functions.hasContractAuthScope>

export type HasTokenAuthScopeParams = FunctionArguments<typeof functions.hasTokenAuthScope>
export type HasTokenAuthScopeReturn = FunctionReturn<typeof functions.hasTokenAuthScope>

export type ImplementationParams = FunctionArguments<typeof functions.implementation>
export type ImplementationReturn = FunctionReturn<typeof functions.implementation>

export type InitializeParams_0 = FunctionArguments<typeof functions['initialize(address,address,string,string,bytes[])']>
export type InitializeReturn_0 = FunctionReturn<typeof functions['initialize(address,address,string,string,bytes[])']>

export type InitializeParams_1 = FunctionArguments<typeof functions['initialize(bytes,bytes,bytes[])']>
export type InitializeReturn_1 = FunctionReturn<typeof functions['initialize(bytes,bytes,bytes[])']>

export type IsApprovedForAllParams = FunctionArguments<typeof functions.isApprovedForAll>
export type IsApprovedForAllReturn = FunctionReturn<typeof functions.isApprovedForAll>

export type LzPurchaseTokenWithValueParams = FunctionArguments<typeof functions.lzPurchaseTokenWithValue>
export type LzPurchaseTokenWithValueReturn = FunctionReturn<typeof functions.lzPurchaseTokenWithValue>

export type MintTokenAdminParams_0 = FunctionArguments<typeof functions['mintTokenAdmin(address,uint256,uint256,bytes)']>
export type MintTokenAdminReturn_0 = FunctionReturn<typeof functions['mintTokenAdmin(address,uint256,uint256,bytes)']>

export type MintTokenAdminParams_1 = FunctionArguments<typeof functions['mintTokenAdmin(bytes,bytes,address)']>
export type MintTokenAdminReturn_1 = FunctionReturn<typeof functions['mintTokenAdmin(bytes,bytes,address)']>

export type MulticallParams = FunctionArguments<typeof functions.multicall>
export type MulticallReturn = FunctionReturn<typeof functions.multicall>

export type NameParams = FunctionArguments<typeof functions.name>
export type NameReturn = FunctionReturn<typeof functions.name>

export type OwnerParams = FunctionArguments<typeof functions.owner>
export type OwnerReturn = FunctionReturn<typeof functions.owner>

export type PendingOwnerParams = FunctionArguments<typeof functions.pendingOwner>
export type PendingOwnerReturn = FunctionReturn<typeof functions.pendingOwner>

export type ProxiableUUIDParams = FunctionArguments<typeof functions.proxiableUUID>
export type ProxiableUUIDReturn = FunctionReturn<typeof functions.proxiableUUID>

export type PurchaseAlbumWithValueParams = FunctionArguments<typeof functions.purchaseAlbumWithValue>
export type PurchaseAlbumWithValueReturn = FunctionReturn<typeof functions.purchaseAlbumWithValue>

export type PurchaseTokenWithValueParams = FunctionArguments<typeof functions.purchaseTokenWithValue>
export type PurchaseTokenWithValueReturn = FunctionReturn<typeof functions.purchaseTokenWithValue>

export type ReferralRewardParams = FunctionArguments<typeof functions.referralReward>
export type ReferralRewardReturn = FunctionReturn<typeof functions.referralReward>

export type RemoveContractAuthScopeParams = FunctionArguments<typeof functions.removeContractAuthScope>
export type RemoveContractAuthScopeReturn = FunctionReturn<typeof functions.removeContractAuthScope>

export type RemoveSingleContractAuthScopeParams = FunctionArguments<typeof functions.removeSingleContractAuthScope>
export type RemoveSingleContractAuthScopeReturn = FunctionReturn<typeof functions.removeSingleContractAuthScope>

export type RemoveSingleTokenAuthScopeParams = FunctionArguments<typeof functions.removeSingleTokenAuthScope>
export type RemoveSingleTokenAuthScopeReturn = FunctionReturn<typeof functions.removeSingleTokenAuthScope>

export type RemoveTokenAuthScopeParams = FunctionArguments<typeof functions.removeTokenAuthScope>
export type RemoveTokenAuthScopeReturn = FunctionReturn<typeof functions.removeTokenAuthScope>

export type RenounceOwnershipParams = FunctionArguments<typeof functions.renounceOwnership>
export type RenounceOwnershipReturn = FunctionReturn<typeof functions.renounceOwnership>

export type RoyaltyInfoParams = FunctionArguments<typeof functions.royaltyInfo>
export type RoyaltyInfoReturn = FunctionReturn<typeof functions.royaltyInfo>

export type SafeBatchTransferFromParams = FunctionArguments<typeof functions.safeBatchTransferFrom>
export type SafeBatchTransferFromReturn = FunctionReturn<typeof functions.safeBatchTransferFrom>

export type SafeTransferFromParams = FunctionArguments<typeof functions.safeTransferFrom>
export type SafeTransferFromReturn = FunctionReturn<typeof functions.safeTransferFrom>

export type SetAlbumMintConfigurationParams_0 = FunctionArguments<typeof functions['setAlbumMintConfiguration(bytes,bytes,address)']>
export type SetAlbumMintConfigurationReturn_0 = FunctionReturn<typeof functions['setAlbumMintConfiguration(bytes,bytes,address)']>

export type SetAlbumMintConfigurationParams_1 = FunctionArguments<typeof functions['setAlbumMintConfiguration((uint96,address,uint256[]))']>
export type SetAlbumMintConfigurationReturn_1 = FunctionReturn<typeof functions['setAlbumMintConfiguration((uint96,address,uint256[]))']>

export type SetApprovalForAllParams = FunctionArguments<typeof functions.setApprovalForAll>
export type SetApprovalForAllReturn = FunctionReturn<typeof functions.setApprovalForAll>

export type SetContractAuthScopeParams = FunctionArguments<typeof functions.setContractAuthScope>
export type SetContractAuthScopeReturn = FunctionReturn<typeof functions.setContractAuthScope>

export type SetReferralRewardParams_0 = FunctionArguments<typeof functions['setReferralReward(bool)']>
export type SetReferralRewardReturn_0 = FunctionReturn<typeof functions['setReferralReward(bool)']>

export type SetReferralRewardParams_1 = FunctionArguments<typeof functions['setReferralReward(bytes,bytes,address)']>
export type SetReferralRewardReturn_1 = FunctionReturn<typeof functions['setReferralReward(bytes,bytes,address)']>

export type SetTokenAuthScopeParams = FunctionArguments<typeof functions.setTokenAuthScope>
export type SetTokenAuthScopeReturn = FunctionReturn<typeof functions.setTokenAuthScope>

export type SetTokenMintConfigurationParams_0 = FunctionArguments<typeof functions['setTokenMintConfiguration(uint256,(uint96,address))']>
export type SetTokenMintConfigurationReturn_0 = FunctionReturn<typeof functions['setTokenMintConfiguration(uint256,(uint96,address))']>

export type SetTokenMintConfigurationParams_1 = FunctionArguments<typeof functions['setTokenMintConfiguration(bytes,bytes,address)']>
export type SetTokenMintConfigurationReturn_1 = FunctionReturn<typeof functions['setTokenMintConfiguration(bytes,bytes,address)']>

export type SetupTokenParams = FunctionArguments<typeof functions.setupToken>
export type SetupTokenReturn = FunctionReturn<typeof functions.setupToken>

export type SupportsInterfaceParams = FunctionArguments<typeof functions.supportsInterface>
export type SupportsInterfaceReturn = FunctionReturn<typeof functions.supportsInterface>

export type TokenCountParams = FunctionArguments<typeof functions.tokenCount>
export type TokenCountReturn = FunctionReturn<typeof functions.tokenCount>

export type TokenInfoParams = FunctionArguments<typeof functions.tokenInfo>
export type TokenInfoReturn = FunctionReturn<typeof functions.tokenInfo>

export type TokenMintConfigurationParams = FunctionArguments<typeof functions.tokenMintConfiguration>
export type TokenMintConfigurationReturn = FunctionReturn<typeof functions.tokenMintConfiguration>

export type TokenPermissionsParams = FunctionArguments<typeof functions.tokenPermissions>
export type TokenPermissionsReturn = FunctionReturn<typeof functions.tokenPermissions>

export type TokenPriceParams = FunctionArguments<typeof functions.tokenPrice>
export type TokenPriceReturn = FunctionReturn<typeof functions.tokenPrice>

export type TransferOwnershipParams = FunctionArguments<typeof functions.transferOwnership>
export type TransferOwnershipReturn = FunctionReturn<typeof functions.transferOwnership>

export type UpdateContractURIParams = FunctionArguments<typeof functions.updateContractURI>
export type UpdateContractURIReturn = FunctionReturn<typeof functions.updateContractURI>

export type UpdatePayoutAddressForTokenOrAlbumParams_0 = FunctionArguments<typeof functions['updatePayoutAddressForTokenOrAlbum(uint256,address,bool)']>
export type UpdatePayoutAddressForTokenOrAlbumReturn_0 = FunctionReturn<typeof functions['updatePayoutAddressForTokenOrAlbum(uint256,address,bool)']>

export type UpdatePayoutAddressForTokenOrAlbumParams_1 = FunctionArguments<typeof functions['updatePayoutAddressForTokenOrAlbum(bytes,bytes,address)']>
export type UpdatePayoutAddressForTokenOrAlbumReturn_1 = FunctionReturn<typeof functions['updatePayoutAddressForTokenOrAlbum(bytes,bytes,address)']>

export type UpdateTokenURIParams_0 = FunctionArguments<typeof functions['updateTokenURI(uint256,string)']>
export type UpdateTokenURIReturn_0 = FunctionReturn<typeof functions['updateTokenURI(uint256,string)']>

export type UpdateTokenURIParams_1 = FunctionArguments<typeof functions['updateTokenURI(bytes,bytes,address)']>
export type UpdateTokenURIReturn_1 = FunctionReturn<typeof functions['updateTokenURI(bytes,bytes,address)']>

export type UpgradeToAndCallParams = FunctionArguments<typeof functions.upgradeToAndCall>
export type UpgradeToAndCallReturn = FunctionReturn<typeof functions.upgradeToAndCall>

export type UriParams = FunctionArguments<typeof functions.uri>
export type UriReturn = FunctionReturn<typeof functions.uri>

export type WithdrawParams = FunctionArguments<typeof functions.withdraw>
export type WithdrawReturn = FunctionReturn<typeof functions.withdraw>

