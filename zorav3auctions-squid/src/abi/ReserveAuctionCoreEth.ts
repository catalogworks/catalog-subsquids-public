import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './ReserveAuctionCoreEth.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    AuctionBid: new LogEvent<([tokenContract: string, tokenId: bigint, firstBid: boolean, extended: boolean, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})] & {tokenContract: string, tokenId: bigint, firstBid: boolean, extended: boolean, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})})>(
        abi, '0x0a3da7cd15c46d5cafa4dd84d39231172bb1e7822cacea75610917733a77dcc3'
    ),
    AuctionCanceled: new LogEvent<([tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})] & {tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})})>(
        abi, '0x03a68264db4df5c4ee072ef5ddf1c65b80a3d96e54c2082d5dbbfa479b4b159a'
    ),
    AuctionCreated: new LogEvent<([tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})] & {tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})})>(
        abi, '0x121f6d6881cb1dd3914c0234659abdd33704f600899be3db716f88f44a22eb71'
    ),
    AuctionEnded: new LogEvent<([tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})] & {tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})})>(
        abi, '0xde4690ca69ca2f9bab030a05a3072d626b0692c7020c1ef534aa3cc140fb1ff5'
    ),
    AuctionReservePriceUpdated: new LogEvent<([tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})] & {tokenContract: string, tokenId: bigint, auction: ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})})>(
        abi, '0x340f8e02bf825f1f02f5409eb2c69a09374d9063b8a3297579b69c9b3643f961'
    ),
    RoyaltyPayout: new LogEvent<([tokenContract: string, tokenId: bigint, recipient: string, amount: bigint] & {tokenContract: string, tokenId: bigint, recipient: string, amount: bigint})>(
        abi, '0x866e6ef8682ddf5f1025e64dfdb45527077f7be70fa9ef680b7ffd8cf4ab9c50'
    ),
}

export const functions = {
    _handleRoyaltyEnginePayout: new Func<[_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string], {_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string}, bigint>(
        abi, '0x9128c22c'
    ),
    auctionForNFT: new Func<[_: string, _: bigint], {}, ([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})>(
        abi, '0xa90832a1'
    ),
    cancelAuction: new Func<[_tokenContract: string, _tokenId: bigint], {_tokenContract: string, _tokenId: bigint}, []>(
        abi, '0x859b97fe'
    ),
    createAuction: new Func<[_tokenContract: string, _tokenId: bigint, _duration: bigint, _reservePrice: bigint, _sellerFundsRecipient: string, _startTime: bigint], {_tokenContract: string, _tokenId: bigint, _duration: bigint, _reservePrice: bigint, _sellerFundsRecipient: string, _startTime: bigint}, []>(
        abi, '0x06fdd531'
    ),
    createBid: new Func<[_tokenContract: string, _tokenId: bigint], {_tokenContract: string, _tokenId: bigint}, []>(
        abi, '0x70a7eba9'
    ),
    erc721TransferHelper: new Func<[], {}, string>(
        abi, '0xf7cd1d9b'
    ),
    name: new Func<[], {}, string>(
        abi, '0x06fdde03'
    ),
    registrar: new Func<[], {}, string>(
        abi, '0x2b20e397'
    ),
    setAuctionReservePrice: new Func<[_tokenContract: string, _tokenId: bigint, _reservePrice: bigint], {_tokenContract: string, _tokenId: bigint, _reservePrice: bigint}, []>(
        abi, '0xcbe98dba'
    ),
    setRoyaltyEngineAddress: new Func<[_royaltyEngine: string], {_royaltyEngine: string}, []>(
        abi, '0xb249bb30'
    ),
    settleAuction: new Func<[_tokenContract: string, _tokenId: bigint], {_tokenContract: string, _tokenId: bigint}, []>(
        abi, '0x5138b08c'
    ),
    supportsInterface: new Func<[_interfaceId: string], {_interfaceId: string}, boolean>(
        abi, '0x01ffc9a7'
    ),
}

export class Contract extends ContractBase {

    auctionForNFT(arg0: string, arg1: bigint): Promise<([seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number] & {seller: string, reservePrice: bigint, sellerFundsRecipient: string, highestBid: bigint, highestBidder: string, duration: number, startTime: number, firstBidTime: number})> {
        return this.eth_call(functions.auctionForNFT, [arg0, arg1])
    }

    erc721TransferHelper(): Promise<string> {
        return this.eth_call(functions.erc721TransferHelper, [])
    }

    name(): Promise<string> {
        return this.eth_call(functions.name, [])
    }

    registrar(): Promise<string> {
        return this.eth_call(functions.registrar, [])
    }

    supportsInterface(_interfaceId: string): Promise<boolean> {
        return this.eth_call(functions.supportsInterface, [_interfaceId])
    }
}
