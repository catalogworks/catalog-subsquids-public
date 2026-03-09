import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './Media.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    Approval: new LogEvent<([owner: string, approved: string, tokenId: bigint] & {owner: string, approved: string, tokenId: bigint})>(
        abi, '0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925'
    ),
    ApprovalForAll: new LogEvent<([owner: string, operator: string, approved: boolean] & {owner: string, operator: string, approved: boolean})>(
        abi, '0x17307eab39ab6107e8899845ad3d59bd9653f200f220920489ca2b5937696c31'
    ),
    TokenMetadataURIUpdated: new LogEvent<([_tokenId: bigint, owner: string, _uri: string] & {_tokenId: bigint, owner: string, _uri: string})>(
        abi, '0xe3df41127db820c79e5b8d541a63e40e3e97b9af96f7a50bded13091b70df9ae'
    ),
    TokenURIUpdated: new LogEvent<([_tokenId: bigint, owner: string, _uri: string] & {_tokenId: bigint, owner: string, _uri: string})>(
        abi, '0x702fe2dc2dc0f68023540aa4a1e11811c0f29112f6ebf01e61b90538e4f29810'
    ),
    Transfer: new LogEvent<([from: string, to: string, tokenId: bigint] & {from: string, to: string, tokenId: bigint})>(
        abi, '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef'
    ),
}

export const functions = {
    MINT_WITH_SIG_TYPEHASH: new Func<[], {}, string>(
        abi, '0xde5236fb'
    ),
    PERMIT_TYPEHASH: new Func<[], {}, string>(
        abi, '0x30adf81f'
    ),
    acceptBid: new Func<[tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})], {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})}, []>(
        abi, '0xba339399'
    ),
    approve: new Func<[to: string, tokenId: bigint], {to: string, tokenId: bigint}, []>(
        abi, '0x095ea7b3'
    ),
    auctionTransfer: new Func<[tokenId: bigint, recipient: string], {tokenId: bigint, recipient: string}, []>(
        abi, '0xf6b630f0'
    ),
    balanceOf: new Func<[owner: string], {owner: string}, bigint>(
        abi, '0x70a08231'
    ),
    baseURI: new Func<[], {}, string>(
        abi, '0x6c0360eb'
    ),
    burn: new Func<[tokenId: bigint], {tokenId: bigint}, []>(
        abi, '0x42966c68'
    ),
    getApproved: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0x081812fc'
    ),
    isApprovedForAll: new Func<[owner: string, operator: string], {owner: string, operator: string}, boolean>(
        abi, '0xe985e9c5'
    ),
    marketContract: new Func<[], {}, string>(
        abi, '0xa1794bcd'
    ),
    mint: new Func<[data: ([tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string] & {tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string}), bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})], {data: ([tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string] & {tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string}), bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})}, []>(
        abi, '0x2cca3237'
    ),
    mintWithSig: new Func<[creator: string, data: ([tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string] & {tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string}), bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})}), sig: ([deadline: bigint, v: number, r: string, s: string] & {deadline: bigint, v: number, r: string, s: string})], {creator: string, data: ([tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string] & {tokenURI: string, metadataURI: string, contentHash: string, metadataHash: string}), bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})}), sig: ([deadline: bigint, v: number, r: string, s: string] & {deadline: bigint, v: number, r: string, s: string})}, []>(
        abi, '0x7a7a1202'
    ),
    mintWithSigNonces: new Func<[_: string], {}, bigint>(
        abi, '0x0bcd899b'
    ),
    name: new Func<[], {}, string>(
        abi, '0x06fdde03'
    ),
    ownerOf: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0x6352211e'
    ),
    permit: new Func<[spender: string, tokenId: bigint, sig: ([deadline: bigint, v: number, r: string, s: string] & {deadline: bigint, v: number, r: string, s: string})], {spender: string, tokenId: bigint, sig: ([deadline: bigint, v: number, r: string, s: string] & {deadline: bigint, v: number, r: string, s: string})}, []>(
        abi, '0x0e2a1778'
    ),
    permitNonces: new Func<[_: string, _: bigint], {}, bigint>(
        abi, '0xf8ccd5de'
    ),
    previousTokenOwners: new Func<[_: bigint], {}, string>(
        abi, '0x9d8e7260'
    ),
    removeAsk: new Func<[tokenId: bigint], {tokenId: bigint}, []>(
        abi, '0x28220f35'
    ),
    removeBid: new Func<[tokenId: bigint], {tokenId: bigint}, []>(
        abi, '0xb320f459'
    ),
    revokeApproval: new Func<[tokenId: bigint], {tokenId: bigint}, []>(
        abi, '0xb1e130fc'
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
    setAsk: new Func<[tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})], {tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})}, []>(
        abi, '0x62f24b70'
    ),
    setBid: new Func<[tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})], {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})}, []>(
        abi, '0x5bf62422'
    ),
    supportsInterface: new Func<[interfaceId: string], {interfaceId: string}, boolean>(
        abi, '0x01ffc9a7'
    ),
    symbol: new Func<[], {}, string>(
        abi, '0x95d89b41'
    ),
    tokenByIndex: new Func<[index: bigint], {index: bigint}, bigint>(
        abi, '0x4f6ccce7'
    ),
    tokenContentHashes: new Func<[_: bigint], {}, string>(
        abi, '0xfad32197'
    ),
    tokenCreators: new Func<[_: bigint], {}, string>(
        abi, '0xe0fd045f'
    ),
    tokenMetadataHashes: new Func<[_: bigint], {}, string>(
        abi, '0x01ddc3b5'
    ),
    tokenMetadataURI: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0x157c3df9'
    ),
    tokenOfOwnerByIndex: new Func<[owner: string, index: bigint], {owner: string, index: bigint}, bigint>(
        abi, '0x2f745c59'
    ),
    tokenURI: new Func<[tokenId: bigint], {tokenId: bigint}, string>(
        abi, '0xc87b56dd'
    ),
    totalSupply: new Func<[], {}, bigint>(
        abi, '0x18160ddd'
    ),
    transferFrom: new Func<[from: string, to: string, tokenId: bigint], {from: string, to: string, tokenId: bigint}, []>(
        abi, '0x23b872dd'
    ),
    updateTokenMetadataURI: new Func<[tokenId: bigint, metadataURI: string], {tokenId: bigint, metadataURI: string}, []>(
        abi, '0x75682e79'
    ),
    updateTokenURI: new Func<[tokenId: bigint, tokenURI: string], {tokenId: bigint, tokenURI: string}, []>(
        abi, '0x18e97fd1'
    ),
}

