import * as ethers from 'ethers'
import {LogEvent, Func, ContractBase} from './abi.support'
import {ABI_JSON} from './AsksV1_1.abi'

export const abi = new ethers.Interface(ABI_JSON);

export const events = {
    AskCanceled: new LogEvent<([tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})] & {tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})})>(
        abi, '0x871956abf85befb7c955eacd40fcabe7e01b1702d75764bf7f54bf481933fd35'
    ),
    AskCreated: new LogEvent<([tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})] & {tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})})>(
        abi, '0x5b65b398e1d736436510f4da442eaec71466d2abee0816567088c892c4bcee70'
    ),
    AskFilled: new LogEvent<([tokenContract: string, tokenId: bigint, buyer: string, finder: string, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})] & {tokenContract: string, tokenId: bigint, buyer: string, finder: string, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})})>(
        abi, '0x21a9d8e221211780696258a05c6225b1a24f428e2fd4d51708f1ab2be4224d39'
    ),
    AskPriceUpdated: new LogEvent<([tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})] & {tokenContract: string, tokenId: bigint, ask: ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})})>(
        abi, '0x1a24bcf5290feab70f35cfb4870c294ebf497e608d4262b0ec0debe045008140'
    ),
    ExchangeExecuted: new LogEvent<([userA: string, userB: string, a: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint}), b: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint})] & {userA: string, userB: string, a: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint}), b: ([tokenContract: string, tokenId: bigint, amount: bigint] & {tokenContract: string, tokenId: bigint, amount: bigint})})>(
        abi, '0x1f432c9454edd444f55492be01e3fa82aa88bfa28e120a039be204253c10c36e'
    ),
    RoyaltyPayout: new LogEvent<([tokenContract: string, tokenId: bigint, recipient: string, amount: bigint] & {tokenContract: string, tokenId: bigint, recipient: string, amount: bigint})>(
        abi, '0x866e6ef8682ddf5f1025e64dfdb45527077f7be70fa9ef680b7ffd8cf4ab9c50'
    ),
}

export const functions = {
    _handleRoyaltyEnginePayout: new Func<[_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string], {_tokenContract: string, _tokenId: bigint, _amount: bigint, _payoutCurrency: string}, bigint>(
        abi, '0x9128c22c'
    ),
    askForNFT: new Func<[_: string, _: bigint], {}, ([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})>(
        abi, '0x418f0656'
    ),
    cancelAsk: new Func<[_tokenContract: string, _tokenId: bigint], {_tokenContract: string, _tokenId: bigint}, []>(
        abi, '0x40b80746'
    ),
    createAsk: new Func<[_tokenContract: string, _tokenId: bigint, _askPrice: bigint, _askCurrency: string, _sellerFundsRecipient: string, _findersFeeBps: number], {_tokenContract: string, _tokenId: bigint, _askPrice: bigint, _askCurrency: string, _sellerFundsRecipient: string, _findersFeeBps: number}, []>(
        abi, '0x9e847108'
    ),
    erc20TransferHelper: new Func<[], {}, string>(
        abi, '0x8f9d3251'
    ),
    erc721TransferHelper: new Func<[], {}, string>(
        abi, '0xf7cd1d9b'
    ),
    fillAsk: new Func<[_tokenContract: string, _tokenId: bigint, _fillCurrency: string, _fillAmount: bigint, _finder: string], {_tokenContract: string, _tokenId: bigint, _fillCurrency: string, _fillAmount: bigint, _finder: string}, []>(
        abi, '0x622dcbd7'
    ),
    name: new Func<[], {}, string>(
        abi, '0x06fdde03'
    ),
    registrar: new Func<[], {}, string>(
        abi, '0x2b20e397'
    ),
    setAskPrice: new Func<[_tokenContract: string, _tokenId: bigint, _askPrice: bigint, _askCurrency: string], {_tokenContract: string, _tokenId: bigint, _askPrice: bigint, _askCurrency: string}, []>(
        abi, '0xb2007533'
    ),
    setRoyaltyEngineAddress: new Func<[_royaltyEngine: string], {_royaltyEngine: string}, []>(
        abi, '0xb249bb30'
    ),
}

export class Contract extends ContractBase {

    askForNFT(arg0: string, arg1: bigint): Promise<([seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint] & {seller: string, sellerFundsRecipient: string, askCurrency: string, findersFeeBps: number, askPrice: bigint})> {
        return this.eth_call(functions.askForNFT, [arg0, arg1])
    }

    erc20TransferHelper(): Promise<string> {
        return this.eth_call(functions.erc20TransferHelper, [])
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
}
