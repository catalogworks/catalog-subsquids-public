import { Store, TypeormDatabase } from "@subsquid/typeorm-store";
import {
  DataHandlerContext,
  EvmBatchProcessor,
  EvmBatchProcessorFields,
  BlockHeader,
  Log as _Log,
  Transaction as _Transaction,
} from "@subsquid/evm-processor";
import { lookupArchive } from "@subsquid/archive-registry";
import assert from "assert";
import * as asksContract from "./abi/AsksV1_1";
import * as offersContract from "./abi/OffersV1";
import { ethers } from "ethers";
import {
  V3Ask,
  V3AskCanceledEvent,
  V3AskCreatedEvent,
  V3AskFilledEvent,
  V3AskPriceUpdatedEvent,
  V3AskStatus,
  ExchangeDetails,
  ExchangeExecutedEvent,
  RoyaltyPayoutEvent,
  V3OfferCreatedEvent,
  V3Offer,
  V3OfferStatus,
  V3OfferUpdatedEvent,
  V3OfferFilledEvent,
  V3OfferCanceledEvent,
} from "./model";
import { In } from "typeorm";

const ASKS_ADDRESS = "0x6170B3C3A54C3d8c854934cBC314eD479b2B29A3";
const OFFERS_ADDRESS = "0x76744367AE5A056381868f716BDF0B13ae1aEaa3";
const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

const database = new TypeormDatabase({
  stateSchema: "zorav3",
  isolationLevel: "SERIALIZABLE",
  supportHotBlocks: true,
});
const processor = new EvmBatchProcessor()
  .setDataSource({
    archive: lookupArchive("eth-mainnet"),
    chain: {
      url: process.env.LOCAL_CHAIN
        ? process.env.LOCAL_CHAIN
        : process.env.RPC_ENDPOINT ?? "",
      rateLimit: 40,
      requestTimeout: 100000,
    },
  })
  .setFinalityConfirmation(process.env.LOCAL_CHAIN ? 5 : 75)
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.AskCreated.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.AskCanceled.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.AskPriceUpdated.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.AskFilled.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.ExchangeExecuted.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [ASKS_ADDRESS],
    topic0: [asksContract.events.RoyaltyPayout.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [OFFERS_ADDRESS],
    topic0: [offersContract.events.OfferCreated.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [OFFERS_ADDRESS],
    topic0: [offersContract.events.OfferUpdated.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [OFFERS_ADDRESS],
    topic0: [offersContract.events.OfferFilled.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .addLog({
    address: [OFFERS_ADDRESS],
    topic0: [offersContract.events.OfferCanceled.topic],
    transaction: true,
    range: {
      from: 14071241,
    },
  })
  .setFields({
    log: {
      data: true,
      topics: true,
      transactionHash: true,
    },
    transaction: {
      hash: true,
    },
  });

export type Fields = EvmBatchProcessorFields<typeof processor>;
export type Context = DataHandlerContext<Store, Fields>;
export type Block = BlockHeader<Fields>;
export type Log = _Log<Fields>;
export type Transaction = _Transaction<Fields>;

function formatTokenIndex(tokenId: bigint, tokenContract: string) {
  const msg = ethers.hashMessage(`${tokenId}-${tokenContract}`);
  const hash = ethers.sha256(msg);
  return BigInt(hash);
}

function formatAskIndex(tokenIndex: bigint, askPrice: bigint, seller: string) {
  const msg = ethers.hashMessage(`${tokenIndex}-${askPrice}-${seller}`);
  const hash = ethers.sha256(msg);
  return BigInt(hash);
}

function formatExchangeDetailsIndex(
  tokenIndex: bigint,
  tokenContract: string,
  amount: bigint
) {
  const msg = ethers.hashMessage(`${tokenIndex}-${tokenContract}-${amount}`);
  const hash = ethers.sha256(msg);
  return BigInt(hash);
}

processor.run(database, async (ctx) => {
  let askCreatedData: AskCreatedEventData[] = [];
  let askFilledData: AskFilledEventData[] = [];
  let askCanceledData: AskCanceledEventData[] = [];
  let askPriceUpdatedData: AskPriceUpdatedEventData[] = [];
  let exchangeExecutedData: ExchangeExecutedEventData[] = [];
  let royaltyPayoutData: RoyaltyPayoutEventData[] = [];
  let offerCreatedData: OfferCreatedEventData[] = [];
  let offerUpdatedData: OfferUpdatedEventData[] = [];
  let offerFilledData: OfferFilledEventData[] = [];
  let offerCanceledData: OfferCanceledEventData[] = [];

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      if (
        log.address.toLowerCase() !== ASKS_ADDRESS.toLowerCase() &&
        log.address.toLowerCase() !== OFFERS_ADDRESS.toLowerCase()
      ) {
        continue;
      }
      if (log.topics[0] === asksContract.events.AskCreated.topic) {
        askCreatedData.push(handleAskCreated(ctx, log));
      }
      if (log.topics[0] === asksContract.events.AskCanceled.topic) {
        askCanceledData.push(handleAskCanceled(ctx, log));
      }
      if (log.topics[0] === asksContract.events.AskPriceUpdated.topic) {
        askPriceUpdatedData.push(handleAskPriceUpdated(ctx, log));
      }
      if (log.topics[0] === asksContract.events.AskFilled.topic) {
        askFilledData.push(handleAskFilled(ctx, log));
      }
      if (log.topics[0] === asksContract.events.ExchangeExecuted.topic) {
        exchangeExecutedData.push(handleExchangeExecuted(ctx, log));
      }
      if (log.topics[0] === asksContract.events.RoyaltyPayout.topic) {
        royaltyPayoutData.push(handleRoyaltyPayout(ctx, log));
      }
      if (log.topics[0] === offersContract.events.OfferCreated.topic) {
        offerCreatedData.push(handleOfferCreated(ctx, log));
      }
      if (log.topics[0] === offersContract.events.OfferUpdated.topic) {
        offerUpdatedData.push(handleOfferUpdated(ctx, log));
      }
      if (log.topics[0] === offersContract.events.OfferFilled.topic) {
        offerFilledData.push(handleOfferFilled(ctx, log));
      }
      if (log.topics[0] === offersContract.events.OfferCanceled.topic) {
        offerCanceledData.push(handleOfferCanceled(ctx, log));
      }
    }
  }

  await saveAskCreated(ctx, askCreatedData);
  await saveAskCanceled(ctx, askCanceledData);
  await saveAskPriceUpdated(ctx, askPriceUpdatedData);
  await saveAskFilled(ctx, askFilledData);
  await saveExchangeExecuted(ctx, exchangeExecutedData);
  await saveRoyaltyPayout(ctx, royaltyPayoutData);
  await saveOfferCreated(ctx, offerCreatedData);
  await saveOfferUpdated(ctx, offerUpdatedData);
  await saveOfferFilled(ctx, offerFilledData);
  await saveOfferCanceled(ctx, offerCanceledData);
});

interface AskCreatedEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  seller: string;
  sellerFundsRecipient: string;
  askCurrency: string;
  findersFeeBps: number;
  askPrice: bigint;
  tokenIndex: bigint;
  askIndex: bigint;
}

interface AskFilledEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  seller: string;
  buyer: string;
  askCurrency: string;
  finder: string;
  findersFeeBps: number;
  askPrice: bigint;
  tokenIndex: bigint;
  askIndex: bigint;
  sellerFundsRecipient: string;
}

