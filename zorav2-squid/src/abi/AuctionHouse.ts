import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './AuctionHouse.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    AuctionApprovalUpdated: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, approved: boolean] & {auctionId: bigint, tokenId: bigint, tokenContract: string, approved: boolean})>(
        abi, '0xec35d321ab4972475f131e184c0c0fe52c5a58a29d74f7db2969af2f6dd93a1f'
    ),
    AuctionBid: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, sender: string, value: bigint, firstBid: boolean, extended: boolean] & {auctionId: bigint, tokenId: bigint, tokenContract: string, sender: string, value: bigint, firstBid: boolean, extended: boolean})>(
        abi, '0xda6b779568630ce5e5658b317174df474d5b335541ed9471bd8424a017f3be6d'
    ),
    AuctionCanceled: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, tokenOwner: string] & {auctionId: bigint, tokenId: bigint, tokenContract: string, tokenOwner: string})>(
        abi, '0x6091afcbe8514686c43b167ca4f1b03e24446d29d8490d496e438f8a2c763439'
    ),
    AuctionCreated: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, duration: bigint, reservePrice: bigint, tokenOwner: string, curator: string, curatorFeePercentage: number, auctionCurrency: string] & {auctionId: bigint, tokenId: bigint, tokenContract: string, duration: bigint, reservePrice: bigint, tokenOwner: string, curator: string, curatorFeePercentage: number, auctionCurrency: string})>(
        abi, '0x38c0b9047bd28fac9f420b967f6caf4a6260ba09d18940a9a502578a480c0900'
    ),
    AuctionDurationExtended: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, duration: bigint] & {auctionId: bigint, tokenId: bigint, tokenContract: string, duration: bigint})>(
        abi, '0x55cf2b31608fbe49fa31cd0285b6b6cce46f56d26c8c59980a2af5a0ffbdd5db'
    ),
    AuctionEnded: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, tokenOwner: string, curator: string, winner: string, amount: bigint, curatorFee: bigint, auctionCurrency: string] & {auctionId: bigint, tokenId: bigint, tokenContract: string, tokenOwner: string, curator: string, winner: string, amount: bigint, curatorFee: bigint, auctionCurrency: string})>(
        abi, '0x4f35fb3ea0081b3ccbe8df613cab0f9e1694d50a025e0aa09b88a86a3d07c2de'
    ),
    AuctionReservePriceUpdated: new LogEvent<([auctionId: bigint, tokenId: bigint, tokenContract: string, reservePrice: bigint] & {auctionId: bigint, tokenId: bigint, tokenContract: string, reservePrice: bigint})>(
        abi, '0x01e6a465ec1edd582d333147c7b7edf5998164f2cf2269dcb9c93d46c67bd317'
    ),
}

export const functions = {
    auctions: new Func<[_: bigint], {}, ([tokenId: bigint, tokenContract: string, approved: boolean, amount: bigint, duration: bigint, firstBidTime: bigint, reservePrice: bigint, curatorFeePercentage: number, tokenOwner: string, bidder: string, curator: string, auctionCurrency: string] & {tokenId: bigint, tokenContract: string, approved: boolean, amount: bigint, duration: bigint, firstBidTime: bigint, reservePrice: bigint, curatorFeePercentage: number, tokenOwner: string, bidder: string, curator: string, auctionCurrency: string})>(
        abi, '0x571a26a0'
    ),
    cancelAuction: new Func<[auctionId: bigint], {auctionId: bigint}, []>(
        abi, '0x96b5a755'
    ),
    createAuction: new Func<[tokenId: bigint, tokenContract: string, duration: bigint, reservePrice: bigint, curator: string, curatorFeePercentage: number, auctionCurrency: string], {tokenId: bigint, tokenContract: string, duration: bigint, reservePrice: bigint, curator: string, curatorFeePercentage: number, auctionCurrency: string}, bigint>(
        abi, '0x75e9249f'
    ),
    createBid: new Func<[auctionId: bigint, amount: bigint], {auctionId: bigint, amount: bigint}, []>(
        abi, '0xb7751c71'
    ),
    endAuction: new Func<[auctionId: bigint], {auctionId: bigint}, []>(
        abi, '0xb9a2de3a'
    ),
    minBidIncrementPercentage: new Func<[], {}, number>(
        abi, '0xb296024d'
    ),
    setAuctionApproval: new Func<[auctionId: bigint, approved: boolean], {auctionId: bigint, approved: boolean}, []>(
        abi, '0x973ddb4a'
    ),
    setAuctionReservePrice: new Func<[auctionId: bigint, reservePrice: bigint], {auctionId: bigint, reservePrice: bigint}, []>(
        abi, '0x6f8a41e1'
    ),
    timeBuffer: new Func<[], {}, bigint>(
        abi, '0xec91f2a4'
    ),
    wethAddress: new Func<[], {}, string>(
        abi, '0x4f0e0ef3'
    ),
    zora: new Func<[], {}, string>(
        abi, '0x166f46a7'
    ),
}

export class Contract extends ContractBase {

    auctions(arg0: bigint): Promise<([tokenId: bigint, tokenContract: string, approved: boolean, amount: bigint, duration: bigint, firstBidTime: bigint, reservePrice: bigint, curatorFeePercentage: number, tokenOwner: string, bidder: string, curator: string, auctionCurrency: string] & {tokenId: bigint, tokenContract: string, approved: boolean, amount: bigint, duration: bigint, firstBidTime: bigint, reservePrice: bigint, curatorFeePercentage: number, tokenOwner: string, bidder: string, curator: string, auctionCurrency: string})> {
        return this.eth_call(functions.auctions, [arg0])
    }

    minBidIncrementPercentage(): Promise<number> {
        return this.eth_call(functions.minBidIncrementPercentage, [])
    }

    timeBuffer(): Promise<bigint> {
        return this.eth_call(functions.timeBuffer, [])
    }

    wethAddress(): Promise<string> {
        return this.eth_call(functions.wethAddress, [])
    }

    zora(): Promise<string> {
        return this.eth_call(functions.zora, [])
    }
}