export class Contract extends ContractBase {

    MINT_WITH_SIG_TYPEHASH(): Promise<string> {
        return this.eth_call(functions.MINT_WITH_SIG_TYPEHASH, [])
    }

    PERMIT_TYPEHASH(): Promise<string> {
        return this.eth_call(functions.PERMIT_TYPEHASH, [])
    }

    balanceOf(owner: string): Promise<bigint> {
        return this.eth_call(functions.balanceOf, [owner])
    }

    baseURI(): Promise<string> {
        return this.eth_call(functions.baseURI, [])
    }

    getApproved(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.getApproved, [tokenId])
    }

    isApprovedForAll(owner: string, operator: string): Promise<boolean> {
        return this.eth_call(functions.isApprovedForAll, [owner, operator])
    }

    marketContract(): Promise<string> {
        return this.eth_call(functions.marketContract, [])
    }

    mintWithSigNonces(arg0: string): Promise<bigint> {
        return this.eth_call(functions.mintWithSigNonces, [arg0])
    }

    name(): Promise<string> {
        return this.eth_call(functions.name, [])
    }

    ownerOf(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.ownerOf, [tokenId])
    }

    permitNonces(arg0: string, arg1: bigint): Promise<bigint> {
        return this.eth_call(functions.permitNonces, [arg0, arg1])
    }

    previousTokenOwners(arg0: bigint): Promise<string> {
        return this.eth_call(functions.previousTokenOwners, [arg0])
    }

    supportsInterface(interfaceId: string): Promise<boolean> {
        return this.eth_call(functions.supportsInterface, [interfaceId])
    }

    symbol(): Promise<string> {
        return this.eth_call(functions.symbol, [])
    }

    tokenByIndex(index: bigint): Promise<bigint> {
        return this.eth_call(functions.tokenByIndex, [index])
    }

    tokenContentHashes(arg0: bigint): Promise<string> {
        return this.eth_call(functions.tokenContentHashes, [arg0])
    }

    tokenCreators(arg0: bigint): Promise<string> {
        return this.eth_call(functions.tokenCreators, [arg0])
    }

    tokenMetadataHashes(arg0: bigint): Promise<string> {
        return this.eth_call(functions.tokenMetadataHashes, [arg0])
    }

    tokenMetadataURI(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.tokenMetadataURI, [tokenId])
    }

    tokenOfOwnerByIndex(owner: string, index: bigint): Promise<bigint> {
        return this.eth_call(functions.tokenOfOwnerByIndex, [owner, index])
    }

    tokenURI(tokenId: bigint): Promise<string> {
        return this.eth_call(functions.tokenURI, [tokenId])
    }

    totalSupply(): Promise<bigint> {
        return this.eth_call(functions.totalSupply, [])
    }
}