interface AskCanceledEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  seller: string;
  askCurrency: string;
  findersFeeBps: number;
  askPrice: bigint;
  tokenIndex: bigint;
  askIndex: bigint;
  sellerFundsRecipient: string;
}

interface AskPriceUpdatedEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  seller: string;
  askCurrency: string;
  findersFeeBps: number;
  askPrice: bigint;
  tokenIndex: bigint;
  askIndex: bigint;
  sellerFundsRecipient: string;
}

interface ExchangeExecutedEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContractA: string;
  tokenIdA: bigint;
  tokenIndexA: bigint;
  amountA: bigint;
  tokenContractB: string;
  tokenIdB: bigint;
  tokenIndexB: bigint;
  amountB: bigint;
  userA: string;
  userB: string;
  exchangeDetailsIndexA: bigint;
  exchangeDetailsIndexB: bigint;
}

interface RoyaltyPayoutEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  royaltyRecipient: string;
  royaltyAmount: bigint;
  tokenIndex: bigint;
}

interface OfferCreatedEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  buyer: string;
  currency: string;
  amount: bigint;
  tokenIndex: bigint;
  findersFeeBPS: bigint;
  offerId: string;
}

interface OfferUpdatedEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  buyer: string;
  currency: string;
  amount: bigint;
  tokenIndex: bigint;
  findersFeeBPS: bigint;
  offerId: string;
}

interface OfferFilledEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  buyer: string;
  seller: string;
  currency: string;
  amount: bigint;
  tokenIndex: bigint;
  offerId: string;
  findersFeeBPS: bigint;
}

interface OfferCanceledEventData {
  id: string;
  blockNumber: bigint;
  timestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  buyer: string;
  currency: string;
  amount: bigint;
  tokenIndex: bigint;
  offerId: string;
  findersFeeBPS: bigint;
}

function handleOfferCanceled(ctx: Context, log: _Log): OfferCanceledEventData {
  let { tokenContract, tokenId, offer, id } =
    offersContract.events.OfferCanceled.decode(log);

  let offerCanceled: OfferCanceledEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    buyer: offer.maker,
    currency: offer.currency,
    amount: BigInt(offer.amount),
    offerId: id.toString(),
    findersFeeBPS: BigInt(offer.findersFeeBps),
  };

  return offerCanceled;
}

function handleOfferFilled(ctx: Context, log: _Log): OfferFilledEventData {
  let { tokenContract, tokenId, offer, id, taker } =
    offersContract.events.OfferFilled.decode(log);

  let offerFilled: OfferFilledEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    buyer: offer.maker,
    seller: taker,
    currency: offer.currency,
    amount: BigInt(offer.amount),
    offerId: id.toString(),
    findersFeeBPS: BigInt(offer.findersFeeBps),
  };

  return offerFilled;
}

