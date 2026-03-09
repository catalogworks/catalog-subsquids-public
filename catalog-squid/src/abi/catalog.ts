import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './catalog.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    AdminChanged: new LogEvent<([previousAdmin: string, newAdmin: string] & {previousAdmin: string, newAdmin: string})>(
        abi, '0x7e644d79422f17c01e4894b5f4f588d331ebfa28653d42ae832dc59e38c9798f'
    ),
    BeaconUpgraded: new LogEvent<([beacon: string] & {beacon: string})>(
        abi, '0x1cf3b03a6cf19fa2baba4df148e9dcabedea7f8a5c07840e207e5c089be95d3e'
    ),
    Upgraded: new LogEvent<([implementation: string] & {implementation: string})>(
        abi, '0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b'
    ),
    Approval: new LogEvent<([owner: string, approved: string, tokenId: bigint] & {owner: string, approved: string, tokenId: bigint})>(
        abi, '0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925'
    ),
    ApprovalForAll: new LogEvent<([owner: string, operator: string, approved: boolean] & {owner: string, operator: string, approved: boolean})>(
        abi, '0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31'
    ),
    ContentUpdated: new LogEvent<([tokenId: bigint, contentHash: string, contentURI: string] & {tokenId: bigint, contentHash: string, contentURI: string})>(
        abi, '0x0d555bd4628e8349ca5d17ca332d615c92b84cd24ab943921e8abcf6ae22c98b'
    ),
    CreatorUpdated: new LogEvent<([tokenId: bigint, creator: string] & {tokenId: bigint, creator: string})>(
        abi, '0xc0186d9ba7364ebd80a7010121367f481af81e1028bf368b2172fedf2c6fc7de'
    ),
    MerkleRootUpdated: new LogEvent<([merkleRoot: string] & {merkleRoot: string})>(
        abi, '0x90004c04698bc3322499a575ed3752dd4abf33e0a7294c06a787a0fe01bea941'
    ),
    MetadataUpdated: new LogEvent<([tokenId: bigint, metadataURI: string] & {tokenId: bigint, metadataURI: string})>(
        abi, '0x459157ba24c7ab9878b165ef465fa6ae2ab42bcd8445f576be378768b0c47309'
    ),
    OwnershipTransferred: new LogEvent<([previousOwner: string, newOwner: string] & {previousOwner: string, newOwner: string})>(
        abi, '0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0'
    ),
    RoyaltyUpdated: new LogEvent<([tokenId: bigint, payoutAddress: string] & {tokenId: bigint, payoutAddress: string})>(
        abi, '0x13ceafb5e8ec39102bd452913a5c00a05f3b060d636d3a567c1c80e8b4321fe7'
    ),
    Transfer: new LogEvent<([from: string, to: string, tokenId: bigint] & {from: string, to: string, tokenId: bigint})>(
        abi, '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'
    ),
}

