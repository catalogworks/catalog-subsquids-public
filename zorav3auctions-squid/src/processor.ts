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
import {
  V3Auction,
  V3AuctionBid,
  V3AuctionBidEvent,
  V3AuctionCanceledEvent,
  V3AuctionCreatedEvent,
  V3AuctionEndedEvent,
  V3AuctionPriceUpdatedEvent,
  V3AuctionRoyaltyPayoutEvent,
  V3AuctionStatus,
} from "./model";
import { ethers } from "ethers";
import { In } from "typeorm";

import * as reserveAuctionCoreEthContract from "./abi/ReserveAuctionCoreEth";

const RESERVE_AUCTION_CORE_ETH_ADDRESS =
  "0x5f7072E1fA7c01dfAc7Cf54289621AFAaD2184d0";
const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

const database = new TypeormDatabase({
  stateSchema: "zorav3auctions",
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
    address: [RESERVE_AUCTION_CORE_ETH_ADDRESS],
    topic0: [reserveAuctionCoreEthContract.events.AuctionCreated.topic],
    transaction: true,
    range: {
      from: 14434252,
    },
  })
  .addLog({
    address: [RESERVE_AUCTION_CORE_ETH_ADDRESS],
    topic0: [reserveAuctionCoreEthContract.events.AuctionCanceled.topic],
    transaction: true,
    range: {
      from: 14434252,
    },
  })
  .addLog({
    address: [RESERVE_AUCTION_CORE_ETH_ADDRESS],
    topic0: [reserveAuctionCoreEthContract.events.AuctionBid.topic],
    transaction: true,
    range: {
      from: 14434252,
    },
  })
  .addLog({
    address: [RESERVE_AUCTION_CORE_ETH_ADDRESS],
    topic0: [
      reserveAuctionCoreEthContract.events.AuctionReservePriceUpdated.topic,
    ],
    transaction: true,
    range: {
      from: 14434252,
    },
  })
  .addLog({
    address: [RESERVE_AUCTION_CORE_ETH_ADDRESS],
    topic0: [reserveAuctionCoreEthContract.events.AuctionEnded.topic],
    transaction: true,
    range: {
      from: 14434252,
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

function formatID(height: any, hash: string) {
  return `${String(height).padStart(10, "0")}-${hash}`;
}

function formatAuctionIndex(
  tokenId: bigint,
  tokenContract: string,
  startTime: bigint
) {
  const msg = ethers.hashMessage(`${tokenId}-${tokenContract}-${startTime}`);
  const hash = ethers.sha256(msg);
  return BigInt(hash).toString();
  // return `${tokenId}-${tokenContract}-${startTime}`;
}

processor.run(database, async (ctx) => {
  let reserveAuctionCreatedData: ReserveAuctionCreatedEventData[] = [];
  let reserveAuctionCanceledData: ReserveAuctionCanceledEventData[] = [];
  let reserveAuctionBidData: ReserveAuctionBidEventData[] = [];
  let reserveAuctionEndedData: ReserveAuctionEndedEventData[] = [];
  let reserveAuctionReservePriceUpdatedData: ReserveAuctionReservePriceUpdatedEventData[] =
    [];

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      if (
        log.topics[0] ===
        reserveAuctionCoreEthContract.events.AuctionCreated.topic
      ) {
        reserveAuctionCreatedData.push(handleReserveAuctionCreated(ctx, log));
      }

      if (
        log.topics[0] ===
        reserveAuctionCoreEthContract.events.AuctionCanceled.topic
      ) {
        reserveAuctionCanceledData.push(handleReserveAuctionCanceled(ctx, log));
      }

      if (
        log.topics[0] === reserveAuctionCoreEthContract.events.AuctionBid.topic
      ) {
        reserveAuctionBidData.push(handleReserveAuctionBid(ctx, log));
      }

      if (
        log.topics[0] ===
        reserveAuctionCoreEthContract.events.AuctionReservePriceUpdated.topic
      ) {
        reserveAuctionReservePriceUpdatedData.push(
          handleReserveAuctionReservePriceUpdated(ctx, log)
        );
      }

      if (
        log.topics[0] ===
        reserveAuctionCoreEthContract.events.AuctionEnded.topic
      ) {
        reserveAuctionEndedData.push(handleReserveAuctionEnded(ctx, log));
      }
    }
  }

  // upsert batches of entities with batch-optimized ctx.store.save
  await saveAuctionCreated(ctx, reserveAuctionCreatedData);
  await saveAuctionCanceled(ctx, reserveAuctionCanceledData);
  await saveAuctionBid(ctx, reserveAuctionBidData);
  await saveAuctionReservePriceUpdated(
    ctx,
    reserveAuctionReservePriceUpdatedData
  );
  await saveAuctionEnded(ctx, reserveAuctionEndedData);
});

interface ReserveAuctionCreatedEventData {
  id: string;
  blockNumber: bigint;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  seller: string;
  sellerFundsRecipient: string;
  reserveCurrency: string;
  reservePrice: bigint;
  tokenIndex: bigint;
  firstBidTime: bigint;
  highestBid: bigint;
  highestBidder: string;
  duration: bigint;
  startTime: bigint;
  sender: string;
  address: string;
}

interface ReserveAuctionCanceledEventData {
  id: string;
  blockNumber: bigint;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  tokenIndex: bigint;
  sender: string;
  address: string;
  auction: {
    seller: string;
    reservePrice: bigint;
    sellerFundsRecipient: string;
    highestBid: bigint;
    highestBidder: string;
    duration: number;
    startTime: number;
    firstBidTime: number;
  };
}

interface ReserveAuctionBidEventData {
  id: string;
  blockNumber: bigint;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  tokenIndex: bigint;
  sender: string;
  address: string;
  auction: {
    seller: string;
    reservePrice: bigint;
    sellerFundsRecipient: string;
    highestBid: bigint;
    highestBidder: string;
    duration: number;
    startTime: number;
    firstBidTime: number;
  };
  bidAmount: bigint;
  bidder: string;
  firstBid: boolean;
  extended: boolean;
}

interface ReserveAuctionEndedEventData {
  id: string;
  blockNumber: bigint;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  tokenIndex: bigint;
  sender: string;
  address: string;
  auction: {
    seller: string;
    reservePrice: bigint;
    sellerFundsRecipient: string;
    highestBid: bigint;
    highestBidder: string;
    duration: number;
    startTime: number;
    firstBidTime: number;
  };
  bidAmount: bigint;
  bidder: string;
  firstBid: boolean;
  extended: boolean;
  winner: string;
}

interface ReserveAuctionReservePriceUpdatedEventData {
  id: string;
  blockNumber: bigint;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenId: bigint;
  tokenIndex: bigint;
  sender: string;
  address: string;
  auction: {
    seller: string;
    reservePrice: bigint;
    sellerFundsRecipient: string;
    highestBid: bigint;
    highestBidder: string;
    duration: number;
    startTime: number;
    firstBidTime: number;
  };
  reservePrice: bigint;
}

function handleReserveAuctionReservePriceUpdated(
  ctx: Context,
  log: _Log
): ReserveAuctionReservePriceUpdatedEventData {
  let { tokenContract, tokenId, auction } =
    reserveAuctionCoreEthContract.events.AuctionReservePriceUpdated.decode(log);

  let reserveAuctionReservePriceUpdated: ReserveAuctionReservePriceUpdatedEventData =
    {
      id: log.id,
      blockNumber: BigInt(log.block.height),
      blockTimestamp: new Date(log.block.timestamp),
      transactionHash: log.transaction!.hash,
      tokenContract: tokenContract,
      tokenId: BigInt(tokenId),
      tokenIndex: BigInt(tokenId),
      sender: log.transaction!.from || auction.highestBidder,
      address: log.address,
      auction: auction,
      reservePrice: BigInt(auction.reservePrice),
    };

  return reserveAuctionReservePriceUpdated;
}

function handleReserveAuctionEnded(
  ctx: Context,
  log: _Log
): ReserveAuctionEndedEventData {
  let { tokenContract, tokenId, auction } =
    reserveAuctionCoreEthContract.events.AuctionEnded.decode(log);

  let reserveAuctionEnded: ReserveAuctionEndedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    blockTimestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: BigInt(tokenId),
    sender: log.transaction!.from || auction.highestBidder,
    address: log.address,
    auction: auction,
    bidAmount: BigInt(auction.highestBid),
    bidder: auction.highestBidder,
    firstBid: false,
    extended: false,
    winner: auction.highestBidder,
  };

  return reserveAuctionEnded;
}