function handleOfferUpdated(ctx: Context, log: _Log): OfferUpdatedEventData {
  let { tokenContract, tokenId, offer, id } =
    offersContract.events.OfferUpdated.decode(log);

  let offerUpdated: OfferUpdatedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    buyer: offer.maker,
    currency: offer.currency,
    amount: BigInt(offer.amount),
    findersFeeBPS: BigInt(offer.findersFeeBps),
    offerId: id.toString(),
  };

  return offerUpdated;
}

function handleOfferCreated(ctx: Context, log: _Log): OfferCreatedEventData {
  let { tokenContract, tokenId, offer, id } =
    offersContract.events.OfferCreated.decode(log);

  let offerCreated: OfferCreatedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    buyer: offer.maker,
    currency: offer.currency,
    amount: BigInt(offer.amount),
    findersFeeBPS: BigInt(offer.findersFeeBps),
    offerId: id.toString(),
  };

  return offerCreated;
}

function handleRoyaltyPayout(ctx: Context, log: _Log): RoyaltyPayoutEventData {
  let { tokenContract, tokenId, recipient, amount } =
    asksContract.events.RoyaltyPayout.decode(log);

  let royaltyPayout: RoyaltyPayoutEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    royaltyRecipient: recipient,
    royaltyAmount: BigInt(amount),
  };

  return royaltyPayout;
}

function handleExchangeExecuted(
  ctx: Context,
  log: _Log
): ExchangeExecutedEventData {
  let { userA, userB, a, b } = asksContract.events.ExchangeExecuted.decode(log);

  let exchangeExecuted: ExchangeExecutedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    tokenContractA: a.tokenContract,
    tokenIdA: BigInt(a.tokenId),
    tokenIndexA: formatTokenIndex(a.tokenId, a.tokenContract),
    amountA: BigInt(a.amount),
    tokenContractB: b.tokenContract,
    tokenIdB: BigInt(b.tokenId),
    tokenIndexB: formatTokenIndex(b.tokenId, b.tokenContract),
    amountB: BigInt(b.amount),
    userA: userA,
    userB: userB,
    transactionHash: log.transaction!.hash,
    exchangeDetailsIndexA: formatExchangeDetailsIndex(
      formatTokenIndex(a.tokenId, a.tokenContract),
      a.tokenContract,
      a.amount
    ),
    exchangeDetailsIndexB: formatExchangeDetailsIndex(
      formatTokenIndex(b.tokenId, b.tokenContract),
      b.tokenContract,
      b.amount
    ),
  };

  return exchangeExecuted;
}

function handleAskFilled(ctx: Context, log: _Log): AskFilledEventData {
  let { tokenId, tokenContract, ask, buyer, finder } =
    asksContract.events.AskFilled.decode(log);

  let askFilled: AskFilledEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    transactionHash: log.transaction!.hash,
    seller: ask.seller,
    buyer: buyer,
    askCurrency: ask.askCurrency,
    finder: finder,
    findersFeeBps: ask.findersFeeBps,
    askPrice: BigInt(ask.askPrice),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    askIndex: formatAskIndex(
      formatTokenIndex(tokenId, tokenContract),
      BigInt(ask.askPrice),
      ask.seller
    ),
    sellerFundsRecipient: ask.sellerFundsRecipient,
  };

  return askFilled;
}

function handleAskCreated(ctx: Context, log: _Log): AskCreatedEventData {
  let { tokenId, tokenContract, ask } =
    asksContract.events.AskCreated.decode(log);

  let askCreated: AskCreatedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    transactionHash: log.transaction!.hash,
    seller: ask.seller,
    sellerFundsRecipient: ask.sellerFundsRecipient,
    askCurrency: ask.askCurrency,
    findersFeeBps: ask.findersFeeBps,
    askPrice: BigInt(ask.askPrice),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    askIndex: formatAskIndex(
      formatTokenIndex(tokenId, tokenContract),
      BigInt(ask.askPrice),
      ask.seller
    ),
  };

  return askCreated;
}

function handleAskCanceled(ctx: Context, log: _Log): AskCanceledEventData {
  let { tokenId, tokenContract, ask } =
    asksContract.events.AskCanceled.decode(log);

  let askCanceled: AskCanceledEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    transactionHash: log.transaction!.hash,
    seller: ask.seller,
    sellerFundsRecipient: ask.sellerFundsRecipient,
    askCurrency: ask.askCurrency,
    findersFeeBps: ask.findersFeeBps,
    askPrice: BigInt(ask.askPrice),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    askIndex: formatAskIndex(
      formatTokenIndex(tokenId, tokenContract),
      BigInt(ask.askPrice),
      ask.seller
    ),
  };

  return askCanceled;
}