export const functions = {
    approve: new Func<[to: string, tokenId: bigint], {to: string, tokenId: bigint}, []>(
        abi, '0x095ea7b3'
    ),
    balanceOf: new Func<[owner: string], {owner: string}, bigint>(
        abi, '0x70a08231'
    ),
    burn: new Func<[_tokenId: bigint], {_tokenId: bigint}, []>(
        abi, '0x42966c68'
    ),
    creator: new Func<[_tokenId: bigint], {_tokenId: bigint}, string>(
        abi, '0x510b5158'
    ),
    getApproved: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0x081812fc'
    ),
    initialize: new Func<[_name: string, _symbol: string], {_name: string, _symbol: string}, []>(
        abi, '0x4cd88b76'
    ),
    isApprovedForAll: new Func<[owner: string, operator: string], {owner: string, operator: string}, boolean>(
        abi, '0xe985e9c5'
    ),
    merkleRoot: new Func<[], {}, string>(
        abi, '0x2eb4a7ab'
    ),
    mint: new Func<[_data: ([metadataURI: string, creator: string, royaltyPayout: string, royaltyBPS: number] & {metadataURI: string, creator: string, royaltyPayout: string, royaltyBPS: number}), _content: ([contentURI: string, contentHash: string] & {contentURI: string, contentHash: string}), _proof: Array<string>], {_data: ([metadataURI: string, creator: string, royaltyPayout: string, royaltyBPS: number] & {metadataURI: string, creator: string, royaltyPayout: string, royaltyBPS: number}), _content: ([contentURI: string, contentHash: string] & {contentURI: string, contentHash: string}), _proof: Array<string>}, bigint>(
        abi, '0xfb339e4c'
    ),
    name: new Func<[], {}, string>(
        abi, '0x06fdde03'
    ),
    owner: new Func<[], {}, string>(
        abi, '0x8da5cb5b'
    ),
    ownerOf: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0x6352211e'
    ),
    renounceOwnership: new Func<[], {}, []>(
        abi, '0x715018a6'
    ),
    royaltyInfo: new Func<[_tokenId: bigint, _salePrice: bigint], {_tokenId: bigint, _salePrice: bigint}, ([receiver: string, royaltyAmount: bigint] & {receiver: string, royaltyAmount: bigint})>(
        abi, '0x2a55205a'
    ),
    royaltyPayoutAddress: new Func<[_tokenId: bigint], {_tokenId: bigint}, string>(
        abi, '0xfbd8d283'
    ),
    'safeTransferFrom(address,address,uint256)': new Func<[from: string, to: string, tokenId: bigint], {from: string, to: string, tokenId: bigint}, []>(
        abi, '0x42842e0e'
    ),
    'safeTransferFrom(address,address,uint256,bytes)': new Func<[from: string, to: string, tokenId: bigint, _data: string], {from: string, to: string, tokenId: bigint, _data: string}, []>(
        abi, '0xb88d4fde'
    ),
    setApprovalForAll: new Func<[operator: string, approved: boolean], {operator: string, approved: boolean}, []>(
        abi, '0xa22cb465'
    ),
    supportsInterface: new Func<[interfaceId: string], {interfaceId: string}, boolean>(
        abi, '0x01ffc9a7'
    ),
    symbol: new Func<[], {}, string>(
        abi, '0x95d89b41'
    ),
    tokenURI: new Func<[_tokenId: bigint], {_tokenId: bigint}, string>(
        abi, '0xc87b56dd'
    ),
    transferFrom: new Func<[from: string, to: string, tokenId: bigint], {from: string, to: string, tokenId: bigint}, []>(
        abi, '0x23b872dd'
    ),
    transferOwnership: new Func<[newOwner: string], {newOwner: string}, []>(
        abi, '0xf2fde38b'
    ),
    updateContentURI: new Func<[_tokenId: bigint, _content: ([contentURI: string, contentHash: string] & {contentURI: string, contentHash: string})], {_tokenId: bigint, _content: ([contentURI: string, contentHash: string] & {contentURI: string, contentHash: string})}, []>(
        abi, '0x7f9c8413'
    ),
    updateCreator: new Func<[_tokenId: bigint, _creator: string], {_tokenId: bigint, _creator: string}, []>(
        abi, '0xf8361bab'
    ),
    updateMetadataURI: new Func<[_tokenId: bigint, _metadataURI: string], {_tokenId: bigint, _metadataURI: string}, []>(
        abi, '0x8fe86b3f'
    ),
    updateRoot: new Func<[_newRoot: string], {_newRoot: string}, []>(
        abi, '0x21ff9970'
    ),
    updateRoyaltyInfo: new Func<[_tokenId: bigint, _royaltyPayoutAddress: string], {_tokenId: bigint, _royaltyPayoutAddress: string}, []>(
        abi, '0x669d311c'
    ),
    upgradeTo: new Func<[newImplementation: string], {newImplementation: string}, []>(
        abi, '0x3659cfe6'
    ),
    upgradeToAndCall: new Func<[newImplementation: string, data: string], {newImplementation: string, data: string}, []>(
        abi, '0x4f1ef286'
    ),
}

export class Contract extends ContractBase {

    balanceOf(owner: string): Promise<bigint> {
        return this.eth_call(functions.balanceOf, [owner])
    }

    creator(_tokenId: bigint): Promise<string> {
        return this.eth_call(functions.creator, [_tokenId])
    }

    getApproved(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.getApproved, [tokenId])
    }

    isApprovedForAll(owner: string, operator: string): Promise<boolean> {
        return this.eth_call(functions.isApprovedForAll, [owner, operator])
    }

    merkleRoot(): Promise<string> {
        return this.eth_call(functions.merkleRoot, [])
    }

    name(): Promise<string> {
        return this.eth_call(functions.name, [])
    }

    owner(): Promise<string> {
        return this.eth_call(functions.owner, [])
    }

    ownerOf(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.ownerOf, [tokenId])
    }

    royaltyInfo(_tokenId: bigint, _salePrice: bigint): Promise<([receiver: string, royaltyAmount: bigint] & {receiver: string, royaltyAmount: bigint})> {
        return this.eth_call(functions.royaltyInfo, [_tokenId, _salePrice])
    }

    royaltyPayoutAddress(_tokenId: bigint): Promise<string> {
        return this.eth_call(functions.royaltyPayoutAddress, [_tokenId])
    }

    supportsInterface(interfaceId: string): Promise<boolean> {
        return this.eth_call(functions.supportsInterface, [interfaceId])
    }

    symbol(): Promise<string> {
        return this.eth_call(functions.symbol, [])
    }

    tokenURI(_tokenId: bigint): Promise<string> {
        return this.eth_call(functions.tokenURI, [_tokenId])
    }
}