function handleReserveAuctionBid(
  ctx: Context,
  log: _Log
): ReserveAuctionBidEventData {
  let { tokenContract, tokenId, auction, firstBid, extended } =
    reserveAuctionCoreEthContract.events.AuctionBid.decode(log);

  let reserveAuctionBid: ReserveAuctionBidEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    blockTimestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: BigInt(tokenId),
    sender: log.transaction!.from || auction.highestBidder,
    address: log.address,
    auction: auction,
    bidAmount: BigInt(auction.highestBid),
    bidder: auction.highestBidder,
    firstBid: firstBid,
    extended: extended,
  };

  return reserveAuctionBid;
}

function handleReserveAuctionCreated(
  ctx: Context,
  log: _Log
): ReserveAuctionCreatedEventData {
  let { tokenContract, tokenId, auction } =
    reserveAuctionCoreEthContract.events.AuctionCreated.decode(log);

  let reserveAuctionCreated: ReserveAuctionCreatedEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    blockTimestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: BigInt(tokenId),
    seller: auction.seller,
    sellerFundsRecipient: auction.sellerFundsRecipient,
    reserveCurrency: ZERO_ADDRESS,
    reservePrice: BigInt(auction.reservePrice),
    firstBidTime: BigInt(auction.firstBidTime),
    highestBid: BigInt(auction.highestBid),
    highestBidder: auction.highestBidder,
    duration: BigInt(auction.duration),
    startTime: BigInt(auction.startTime),
    sender: auction.seller,
    address: RESERVE_AUCTION_CORE_ETH_ADDRESS,
  };

  return reserveAuctionCreated;
}