function handleAskPriceUpdated(
  ctx: Context,
  log: _Log
): AskPriceUpdatedEventData {
  let { tokenId, tokenContract, ask } =
    asksContract.events.AskPriceUpdated.decode(log);

  let askPriceUpdated: AskPriceUpdatedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    timestamp: new Date(log.block.timestamp),
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    transactionHash: log.transaction!.hash,
    seller: ask.seller,
    sellerFundsRecipient: ask.sellerFundsRecipient,
    askCurrency: ask.askCurrency,
    findersFeeBps: ask.findersFeeBps,
    askPrice: BigInt(ask.askPrice),
    tokenIndex: formatTokenIndex(tokenId, tokenContract),
    askIndex: formatAskIndex(
      formatTokenIndex(tokenId, tokenContract),
      BigInt(ask.askPrice),
      ask.seller
    ),
  };

  return askPriceUpdated;
}

async function saveOfferCanceled(
  ctx: Context,
  offersCanceledData: OfferCanceledEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let offers: Set<string> = new Set();

  for (let offerCanceled of offersCanceledData) {
    tokenIds.add(offerCanceled.tokenIndex.toString());
    offers.add(offerCanceled.offerId.toString());
  }

  let offersCanceled: V3OfferCanceledEvent[] = [];
  let existingOffers = await ctx.store
    .findBy(V3Offer, { id: In([...offers]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let offerCanceled of offersCanceledData) {
    let tokenId = offerCanceled.tokenId;
    let tokenContract = offerCanceled.tokenContract;
    let offerId = offerCanceled.offerId;
    let offerer = offerCanceled.buyer;

    let offer = existingOffers.get(offerId.toString());

    if (offer == null) {
      offer = new V3Offer({
        id: offerId.toString(),
        tokenContract: tokenContract,
        tokenId: tokenId,
        currencyAddress: offerCanceled.currency,
        amount: offerCanceled.amount,
        offerer: offerer,
        findersFeeBPS: offerCanceled.findersFeeBPS,
        createdAtBlockNumber: offerCanceled.blockNumber,
        createdAtTimestamp: offerCanceled.timestamp,
        createdAtTxHash: offerCanceled.transactionHash,
        canceledAtBlockNumber: offerCanceled.blockNumber,
        canceledAtTimestamp: offerCanceled.timestamp,
        canceledAtTxHash: offerCanceled.transactionHash,
        status: V3OfferStatus.CANCELED,
      });

      existingOffers.set(offerId.toString(), offer);
    }

    offer.status = V3OfferStatus.CANCELED;
    offer.canceledAtBlockNumber = offerCanceled.blockNumber;
    offer.canceledAtTimestamp = offerCanceled.timestamp;
    offer.canceledAtTxHash = offerCanceled.transactionHash;

    let offerCanceledEvent = new V3OfferCanceledEvent({
      id: offerCanceled.id,
      offer: offer,
      blockNumber: offerCanceled.blockNumber,
      timestamp: offerCanceled.timestamp,
      transactionHash: offerCanceled.transactionHash,
      tokenContract: tokenContract,
      tokenId: tokenId,
    });

    offersCanceled.push(offerCanceledEvent);
  }

  await ctx.store.save([...existingOffers.values()]);
  await ctx.store.save(offersCanceled);
}

async function saveOfferFilled(
  ctx: Context,
  offersFilledData: OfferFilledEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let offers: Set<string> = new Set();

  for (let offerFilled of offersFilledData) {
    tokenIds.add(offerFilled.tokenIndex.toString());
    offers.add(offerFilled.offerId.toString());
  }

  let offersFilled: V3OfferFilledEvent[] = [];
  let existingOffers = await ctx.store
    .findBy(V3Offer, { id: In([...offers]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let offerFilled of offersFilledData) {
    let tokenId = offerFilled.tokenId;
    let tokenContract = offerFilled.tokenContract;
    let offerPrice = offerFilled.amount;
    let offerId = offerFilled.offerId;
    let offerer = offerFilled.buyer;

    let offer = existingOffers.get(offerId.toString());

    if (offer == null) {
      offer = new V3Offer({
        id: offerId.toString(),
        tokenContract: tokenContract,
        tokenId: tokenId,
        currencyAddress: offerFilled.currency,
        amount: offerPrice,
        offerer: offerer,
        findersFeeBPS: offerFilled.findersFeeBPS,
        createdAtBlockNumber: offerFilled.blockNumber,
        createdAtTimestamp: offerFilled.timestamp,
        createdAtTxHash: offerFilled.transactionHash,
        finalizedAtBlockNumber: offerFilled.blockNumber,
        finalizedAtTimestamp: offerFilled.timestamp,
        finalizedAtTxHash: offerFilled.transactionHash,
        status: V3OfferStatus.FINALIZED,
      });

      existingOffers.set(offerId.toString(), offer);
    }

    offer.status = V3OfferStatus.FINALIZED;
    offer.finalizedAtBlockNumber = offerFilled.blockNumber;
    offer.finalizedAtTimestamp = offerFilled.timestamp;
    offer.finalizedAtTxHash = offerFilled.transactionHash;

    let offerFilledEvent = new V3OfferFilledEvent({
      id: offerFilled.id,
      offer: offer,
      blockNumber: offerFilled.blockNumber,
      timestamp: offerFilled.timestamp,
      transactionHash: offerFilled.transactionHash,
      tokenContract: tokenContract,
      tokenId: tokenId,
      seller: offerFilled.seller,
    });

    offersFilled.push(offerFilledEvent);
  }

  await ctx.store.save([...existingOffers.values()]);
  await ctx.store.save(offersFilled);
}

async function saveOfferUpdated(
  ctx: Context,
  offersUpdatedData: OfferUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let offers: Set<string> = new Set();

  for (let offerUpdated of offersUpdatedData) {
    tokenIds.add(offerUpdated.tokenIndex.toString());
    offers.add(offerUpdated.offerId.toString());
  }

  let offersUpdated: V3OfferUpdatedEvent[] = [];
  let existingOffers = await ctx.store
    .findBy(V3Offer, { id: In([...offers]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let offerUpdated of offersUpdatedData) {
    let tokenId = offerUpdated.tokenId;
    let tokenContract = offerUpdated.tokenContract;
    let offerPrice = offerUpdated.amount;
    let offerId = offerUpdated.offerId;
    let offerer = offerUpdated.buyer;

    let offer = existingOffers.get(offerId.toString());

    if (offer == null) {
      offer = new V3Offer({
        id: offerId.toString(),
        tokenContract: tokenContract,
        tokenId: tokenId,
        offerer: offerer,
        amount: offerPrice,
        findersFeeBPS: offerUpdated.findersFeeBPS,
        createdAtTimestamp: offerUpdated.timestamp,
        createdAtBlockNumber: offerUpdated.blockNumber,
        createdAtTxHash: offerUpdated.transactionHash,
        status: V3OfferStatus.CREATED,
        currencyAddress: offerUpdated.currency,
        tokenIndex: offerUpdated.tokenIndex,
      });

      existingOffers.set(offerId.toString(), offer);
    }

    let offerUpdatedEvent = new V3OfferUpdatedEvent({
      id: offerUpdated.id,
      offer: offer,
      tokenContract: tokenContract,
      tokenId: tokenId,
      blockNumber: offerUpdated.blockNumber,
      timestamp: offerUpdated.timestamp,
      transactionHash: offerUpdated.transactionHash,
      amount: offerPrice,
      prevAmount: offer.amount,
    });

    offer.amount = offerPrice;
    offer.status = V3OfferStatus.CREATED;

    offersUpdated.push(offerUpdatedEvent);
  }

  await ctx.store.save([...existingOffers.values()]);
  await ctx.store.save(offersUpdated);
}

async function saveOfferCreated(
  ctx: Context,
  offersCreatedData: OfferCreatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let offers: Set<string> = new Set();

  for (let offerCreated of offersCreatedData) {
    tokenIds.add(offerCreated.tokenIndex.toString());
    offers.add(offerCreated.offerId.toString());
  }

  let offersCreated: V3OfferCreatedEvent[] = [];
  let existingOffers = await ctx.store
    .findBy(V3Offer, { id: In([...offers]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let offerCreated of offersCreatedData) {
    let tokenId = offerCreated.tokenId;
    let tokenContract = offerCreated.tokenContract;
    let offerPrice = offerCreated.amount;
    let offerId = offerCreated.offerId;
    let offerer = offerCreated.buyer;

    let offer = existingOffers.get(offerId.toString());

    if (offer == null) {
      offer = new V3Offer({
        id: offerId.toString(),
        tokenContract: tokenContract,
        tokenId: tokenId,
        offerer: offerer,
        amount: offerPrice,
        findersFeeBPS: offerCreated.findersFeeBPS,
        createdAtTimestamp: offerCreated.timestamp,
        createdAtBlockNumber: offerCreated.blockNumber,
        createdAtTxHash: offerCreated.transactionHash,
        tokenIndex: offerCreated.tokenIndex,
        status: V3OfferStatus.CREATED,
        currencyAddress: offerCreated.currency,
      });
      existingOffers.set(offerId.toString(), offer);
    }

    offer.status = V3OfferStatus.CREATED;
    offer.createdAtBlockNumber = offerCreated.blockNumber;
    offer.createdAtTimestamp = offerCreated.timestamp;
    offer.createdAtTxHash = offerCreated.transactionHash;
    offer.amount = offerPrice;

    let offerCreatedEvent = new V3OfferCreatedEvent({
      id: offerCreated.id,
      tokenContract: tokenContract,
      tokenId: tokenId,
      offer: offer,
      blockNumber: offerCreated.blockNumber,
      timestamp: offerCreated.timestamp,
      transactionHash: offerCreated.transactionHash,
    });

    offersCreated.push(offerCreatedEvent);
  }

  await ctx.store.save([...existingOffers.values()]);
  await ctx.store.save(offersCreated);
}

async function saveRoyaltyPayout(
  ctx: Context,
  royaltyPayoutsData: RoyaltyPayoutEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let royaltyPayout of royaltyPayoutsData) {
    tokenIds.add(royaltyPayout.tokenIndex.toString());
  }

  let royaltyPayouts: RoyaltyPayoutEvent[] = [];

  for (let royaltyPayout of royaltyPayoutsData) {
    let royaltyPayoutEvent = new RoyaltyPayoutEvent({
      id: royaltyPayout.id,
      blockNumber: royaltyPayout.blockNumber,
      timestamp: royaltyPayout.timestamp,
      transactionHash: royaltyPayout.transactionHash,
      amount: royaltyPayout.royaltyAmount,
      recipient: royaltyPayout.royaltyRecipient,
      tokenId: royaltyPayout.tokenId,
      tokenContract: royaltyPayout.tokenContract,
    });

    royaltyPayouts.push(royaltyPayoutEvent);
  }

  await ctx.store.save(royaltyPayouts);
}

async function saveExchangeExecuted(
  ctx: Context,
  exchangeExecutedsData: ExchangeExecutedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let exchangeDetailsIds: Set<string> = new Set();

  for (let exchangeExecuted of exchangeExecutedsData) {
    tokenIds.add(exchangeExecuted.tokenIndexA.toString());
    tokenIds.add(exchangeExecuted.tokenIndexB.toString());
    exchangeDetailsIds.add(exchangeExecuted.exchangeDetailsIndexA.toString());
    exchangeDetailsIds.add(exchangeExecuted.exchangeDetailsIndexB.toString());
  }

  let exchangeExecuteds: ExchangeExecutedEvent[] = [];
  let existingExchangeDetails = await ctx.store
    .findBy(ExchangeDetails, { id: In([...exchangeDetailsIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let exchangeExecutedData of exchangeExecutedsData) {
    let exchangeDetailsA = existingExchangeDetails.get(
      exchangeExecutedData.exchangeDetailsIndexA.toString()
    );
    let exchangeDetailsB = existingExchangeDetails.get(
      exchangeExecutedData.exchangeDetailsIndexB.toString()
    );

    if (exchangeDetailsA == null) {
      exchangeDetailsA = new ExchangeDetails({
        id: exchangeExecutedData.exchangeDetailsIndexA.toString(),
        tokenContract: exchangeExecutedData.tokenContractA,
        tokenId: exchangeExecutedData.tokenIdA,
        amount: exchangeExecutedData.amountA,
      });
      existingExchangeDetails.set(exchangeDetailsA.id, exchangeDetailsA);
    }

    if (exchangeDetailsB == null) {
      exchangeDetailsB = new ExchangeDetails({
        id: exchangeExecutedData.exchangeDetailsIndexB.toString(),
        tokenContract: exchangeExecutedData.tokenContractB,
        tokenId: exchangeExecutedData.tokenIdB,
        amount: exchangeExecutedData.amountB,
      });
      existingExchangeDetails.set(exchangeDetailsB.id, exchangeDetailsB);
    }

    let exchangeExecuted = new ExchangeExecutedEvent({
      id: exchangeExecutedData.id,
      userA: exchangeExecutedData.userA,
      userB: exchangeExecutedData.userB,
      exchangeDetailsA: exchangeDetailsA,
      exchangeDetailsB: exchangeDetailsB,
      timestamp: exchangeExecutedData.timestamp,
      blockNumber: exchangeExecutedData.blockNumber,
      transactionHash: exchangeExecutedData.transactionHash,
    });

    exchangeExecuteds.push(exchangeExecuted);
  }

  await ctx.store.save([...existingExchangeDetails.values()]);
  await ctx.store.save(exchangeExecuteds);
}

async function saveAskPriceUpdated(
  ctx: Context,
  askPriceUpdatedsData: AskPriceUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let asks: Set<string> = new Set();

  for (let askPriceUpdated of askPriceUpdatedsData) {
    tokenIds.add(askPriceUpdated.tokenIndex.toString());
    asks.add(askPriceUpdated.askIndex.toString());
  }

  let askPriceUpdateds: V3AskPriceUpdatedEvent[] = [];
  let existingAsks = await ctx.store
    .findBy(V3Ask, { id: In([...asks]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askPriceUpdatedData of askPriceUpdatedsData) {
    let tokenId = askPriceUpdatedData.tokenId;
    let tokenIndex = askPriceUpdatedData.tokenIndex;
    let askIndex = askPriceUpdatedData.askIndex;
    let askPrice = askPriceUpdatedData.askPrice;
    let ask = existingAsks.get(askIndex.toString());

    if (ask == null) {
      // check if the ask entity exists, because the index from the event has changed due to price being updated

      let checkIfAskExists = await ctx.store
        .findBy(V3Ask, {
          tokenId: tokenId,
          tokenContract: askPriceUpdatedData.tokenContract,
          seller: askPriceUpdatedData.seller,
          status: V3AskStatus.CREATED,
        })
        .then((q) => q[0]);

      if (checkIfAskExists == null) {
        ask = new V3Ask({
          id: askIndex.toString(),
          tokenIndex: askPriceUpdatedData.tokenIndex,
          seller: askPriceUpdatedData.seller,
          sellerFundsRecipient: askPriceUpdatedData.sellerFundsRecipient,
          currencyAddress: askPriceUpdatedData.askCurrency,
          findersFeeBps: BigInt(askPriceUpdatedData.findersFeeBps),
          amount: askPriceUpdatedData.askPrice,
          status: V3AskStatus.CREATED,
          createdAtBlockNumber: askPriceUpdatedData.blockNumber,
          createdAtTimestamp: askPriceUpdatedData.timestamp,
          createdAtTxHash: askPriceUpdatedData.transactionHash,
          tokenContract: askPriceUpdatedData.tokenContract,
          tokenId: tokenId,
        });
        existingAsks.set(askIndex.toString(), ask);
      } else {
        ctx.log.info(
          `existing ask found during price update: ${checkIfAskExists.tokenId}, ${checkIfAskExists.tokenContract}, ${checkIfAskExists.seller}`
        );
        ask = checkIfAskExists;
        existingAsks.set(ask.id.toString(), ask);
      }
    }

    let askPriceUpdated = new V3AskPriceUpdatedEvent({
      id: askPriceUpdatedData.id,
      blockNumber: askPriceUpdatedData.blockNumber,
      timestamp: askPriceUpdatedData.timestamp,
      transactionHash: askPriceUpdatedData.transactionHash,
      ask: ask,
      tokenContract: askPriceUpdatedData.tokenContract,
      tokenId: tokenId,
      amount: askPrice,
      prevAmount: ask.amount,
    });

    ask.amount = askPrice;
    ask.sellerFundsRecipient = askPriceUpdatedData.sellerFundsRecipient;
    ask.currencyAddress = askPriceUpdatedData.askCurrency;
    ask.findersFeeBps = BigInt(askPriceUpdatedData.findersFeeBps);

    askPriceUpdateds.push(askPriceUpdated);
  }

  await ctx.store.save([...existingAsks.values()]);
  await ctx.store.save(askPriceUpdateds);
}

async function saveAskCanceled(
  ctx: Context,
  askCanceledsData: AskCanceledEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let asks: Set<string> = new Set();

  for (let askCanceled of askCanceledsData) {
    tokenIds.add(askCanceled.tokenIndex.toString());
    asks.add(askCanceled.askIndex.toString());
  }

  let askCanceleds: V3AskCanceledEvent[] = [];
  let existingAsks = await ctx.store
    .findBy(V3Ask, { id: In([...asks]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askCanceledData of askCanceledsData) {
    let tokenId = askCanceledData.tokenId;
    let tokenContract = askCanceledData.tokenContract;
    let askPrice = askCanceledData.askPrice;
    let seller = askCanceledData.seller;
    let askIndex = askCanceledData.askIndex;
    let tokenIndex = askCanceledData.tokenIndex;

    let ask = existingAsks.get(askIndex.toString());

    if (ask == null) {
      // check if the ask entity exists, because the index from the event has changed due to price being updated

      let checkIfAskExists = await ctx.store
        .findBy(V3Ask, {
          tokenId: tokenId,
          tokenContract: askCanceledData.tokenContract,
          seller: askCanceledData.seller,
          status: V3AskStatus.CREATED,
        })
        .then((q) => q[0]);
      if (checkIfAskExists == null) {
        ask = new V3Ask({
          id: askIndex.toString(),
          seller: askCanceledData.seller,
          sellerFundsRecipient: askCanceledData.sellerFundsRecipient,
          currencyAddress: askCanceledData.askCurrency,
          findersFeeBps: BigInt(askCanceledData.findersFeeBps),
          amount: askCanceledData.askPrice,
          status: V3AskStatus.CANCELED,
          createdAtBlockNumber: askCanceledData.blockNumber,
          createdAtTimestamp: askCanceledData.timestamp,
          createdAtTxHash: askCanceledData.transactionHash,
          tokenContract: tokenContract,
          tokenId: tokenId,
          canceledAtBlockNumber: askCanceledData.blockNumber,
          canceledAtTimestamp: askCanceledData.timestamp,
          canceledAtTxHash: askCanceledData.transactionHash,
        });
        existingAsks.set(askIndex.toString(), ask);
      } else {
        ctx.log.info(
          `existing ask found during ask canceled: ${checkIfAskExists.tokenId}, ${checkIfAskExists.tokenContract}, ${checkIfAskExists.seller}`
        );
        ask = checkIfAskExists;
        existingAsks.set(ask.id.toString(), ask);
      }
    }

    ask.status = V3AskStatus.CANCELED;
    ask.canceledAtBlockNumber = askCanceledData.blockNumber;
    ask.canceledAtTimestamp = askCanceledData.timestamp;
    ask.canceledAtTxHash = askCanceledData.transactionHash;

    let askCanceled = new V3AskCanceledEvent({
      id: askCanceledData.id,
      tokenContract: askCanceledData.tokenContract,
      tokenId: askCanceledData.tokenId,
      ask: ask,
      timestamp: askCanceledData.timestamp,
      blockNumber: askCanceledData.blockNumber,
      transactionHash: askCanceledData.transactionHash,
    });

    askCanceleds.push(askCanceled);
  }

  await ctx.store.save([...existingAsks.values()]);
  await ctx.store.save(askCanceleds);
}

async function saveAskFilled(
  ctx: Context,
  askFilledsData: AskFilledEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let asks: Set<string> = new Set();

  for (let askFilled of askFilledsData) {
    tokenIds.add(askFilled.tokenIndex.toString());
    asks.add(askFilled.askIndex.toString());
  }

  let askFilleds: V3AskFilledEvent[] = [];
  let existingAsks = await ctx.store
    .findBy(V3Ask, { id: In([...asks]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askFilledData of askFilledsData) {
    let tokenId = askFilledData.tokenId;
    let tokenContract = askFilledData.tokenContract;
    let tokenIndex = askFilledData.tokenIndex;
    let askIndex = askFilledData.askIndex;

    let ask = existingAsks.get(askIndex.toString());

    if (ask == null) {
      ask = new V3Ask({
        id: askIndex.toString(),
        seller: askFilledData.seller,
        sellerFundsRecipient: askFilledData.sellerFundsRecipient,
        currencyAddress: askFilledData.askCurrency,
        findersFeeBps: BigInt(askFilledData.findersFeeBps),
        amount: askFilledData.askPrice,
        status: V3AskStatus.FINALIZED,
        createdAtBlockNumber: askFilledData.blockNumber,
        createdAtTimestamp: askFilledData.timestamp,
        createdAtTxHash: askFilledData.transactionHash,
        finalizedAtBlockNumber: askFilledData.blockNumber,
        finalizedAtTimestamp: askFilledData.timestamp,
        finalizedAtTxHash: askFilledData.transactionHash,
        tokenContract: tokenContract,
        tokenId: tokenId,
      });

      existingAsks.set(askIndex.toString(), ask);
    }

    ask.buyer = askFilledData.buyer;
    ask.finder = askFilledData.finder;
    ask.finalizedAtBlockNumber = askFilledData.blockNumber;
    ask.finalizedAtTimestamp = askFilledData.timestamp;
    ask.finalizedAtTxHash = askFilledData.transactionHash;
    ask.status = V3AskStatus.FINALIZED;
    ask.findersFeeBps = BigInt(askFilledData.findersFeeBps);

    let askFilled = new V3AskFilledEvent({
      id: askFilledData.id,
      ask: ask,
      tokenContract: askFilledData.tokenContract,
      tokenId: askFilledData.tokenId,
      transactionHash: askFilledData.transactionHash,
      buyer: askFilledData.buyer,
      finder: askFilledData.finder,
      blockNumber: askFilledData.blockNumber,
      timestamp: askFilledData.timestamp,
    });

    askFilleds.push(askFilled);
  }

  await ctx.store.save([...existingAsks.values()]);
  await ctx.store.save(askFilleds);
}

async function saveAskCreated(
  ctx: Context,
  askCreatedsData: AskCreatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let asks: Set<string> = new Set();

  for (let askCreated of askCreatedsData) {
    tokenIds.add(askCreated.tokenIndex.toString());
    asks.add(askCreated.askIndex.toString());
  }

  let askCreateds: V3AskCreatedEvent[] = [];
  let existingAsks = await ctx.store
    .findBy(V3Ask, { id: In([...asks]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askCreatedData of askCreatedsData) {
    let tokenId = askCreatedData.tokenId;
    let tokenContract = askCreatedData.tokenContract;
    let tokenIndex = askCreatedData.tokenIndex;
    let askId = askCreatedData.askIndex;

    let ask = existingAsks.get(askId.toString());

    if (ask == null) {
      ask = new V3Ask({
        id: askId.toString(),
        seller: askCreatedData.seller,
        status: V3AskStatus.CREATED,
        currencyAddress: askCreatedData.askCurrency,
        sellerFundsRecipient: askCreatedData.sellerFundsRecipient,
        amount: askCreatedData.askPrice,
        tokenContract: tokenContract,
        tokenId: tokenId,
        createdAtBlockNumber: askCreatedData.blockNumber,
        createdAtTimestamp: askCreatedData.timestamp,
        createdAtTxHash: askCreatedData.transactionHash,
        tokenIndex: askCreatedData.tokenId,
      });

      existingAsks.set(askId.toString(), ask);
    }

    let askCreated = new V3AskCreatedEvent({
      id: askCreatedData.id,
      ask: ask,
      blockNumber: askCreatedData.blockNumber,
      timestamp: askCreatedData.timestamp,
      transactionHash: askCreatedData.transactionHash,
      tokenContract: tokenContract,
      tokenId: tokenId,
    });

    askCreateds.push(askCreated);
  }

  await ctx.store.save([...existingAsks.values()]);
  await ctx.store.save(askCreateds);
}
