import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './OffersV1.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    ExchangeExecuted: new LogEvent<([userA: string, userB: string, a: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint}), b: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint})] & {userA: string, userB: string, a: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint}), b: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint})})>(
        abi, '0x1f432c9454edd444f55492be01e3fa82aa88bfa28e120a039be204253c10c36e'
    ),
    OfferCanceled: new LogEvent<([tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})] & {tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})})>(
        abi, '0xcb93d56cb08ecaf9e15d6148b9ed9c4eddcc476cc2ecf8068c32ec1c408443d8'
    ),
    OfferCreated: new LogEvent<([tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})] & {tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})})>(
        abi, '0x934b27a1f1b0d83e3e6ed7ecfbec90d5ab9e42ebe9c32a3d03f448305aef6eab'
    ),
    OfferFilled: new LogEvent<([tokenContract: string, tokenId: bigint, id: bigint, taker: string, finder: string, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})] & {tokenContract: string, tokenId: bigint, id: bigint, taker: string, finder: string, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})})>(
        abi, '0x8d496f5c680daaaf5bdacfec3235619ed8eb52d6c31419098dfb83010f37ca22'
    ),
    OfferUpdated: new LogEvent<([tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})] & {tokenContract: string, tokenId: bigint, id: bigint, offer: ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})})>(
        abi, '0x78b8e43aa2037c628f2647707ac279be38396d24a1c5084977dd3ee0fc6c0e00'
    ),
    RoyaltyPayout: new LogEvent<([tokenContract: string, tokenId: bigint, recipient: string, amount: bigint] & {tokenContract: string, tokenId: bigint, recipient: string, amount: bigint})>(
        abi, '0x866e6ef8682ddf5f1025e64dfdb45527077f7be70fa9ef680b7ffd8cf4ab9c50'
    ),
}

export const functions = {
    _handleRoyaltyEnginePayout: new Func<[_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string], {_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string}, bigint>(
        abi, '0x9128c22c'
    ),
    cancelOffer: new Func<[_tokenContract: string, _tokenId: bigint, _offerId: bigint], {_tokenContract: string, _tokenId: bigint, _offerId: bigint}, []>(
        abi, '0x0e030d6a'
    ),
    createOffer: new Func<[_tokenContract: string, _tokenId: bigint, _currency: string, _amount: bigint, _findersFeeBps: number], {_tokenContract: string, _tokenId: bigint, _currency: string, _amount: bigint, _findersFeeBps: number}, bigint>(
        abi, '0x7157fe1d'
    ),
    erc20TransferHelper: new Func<[], {}, string>(
        abi, '0x8f9d3251'
    ),
    erc721TransferHelper: new Func<[], {}, string>(
        abi, '0xf7cd1d9b'
    ),
    fillOffer: new Func<[_tokenContract: string, _tokenId: bigint, _offerId: bigint, _currency: string, _amount: bigint, _finder: string], {_tokenContract: string, _tokenId: bigint, _offerId: bigint, _currency: string, _amount: bigint, _finder: string}, []>(
        abi, '0x96bd5a88'
    ),
    name: new Func<[], {}, string>(
        abi, '0x06fdde03'
    ),
    offerCount: new Func<[], {}, bigint>(
        abi, '0x1115c24d'
    ),
    offers: new Func<[_: string, _: bigint, _: bigint], {}, ([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})>(
        abi, '0xe3b43677'
    ),
    offersForNFT: new Func<[_: string, _: bigint, _: bigint], {}, bigint>(
        abi, '0xebe46344'
    ),
    registrar: new Func<[], {}, string>(
        abi, '0x2b20e397'
    ),
    setOfferAmount: new Func<[_tokenContract: string, _tokenId: bigint, _offerId: bigint, _currency: string, _amount: bigint], {_tokenContract: string, _tokenId: bigint, _offerId: bigint, _currency: string, _amount: bigint}, []>(
        abi, '0x54242338'
    ),
    setRoyaltyEngineAddress: new Func<[_royaltyEngine: string], {_royaltyEngine: string}, []>(
        abi, '0xb249bb30'
    ),
}

export class Contract extends ContractBase {

    erc20TransferHelper(): Promise<string> {
        return this.eth_call(functions.erc20TransferHelper, [])
    }

    erc721TransferHelper(): Promise<string> {
        return this.eth_call(functions.erc721TransferHelper, [])
    }

    name(): Promise<string> {
        return this.eth_call(functions.name, [])
    }

    offerCount(): Promise<bigint> {
        return this.eth_call(functions.offerCount, [])
    }

    offers(arg0: string, arg1: bigint, arg2: bigint): Promise<([maker: string, currency: string, findersFeeBps: number, amount: bigint] & {maker: string, currency: string, findersFeeBps: number, amount: bigint})> {
        return this.eth_call(functions.offers, [arg0, arg1, arg2])
    }

    offersForNFT(arg0: string, arg1: bigint, arg2: bigint): Promise<bigint> {
        return this.eth_call(functions.offersForNFT, [arg0, arg1, arg2])
    }

    registrar(): Promise<string> {
        return this.eth_call(functions.registrar, [])
    }
}
