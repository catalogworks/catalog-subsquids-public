import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './Market.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    AskCreated: new LogEvent<([tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})] & {tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})})>(
        abi, '0xf7347cb9e91d8cbe995b51920ba5f92cbf84a9e09cbed3cd7a739fef4d1d07cf'
    ),
    AskRemoved: new LogEvent<([tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})] & {tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})})>(
        abi, '0xbf58f6d6c7d7c6efc69e7444efa93ed26d7cdc0e82e12a37df96f36a367561df'
    ),
    BidCreated: new LogEvent<([tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})] & {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})})>(
        abi, '0x327bc9021bfbee403a11b13dd6c819999006aff090cc129f07e9f2840af38dd5'
    ),
    BidFinalized: new LogEvent<([tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})] & {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})})>(
        abi, '0xb6ef177c7a6f32b283a49b5e0463a39240cdaa278028dfb219480d050e8ee54c'
    ),
    BidRemoved: new LogEvent<([tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})] & {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})})>(
        abi, '0xcbebd567b8a5c57f63ec61dc46746aab28daff6bdd1f4a6a0a305c17fa5465c9'
    ),
    BidShareUpdated: new LogEvent<([tokenId: bigint, bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})] & {tokenId: bigint, bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})})>(
        abi, '0xdb88d4e96cb8697aaee5e575ee5f460817709a1dfcfbf7ba15192e90b5c86f9f'
    ),
}

export const functions = {
    acceptBid: new Func<[tokenId: bigint, expectedBid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})], {tokenId: bigint, expectedBid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})}, []>(
        abi, '0xba339399'
    ),
    bidForTokenBidder: new Func<[tokenId: bigint, bidder: string], {tokenId: bigint, bidder: string}, ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})>(
        abi, '0xad827dc4'
    ),
    bidSharesForToken: new Func<[tokenId: bigint], {tokenId: bigint}, ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})>(
        abi, '0xf9ce0582'
    ),
    configure: new Func<[mediaContractAddress: string], {mediaContractAddress: string}, []>(
        abi, '0x75cb2672'
    ),
    currentAskForToken: new Func<[tokenId: bigint], {tokenId: bigint}, ([amount: bigint, currency: string] & {amount: bigint, currency: string})>(
        abi, '0x578064f6'
    ),
    isValidBid: new Func<[tokenId: bigint, bidAmount: bigint], {tokenId: bigint, bidAmount: bigint}, boolean>(
        abi, '0x02e8fe13'
    ),
    isValidBidShares: new Func<[bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})], {bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})}, boolean>(
        abi, '0x360636eb'
    ),
    mediaContract: new Func<[], {}, string>(
        abi, '0x4e21f9c0'
    ),
    removeAsk: new Func<[tokenId: bigint], {tokenId: bigint}, []>(
        abi, '0x28220f35'
    ),
    removeBid: new Func<[tokenId: bigint, bidder: string], {tokenId: bigint, bidder: string}, []>(
        abi, '0x776a0835'
    ),
    setAsk: new Func<[tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})], {tokenId: bigint, ask: ([amount: bigint, currency: string] & {amount: bigint, currency: string})}, []>(
        abi, '0x62f24b70'
    ),
    setBid: new Func<[tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})}), spender: string], {tokenId: bigint, bid: ([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})}), spender: string}, []>(
        abi, '0xbdb58698'
    ),
    setBidShares: new Func<[tokenId: bigint, bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})], {tokenId: bigint, bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})}, []>(
        abi, '0xeb55683a'
    ),
    splitShare: new Func<[sharePercentage: ([value: bigint] & {value: bigint}), amount: bigint], {sharePercentage: ([value: bigint] & {value: bigint}), amount: bigint}, bigint>(
        abi, '0xb920c123'
    ),
}

export class Contract extends ContractBase {

    bidForTokenBidder(tokenId: bigint, bidder: string): Promise<([amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})] & {amount: bigint, currency: string, bidder: string, recipient: string, sellOnShare: ([value: bigint] & {value: bigint})})> {
        return this.eth_call(functions.bidForTokenBidder, [tokenId, bidder])
    }

    bidSharesForToken(tokenId: bigint): Promise<([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})> {
        return this.eth_call(functions.bidSharesForToken, [tokenId])
    }

    currentAskForToken(tokenId: bigint): Promise<([amount: bigint, currency: string] & {amount: bigint, currency: string})> {
        return this.eth_call(functions.currentAskForToken, [tokenId])
    }

    isValidBid(tokenId: bigint, bidAmount: bigint): Promise<boolean> {
        return this.eth_call(functions.isValidBid, [tokenId, bidAmount])
    }

    isValidBidShares(bidShares: ([prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})] & {prevOwner: ([value: bigint] & {value: bigint}), creator: ([value: bigint] & {value: bigint}), owner: ([value: bigint] & {value: bigint})})): Promise<boolean> {
        return this.eth_call(functions.isValidBidShares, [bidShares])
    }

    mediaContract(): Promise<string> {
        return this.eth_call(functions.mediaContract, [])
    }

    splitShare(sharePercentage: ([value: bigint] & {value: bigint}), amount: bigint): Promise<bigint> {
        return this.eth_call(functions.splitShare, [sharePercentage, amount])
    }
}