function handleReserveAuctionCanceled(
  ctx: Context,
  log: _Log
): ReserveAuctionCanceledEventData {
  let { tokenContract, tokenId, auction } =
    reserveAuctionCoreEthContract.events.AuctionCanceled.decode(log);

  let reserveAuctionCanceled: ReserveAuctionCanceledEventData = {
    id: log.id,
    blockNumber: BigInt(log.block.height),
    blockTimestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: tokenContract,
    tokenId: BigInt(tokenId),
    tokenIndex: BigInt(tokenId),
    sender: ZERO_ADDRESS,
    address: RESERVE_AUCTION_CORE_ETH_ADDRESS,
    auction: auction,
  };

  return reserveAuctionCanceled;
}

async function saveAuctionReservePriceUpdated(
  ctx: Context,
  auctionReservePriceUpdatedsData: ReserveAuctionReservePriceUpdatedEventData[]
) {
  let auctionIds: Set<string> = new Set();

  for (let auctionReservePriceUpdated of auctionReservePriceUpdatedsData) {
    auctionIds.add(
      formatAuctionIndex(
        auctionReservePriceUpdated.tokenIndex,
        auctionReservePriceUpdated.tokenContract,
        BigInt(auctionReservePriceUpdated.auction.startTime)
      )
    );
  }

  let auctionReservePriceUpdateds: V3AuctionPriceUpdatedEvent[] = [];

  let existingAuctions = await ctx.store
    .findBy(V3Auction, { id: In([...auctionIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionReservePriceUpdated of auctionReservePriceUpdatedsData) {
    let auction = existingAuctions.get(
      formatAuctionIndex(
        auctionReservePriceUpdated.tokenIndex,
        auctionReservePriceUpdated.tokenContract,
        BigInt(auctionReservePriceUpdated.auction.startTime)
      )
    );

    if (auction == null) {
      auction = new V3Auction({
        id: formatAuctionIndex(
          auctionReservePriceUpdated.tokenIndex,
          auctionReservePriceUpdated.tokenContract,
          BigInt(auctionReservePriceUpdated.auction.startTime)
        ),
        tokenContract: auctionReservePriceUpdated.tokenContract,
        tokenIndex: auctionReservePriceUpdated.tokenIndex,
        seller: auctionReservePriceUpdated.auction.seller,
        sellerFundsRecipient:
          auctionReservePriceUpdated.auction.sellerFundsRecipient,
        currencyAddress: ZERO_ADDRESS,
        reservePrice: BigInt(auctionReservePriceUpdated.auction.reservePrice),
        firstBidTimestamp: new Date(
          auctionReservePriceUpdated.auction.firstBidTime
        ),
        createdAtBlockNumber: auctionReservePriceUpdated.blockNumber,
        createdAtTimestamp: auctionReservePriceUpdated.blockTimestamp,
        createdAtTxHash: auctionReservePriceUpdated.transactionHash,
        duration: BigInt(auctionReservePriceUpdated.auction.duration),
        startTimestamp: new Date(
          auctionReservePriceUpdated.auction.startTime * 1000
        ),
        status: V3AuctionStatus.CREATED,
        tokenId: auctionReservePriceUpdated.tokenId.toString(),
        moduleAddress: RESERVE_AUCTION_CORE_ETH_ADDRESS,
      });

      existingAuctions.set(auction.id, auction);
    }

    let auctionReservePriceEvent = new V3AuctionPriceUpdatedEvent({
      id: auctionReservePriceUpdated.id,
      auction: auction,
      blockNumber: auctionReservePriceUpdated.blockNumber,
      timestamp: auctionReservePriceUpdated.blockTimestamp,
      tokenId: auctionReservePriceUpdated.tokenId.toString(),
      tokenIndex: auctionReservePriceUpdated.tokenIndex,
      tokenContract: auctionReservePriceUpdated.tokenContract,
      transactionHash: auctionReservePriceUpdated.transactionHash,
      reservePrice: BigInt(auctionReservePriceUpdated.auction.reservePrice),
      prevAmount: BigInt(auction.reservePrice),
      amount: BigInt(auctionReservePriceUpdated.auction.reservePrice),
      sender: auctionReservePriceUpdated.sender,
    });
    auction.reservePrice = BigInt(
      auctionReservePriceUpdated.auction.reservePrice
    );
    auctionReservePriceUpdateds.push(auctionReservePriceEvent);
  }

  await ctx.store.save(auctionReservePriceUpdateds);
  await ctx.store.save([...existingAuctions.values()]);
}

async function saveAuctionEnded(
  ctx: Context,
  auctionEndedsData: ReserveAuctionEndedEventData[]
) {
  let auctionIds: Set<string> = new Set();

  for (let auctionEnded of auctionEndedsData) {
    auctionIds.add(
      formatAuctionIndex(
        auctionEnded.tokenIndex,
        auctionEnded.tokenContract,
        BigInt(auctionEnded.auction.startTime)
      )
    );
  }

  let auctionEndeds: V3AuctionEndedEvent[] = [];

  let existingAuctions = await ctx.store
    .findBy(V3Auction, { id: In([...auctionIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionEnded of auctionEndedsData) {
    let auction = existingAuctions.get(
      formatAuctionIndex(
        auctionEnded.tokenIndex,
        auctionEnded.tokenContract,
        BigInt(auctionEnded.auction.startTime)
      )
    );

    if (auction == null) {
      auction = new V3Auction({
        id: formatAuctionIndex(
          auctionEnded.tokenIndex,
          auctionEnded.tokenContract,
          BigInt(auctionEnded.auction.startTime)
        ),
        tokenContract: auctionEnded.tokenContract,
        tokenId: auctionEnded.tokenId.toString(),
        tokenIndex: auctionEnded.tokenIndex,
        seller: auctionEnded.auction.seller,
        sellerFundsRecipient: auctionEnded.auction.sellerFundsRecipient,
        currencyAddress: ZERO_ADDRESS,
        reservePrice: auctionEnded.auction.reservePrice,
        firstBidTimestamp: new Date(auctionEnded.auction.firstBidTime),
        currentBidAmount: auctionEnded.auction.highestBid,
        currentBidder: auctionEnded.auction.highestBidder,
        duration: BigInt(auctionEnded.auction.duration),
        startTimestamp: new Date(auctionEnded.auction.startTime * 1000),
      });

      existingAuctions.set(auction.id, auction);
    }

    auction.winner = auctionEnded.winner;
    auction.currentBidAmount = auctionEnded.bidAmount;
    auction.currentBidder = auctionEnded.bidder;
    auction.finalizedAtBlockNumber = auctionEnded.blockNumber;
    auction.finalizedAtTimestamp = auctionEnded.blockTimestamp;
    auction.finalizedAtTxHash = auctionEnded.transactionHash;
    auction.status = V3AuctionStatus.FINALIZED;

    let auctionEndedEvent = new V3AuctionEndedEvent({
      id: auctionEnded.id,
      blockNumber: auctionEnded.blockNumber,
      timestamp: auctionEnded.blockTimestamp,
      transactionHash: auctionEnded.transactionHash,
      tokenContract: auctionEnded.tokenContract,
      tokenId: auctionEnded.tokenId.toString(),
      tokenIndex: auctionEnded.tokenIndex,
      sender: auctionEnded.sender,
      auction: auction,
    });

    auctionEndeds.push(auctionEndedEvent);
  }

  await ctx.store.save(auctionEndeds);
  await ctx.store.save([...existingAuctions.values()]);
}

async function saveAuctionBid(
  ctx: Context,
  auctionBidsData: ReserveAuctionBidEventData[]
) {
  let auctionIds: Set<string> = new Set();

  for (let auctionBid of auctionBidsData) {
    auctionIds.add(
      formatAuctionIndex(
        auctionBid.tokenIndex,
        auctionBid.tokenContract,
        BigInt(auctionBid.auction.startTime)
      )
    );
  }

  let auctionBids: V3AuctionBidEvent[] = [];
  let auctionBidEntities: V3AuctionBid[] = [];

  let existingAuctions = await ctx.store
    .findBy(V3Auction, { id: In([...auctionIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionBid of auctionBidsData) {
    let auction = existingAuctions.get(
      formatAuctionIndex(
        auctionBid.tokenIndex,
        auctionBid.tokenContract,
        BigInt(auctionBid.auction.startTime)
      )
    );

    if (auction == null) {
      auction = new V3Auction({
        id: formatAuctionIndex(
          auctionBid.tokenIndex,
          auctionBid.tokenContract,
          BigInt(auctionBid.auction.startTime)
        ),
        tokenContract: auctionBid.tokenContract,
        tokenIndex: auctionBid.tokenIndex,
        seller: auctionBid.auction.seller,
        sellerFundsRecipient: auctionBid.auction.sellerFundsRecipient,
        currencyAddress: ZERO_ADDRESS,
        reservePrice: BigInt(auctionBid.auction.reservePrice),
        firstBidTimestamp: new Date(auctionBid.auction.firstBidTime),
        currentBidAmount: auctionBid.auction.highestBid,
        currentBidder: auctionBid.auction.highestBidder,
        duration: BigInt(auctionBid.auction.duration),
        startTimestamp: new Date(auctionBid.auction.startTime * 1000),
        createdAtTimestamp: auctionBid.blockTimestamp,
        createdAtBlockNumber: auctionBid.blockNumber,
        createdAtTxHash: auctionBid.transactionHash,
        status: V3AuctionStatus.ACTIVE,
        tokenId: auctionBid.tokenId.toString(),
      });

      existingAuctions.set(auction.id, auction);
    }

    let bidEvent = new V3AuctionBidEvent({
      id: auctionBid.id,
      auction: auction,
      bidder: auctionBid.bidder,
      amount: auctionBid.bidAmount,
      tokenId: auctionBid.tokenId.toString(),
      tokenIndex: auctionBid.tokenIndex,
      tokenContract: auctionBid.tokenContract,
      firstBid: auctionBid.firstBid,
      extended: auctionBid.extended,
      blockNumber: auctionBid.blockNumber,
      timestamp: auctionBid.blockTimestamp,
      transactionHash: auctionBid.transactionHash,
    });

    auctionBids.push(bidEvent);

    let bid = new V3AuctionBid({
      id: auctionBid.id,
      auction: auction,
      bidder: auctionBid.bidder,
      amount: auctionBid.bidAmount,
      firstBid: auctionBid.firstBid,
      extended: auctionBid.extended,
      tokenId: auctionBid.tokenId.toString(),
      tokenIndex: auctionBid.tokenIndex,
      tokenContract: auctionBid.tokenContract,
      createdAtTimestamp: auctionBid.blockTimestamp,
      createdAtBlockNumber: auctionBid.blockNumber,
      createdAtTxHash: auctionBid.transactionHash,
    });

    auctionBidEntities.push(bid);

    if (auctionBid.firstBid) {
      auction.firstBidTimestamp = auctionBid.blockTimestamp;
      auction.expectedEndTimestamp = new Date(
        (Number(auctionBid.auction.firstBidTime) +
          Number(auctionBid.auction.duration)) *
          1000
      );
    }

    auction.status = V3AuctionStatus.ACTIVE;
    auction.currentBidder = auctionBid.bidder;
    auction.currentBidAmount = auctionBid.bidAmount;
    if (auctionBid.extended) {
      // add 15 minutes to the auction
      const extensionTime =
        Number(auction.expectedEndTimestamp?.getTime()) +
        Number(15 * 60) * 1000;
      auction.expectedEndTimestamp = new Date(extensionTime);
    }
    auction.currentBid = bid;
  }

  await ctx.store.save(auctionBids);
  await ctx.store.save(auctionBidEntities);
  await ctx.store.save([...existingAuctions.values()]);
}
async function saveAuctionCanceled(
  ctx: Context,
  auctionCanceledsData: ReserveAuctionCanceledEventData[]
) {
  let auctionIds: Set<string> = new Set();

  for (let auctionCanceled of auctionCanceledsData) {
    auctionIds.add(
      formatAuctionIndex(
        auctionCanceled.tokenIndex,
        auctionCanceled.tokenContract,
        BigInt(auctionCanceled.auction.startTime)
      )
    );
  }

  let auctionCanceleds: V3AuctionCanceledEvent[] = [];

  let existingAuctions = await ctx.store
    .findBy(V3Auction, { id: In([...auctionIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionCanceled of auctionCanceledsData) {
    let auction = existingAuctions.get(
      formatAuctionIndex(
        auctionCanceled.tokenIndex,
        auctionCanceled.tokenContract,
        BigInt(auctionCanceled.auction.startTime)
      )
    );

    if (auction == null) {
      auction = new V3Auction({
        id: formatAuctionIndex(
          auctionCanceled.tokenIndex,
          auctionCanceled.tokenContract,
          BigInt(auctionCanceled.auction.startTime)
        ),
        tokenContract: auctionCanceled.tokenContract,
        tokenId: auctionCanceled.tokenId.toString(),
        tokenIndex: auctionCanceled.tokenIndex,
        seller: auctionCanceled.auction.seller,
        sellerFundsRecipient: auctionCanceled.auction.sellerFundsRecipient,
        currencyAddress: ZERO_ADDRESS,
        reservePrice: BigInt(auctionCanceled.auction.reservePrice),
        duration: BigInt(auctionCanceled.auction.duration),
        startTimestamp: new Date(
          Number(auctionCanceled.auction.startTime) * 1000
        ),
        status: V3AuctionStatus.CANCELED,
        createdAtTimestamp: auctionCanceled.blockTimestamp,
        createdAtBlockNumber: auctionCanceled.blockNumber,
        createdAtTxHash: auctionCanceled.transactionHash,
        canceledAtBlockNumber: auctionCanceled.blockNumber,
        canceledAtTimestamp: auctionCanceled.blockTimestamp,
        canceledAtTxHash: auctionCanceled.transactionHash,
        moduleAddress: RESERVE_AUCTION_CORE_ETH_ADDRESS,
        expectedEndTimestamp: new Date(
          (Number(auctionCanceled.auction.startTime) +
            Number(auctionCanceled.auction.duration)) *
            1000
        ),
      });

      existingAuctions.set(auction.id, auction);
    }

    let auctionCanceledEvent = new V3AuctionCanceledEvent({
      id: auctionCanceled.id,
      auction: auction,
      blockNumber: auctionCanceled.blockNumber,
      timestamp: auctionCanceled.blockTimestamp,
      transactionHash: auctionCanceled.transactionHash,
      sender: auctionCanceled.sender,
      tokenContract: auctionCanceled.tokenContract,
      tokenId: auctionCanceled.tokenId.toString(),
      tokenIndex: auctionCanceled.tokenIndex,
    });

    auction.status = V3AuctionStatus.CANCELED;
    auction.canceledAtBlockNumber = auctionCanceled.blockNumber;
    auction.canceledAtTimestamp = auctionCanceled.blockTimestamp;
    auction.canceledAtTxHash = auctionCanceled.transactionHash;

    auctionCanceleds.push(auctionCanceledEvent);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionCanceleds);
}

async function saveAuctionCreated(
  ctx: Context,
  auctionCreatedsData: ReserveAuctionCreatedEventData[]
) {
  let auctionIds: Set<string> = new Set();

  for (let auctionCreated of auctionCreatedsData) {
    auctionIds.add(
      formatAuctionIndex(
        auctionCreated.tokenIndex,
        auctionCreated.tokenContract,
        auctionCreated.startTime
      )
    );
  }

  let auctionCreateds: V3AuctionCreatedEvent[] = [];

  let existingAuctions = await ctx.store
    .findBy(V3Auction, { id: In([...auctionIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionCreated of auctionCreatedsData) {
    let auction = existingAuctions.get(
      formatAuctionIndex(
        auctionCreated.tokenIndex,
        auctionCreated.tokenContract,
        auctionCreated.startTime
      )
    );

    if (auction == null) {
      auction = new V3Auction({
        id: formatAuctionIndex(
          auctionCreated.tokenIndex,
          auctionCreated.tokenContract,
          auctionCreated.startTime
        ),
        currencyAddress: auctionCreated.reserveCurrency,
        reservePrice: auctionCreated.reservePrice,
        duration: auctionCreated.duration,
        tokenContract: auctionCreated.tokenContract,
        seller: auctionCreated.seller,
        sellerFundsRecipient: auctionCreated.sellerFundsRecipient,
        startTimestamp: new Date(Number(auctionCreated.startTime) * 1000),
        tokenId: auctionCreated.tokenId.toString(),
        tokenIndex: auctionCreated.tokenIndex,
        createdAtTxHash: auctionCreated.transactionHash,
        createdAtBlockNumber: auctionCreated.blockNumber,
        createdAtTimestamp: auctionCreated.blockTimestamp,
        status: V3AuctionStatus.CREATED,
        moduleAddress: auctionCreated.address,
      });

      existingAuctions.set(auction.id, auction);
    }

    let auctionCreatedEvent = new V3AuctionCreatedEvent({
      id: auctionCreated.id,
      auction: auction,
      blockNumber: auctionCreated.blockNumber,
      timestamp: auctionCreated.blockTimestamp,
      transactionHash: auctionCreated.transactionHash,
      tokenIndex: auctionCreated.tokenIndex,
      tokenId: auctionCreated.tokenId.toString(),
      tokenContract: auctionCreated.tokenContract,
      sender: auctionCreated.sender,
    });
    auctionCreateds.push(auctionCreatedEvent);
  }
  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionCreateds);
}
