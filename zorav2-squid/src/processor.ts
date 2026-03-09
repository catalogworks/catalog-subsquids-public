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
import * as auctionHouse from "./abi/AuctionHouse";
import {
  V2Auction,
  V2AuctionApprovalUpdatedEvent,
  V2AuctionBidEvent,
  V2AuctionCanceledEvent,
  V2AuctionCreatedEvent,
  V2AuctionDurationExtendedEvent,
  V2AuctionEndedEvent,
  V2AuctionReservePriceUpdatedEvent,
  V2StatusType,
  V2Bid,
} from "./model";
import { In } from "typeorm";
import { ethers } from "ethers";

const AUCTIONHOUSE_ADDRESS = "0xE468cE99444174Bd3bBBEd09209577d25D1ad673";

const database = new TypeormDatabase({
  stateSchema: "zorav2",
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
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionCreated.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionCanceled.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionEnded.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionReservePriceUpdated.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionDurationExtended.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionApprovalUpdated.topic],
    transaction: true,
    range: {
      from: 12372205,
    },
  })
  .addLog({
    address: [AUCTIONHOUSE_ADDRESS],
    topic0: [auctionHouse.events.AuctionBid.topic],
    transaction: true,
    range: {
      from: 12372205,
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

function formatTokenIndex(tokenId: bigint, tokenContract: string) {
  const msg = ethers.hashMessage(`${tokenId}-${tokenContract}`);
  const hash = ethers.sha256(msg);
  return BigInt(hash);
}

processor.run(database, async (ctx) => {
  let auctionCreatedData: AuctionCreatedEventData[] = [];
  let auctionCanceledData: AuctionCanceledEventData[] = [];
  let auctionEndedData: AuctionEndedEventData[] = [];
  let auctionReservePriceUpdatedData: AuctionReservePriceUpdatedEventData[] =
    [];
  let auctionDurationExtendedData: AuctionDurationExtendedEventData[] = [];
  let auctionApprovalUpdatedData: AuctionApprovalUpdatedEventData[] = [];
  let auctionBidData: AuctionBidEventData[] = [];

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      if (log.topics[0] === auctionHouse.events.AuctionCreated.topic) {
        auctionCreatedData.push(handleAuctionCreated(ctx, log));
      } else if (log.topics[0] === auctionHouse.events.AuctionCanceled.topic) {
        auctionCanceledData.push(handleAuctionCanceled(ctx, log));
      } else if (
        log.topics[0] === auctionHouse.events.AuctionReservePriceUpdated.topic
      ) {
        auctionReservePriceUpdatedData.push(
          handleAuctionReservePriceUpdated(ctx, log)
        );
      } else if (
        log.topics[0] === auctionHouse.events.AuctionDurationExtended.topic
      ) {
        auctionDurationExtendedData.push(
          handleAuctionDurationExtended(ctx, log)
        );
      } else if (
        log.topics[0] === auctionHouse.events.AuctionApprovalUpdated.topic
      ) {
        auctionApprovalUpdatedData.push(handleAuctionApprovalUpdated(ctx, log));
      } else if (log.topics[0] === auctionHouse.events.AuctionBid.topic) {
        auctionBidData.push(handleAuctionBid(ctx, log));
      } else if (log.topics[0] === auctionHouse.events.AuctionEnded.topic) {
        auctionEndedData.push(handleAuctionEnded(ctx, log));
      }
    }
  }

  await saveAuctionCreated(ctx, auctionCreatedData);
  await saveAuctionCanceled(ctx, auctionCanceledData);
  await saveAuctionReservePriceUpdated(ctx, auctionReservePriceUpdatedData);
  await saveAuctionDurationExtended(ctx, auctionDurationExtendedData);
  await saveAuctionApprovalUpdated(ctx, auctionApprovalUpdatedData);
  await saveAuctionBid(ctx, auctionBidData);
  await saveAuctionEnded(ctx, auctionEndedData);
});

interface AuctionCreatedEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  duration: bigint;
  reservePrice: bigint;
  curator: string;
  tokenOwner: string;
  curatorFeePercentage: bigint;
  auctionCurrency: string;
  createdAtTimestamp: Date;
  createdAtBlock: number;
  transactionHash: string;
  tokenIndex: bigint;
}

interface AuctionCanceledEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenOwner: string;
  tokenIndex: bigint;
  canceledAtTimestamp: Date;
  canceledAtBlock: number;
  transactionHash: string;
}

interface AuctionEndedEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenOwner: string;
  tokenIndex: bigint;
  endedAtTimestamp: Date;
  endedAtBlock: number;
  transactionHash: string;
  winner: string;
  amount: bigint;
  curator: string;
  curatorFee: bigint;
  auctionCurrency: string;
}

interface AuctionReservePriceUpdatedEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenIndex: bigint;
  reservePrice: bigint;
  updatedAtTimestamp: Date;
  updatedAtBlock: number;
  transactionHash: string;
}

interface AuctionDurationExtendedEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenIndex: bigint;
  duration: bigint;
  extendedAtTimestamp: Date;
  extendedAtBlock: number;
  transactionHash: string;
}

interface AuctionApprovalUpdatedEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenIndex: bigint;
  approved: boolean;
  approvedAtTimestamp: Date;
  approvedAtBlock: number;
  transactionHash: string;
}

interface AuctionBidEventData {
  id: string;
  auctionId: bigint;
  tokenId: bigint;
  tokenContract: string;
  tokenIndex: bigint;
  bidder: string;
  amount: bigint;
  createdAtTimestamp: Date;
  createdAtBlock: number;
  transactionHash: string;
  firstBid: boolean;
  extended: boolean;
}

function handleAuctionBid(ctx: Context, log: _Log): AuctionBidEventData {
  let { auctionId, tokenId, tokenContract, sender, value, firstBid, extended } =
    auctionHouse.events.AuctionBid.decode(log);

  let auctionBid: AuctionBidEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    bidder: sender.toString(),
    amount: value,
    createdAtTimestamp: new Date(log.block.timestamp),
    createdAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
    firstBid: firstBid,
    extended: extended,
  };
  return auctionBid;
}

function handleAuctionApprovalUpdated(
  ctx: Context,
  log: _Log
): AuctionApprovalUpdatedEventData {
  let { auctionId, tokenId, tokenContract, approved } =
    auctionHouse.events.AuctionApprovalUpdated.decode(log);

  let auctionApprovalUpdated: AuctionApprovalUpdatedEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    approved: approved,
    approvedAtTimestamp: new Date(log.block.timestamp),
    approvedAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
  };
  return auctionApprovalUpdated;
}

function handleAuctionDurationExtended(
  ctx: Context,
  log: _Log
): AuctionDurationExtendedEventData {
  let { auctionId, tokenId, tokenContract, duration } =
    auctionHouse.events.AuctionDurationExtended.decode(log);

  let auctionDurationExtended: AuctionDurationExtendedEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    duration: duration,
    extendedAtTimestamp: new Date(log.block.timestamp),
    extendedAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
  };
  return auctionDurationExtended;
}

function handleAuctionReservePriceUpdated(
  ctx: Context,
  log: _Log
): AuctionReservePriceUpdatedEventData {
  let { auctionId, tokenId, tokenContract, reservePrice } =
    auctionHouse.events.AuctionReservePriceUpdated.decode(log);

  let auctionReservePriceUpdated: AuctionReservePriceUpdatedEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    reservePrice: reservePrice,
    updatedAtTimestamp: new Date(log.block.timestamp),
    updatedAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
  };
  return auctionReservePriceUpdated;
}

function handleAuctionEnded(ctx: Context, log: _Log): AuctionEndedEventData {
  let {
    auctionId,
    tokenOwner,
    tokenId,
    tokenContract,
    winner,
    amount,
    curator,
    curatorFee,
    auctionCurrency,
  } = auctionHouse.events.AuctionEnded.decode(log);

  let auctionEnded: AuctionEndedEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    tokenOwner: tokenOwner.toString(),
    endedAtTimestamp: new Date(log.block.timestamp),
    endedAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
    winner: winner.toString(),
    amount: amount,
    curator: curator.toString(),
    curatorFee: curatorFee,
    auctionCurrency: auctionCurrency.toString(),
  };

  return auctionEnded;
}

function handleAuctionCanceled(
  ctx: Context,
  log: _Log
): AuctionCanceledEventData {
  let { auctionId, tokenOwner, tokenId, tokenContract } =
    auctionHouse.events.AuctionCanceled.decode(log);

  let auctionCanceled: AuctionCanceledEventData = {
    id: log.id,
    auctionId: auctionId,
    tokenId: tokenId,
    tokenContract: tokenContract.toString(),
    tokenOwner: tokenOwner.toString(),
    canceledAtTimestamp: new Date(log.block.timestamp),
    canceledAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
  };

  return auctionCanceled;
}

function handleAuctionCreated(
  ctx: Context,
  log: _Log
): AuctionCreatedEventData {
  let {
    tokenId,
    tokenContract,
    duration,
    reservePrice,
    curator,
    tokenOwner,
    curatorFeePercentage,
    auctionCurrency,
    auctionId,
  } = auctionHouse.events.AuctionCreated.decode(log);

  let auctionCreated: AuctionCreatedEventData = {
    id: log.id,
    tokenId: tokenId,
    auctionId: auctionId,
    auctionCurrency: auctionCurrency.toString(),
    tokenContract: tokenContract.toString(),
    duration: duration,
    reservePrice: reservePrice,
    curator: curator.toString(),
    tokenOwner: tokenOwner.toString(),
    curatorFeePercentage: BigInt(curatorFeePercentage),
    createdAtTimestamp: new Date(log.block.timestamp),
    createdAtBlock: log.block.height,
    transactionHash: log.transaction!.hash.toString(),
    tokenIndex: formatTokenIndex(tokenId, tokenContract.toString()),
  };

  return auctionCreated;
}

async function saveAuctionBid(
  ctx: Context,
  auctionBidsData: AuctionBidEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionBid of auctionBidsData) {
    tokenIds.add(auctionBid.tokenIndex.toString());
    auctions.add(auctionBid.auctionId.toString());
  }

  let auctionBids: V2AuctionBidEvent[] = [];
  let bids: V2Bid[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  let existingBids: V2Bid[] = [];

  for (let auctionBid of auctionBidsData) {
    let auction = existingAuctions.get(auctionBid.auctionId.toString());
    let tokenId = auctionBid.tokenId;
    let auctionId = auctionBid.auctionId;

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        tokenId: tokenId,
        tokenIndex: tokenId,
        tokenContract: auctionBid.tokenContract,
        auctionId: auctionId,
      });
      existingAuctions.set(auctionId.toString(), auction);
    }

    if (auctionBid.firstBid) {
      auction.firstBidTimestamp = auctionBid.createdAtTimestamp;
      const durationInMilliseconds = Number(auction.duration) * 1000;
      auction.expectedEndTimestamp = new Date(
        auctionBid.createdAtTimestamp.getTime() + durationInMilliseconds
      );
      if (auction.status == V2StatusType.CREATED) {
        auction.status = V2StatusType.ACTIVE;
      }
    }

    /// set the previous existing bid to cancelled
    if (auction.currentBid) {
      const prevBid = auction.currentBid;
      prevBid.status = V2StatusType.CANCELED;
      prevBid.canceledAtBlockNumber = BigInt(auctionBid.createdAtBlock);
      prevBid.canceledAtTimestamp = auctionBid.createdAtTimestamp;
      prevBid.canceledAtTxHash = auctionBid.transactionHash;
      existingBids.push(prevBid);
    }

    auction.currentBidder = auctionBid.bidder;

    let bid = new V2Bid({
      id: auctionBid.id,
      createdAtTxHash: auctionBid.transactionHash,
      bidder: auctionBid.bidder,
      amount: auctionBid.amount,
      status: V2StatusType.ACTIVE,
      createdAtTimestamp: auctionBid.createdAtTimestamp,
      createdAtBlockNumber: BigInt(auctionBid.createdAtBlock),
      auction: auction,
      firstBid: auctionBid.firstBid,
      extended: auctionBid.extended,
    });
    bids.push(bid);

    auction.currentBid = bid;
    auction.currentBidAmount = bid.amount;

    let auctionBidEvent = new V2AuctionBidEvent({
      id: auctionBid.id,
      txHash: auctionBid.transactionHash,
      tokenContract: auctionBid.tokenContract,
      tokenId: auctionBid.tokenId,
      sender: auctionBid.bidder,
      value: auctionBid.amount,
      firstBid: auctionBid.firstBid,
      extended: auctionBid.extended,
      blockTimestamp: auctionBid.createdAtTimestamp,
      blockNumber: BigInt(auctionBid.createdAtBlock),
      auctionId: auctionBid.auctionId,
    });
    auctionBids.push(auctionBidEvent);
  }

  await ctx.store.save(bids);
  await ctx.store.save(auctionBids);
  await ctx.store.save([...existingBids.values()]);
  await ctx.store.save([...existingAuctions.values()]);
}

async function saveAuctionApprovalUpdated(
  ctx: Context,
  auctionApprovalUpdatedsData: AuctionApprovalUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionApprovalUpdated of auctionApprovalUpdatedsData) {
    tokenIds.add(auctionApprovalUpdated.tokenIndex.toString());
    auctions.add(auctionApprovalUpdated.auctionId.toString());
  }

  let auctionApprovalUpdateds: V2AuctionApprovalUpdatedEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionApprovalUpdated of auctionApprovalUpdatedsData) {
    let auction = existingAuctions.get(
      auctionApprovalUpdated.auctionId.toString()
    );
    let tokenId = auctionApprovalUpdated.tokenId;
    let auctionId = auctionApprovalUpdated.auctionId;

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        tokenId: tokenId,
        tokenIndex: tokenId,
        tokenContract: auctionApprovalUpdated.tokenContract,
        approved: auctionApprovalUpdated.approved,
        status: V2StatusType.ACTIVE,
        approvedAtBlockNumber: BigInt(auctionApprovalUpdated.approvedAtBlock),
        approvedAtTimestamp: auctionApprovalUpdated.approvedAtTimestamp,
        approvedAtTxHash: auctionApprovalUpdated.transactionHash,
      });

      existingAuctions.set(auctionId.toString(), auction);
    }

    auction.approved = auctionApprovalUpdated.approved;
    auction.approvedAtBlockNumber = BigInt(
      auctionApprovalUpdated.approvedAtBlock
    );
    auction.approvedAtTimestamp = auctionApprovalUpdated.approvedAtTimestamp;
    auction.approvedAtTxHash = auctionApprovalUpdated.transactionHash;

    if (auction.status == V2StatusType.PENDING && auction.approved == true) {
      auction.status = V2StatusType.ACTIVE;
    }

    let auctionApprovalUpdatedEvent = new V2AuctionApprovalUpdatedEvent({
      id: auctionApprovalUpdated.id,
      approved: auctionApprovalUpdated.approved,
      blockTimestamp: auctionApprovalUpdated.approvedAtTimestamp,
      blockNumber: BigInt(auctionApprovalUpdated.approvedAtBlock),
      txHash: auctionApprovalUpdated.transactionHash,
      tokenId: tokenId,
      tokenContract: auctionApprovalUpdated.tokenContract,
    });

    auctionApprovalUpdateds.push(auctionApprovalUpdatedEvent);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionApprovalUpdateds);
}

async function saveAuctionDurationExtended(
  ctx: Context,
  auctionDurationExtendedsData: AuctionDurationExtendedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionDurationExtended of auctionDurationExtendedsData) {
    tokenIds.add(auctionDurationExtended.tokenIndex.toString());
    auctions.add(auctionDurationExtended.auctionId.toString());
  }

  let auctionDurationExtendeds: V2AuctionDurationExtendedEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionDurationExtended of auctionDurationExtendedsData) {
    let auction = existingAuctions.get(
      auctionDurationExtended.auctionId.toString()
    );
    let tokenId = auctionDurationExtended.tokenId;
    let auctionId = auctionDurationExtended.auctionId;

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        duration: auctionDurationExtended.duration,
        tokenContract: auctionDurationExtended.tokenContract,
        tokenId: tokenId,
        tokenIndex: tokenId,
        status: V2StatusType.ACTIVE,
      });
      existingAuctions.set(auctionId.toString(), auction);
    }

    auction.duration = auctionDurationExtended.duration;
    auction.expectedEndTimestamp = new Date(
      auction.createdAtTimestamp!.getTime() +
        Number(auctionDurationExtended.duration) * 1000
    );

    let auctionDurationExtendedEvent = new V2AuctionDurationExtendedEvent({
      id: auctionDurationExtended.id,
      tokenId: tokenId,
      tokenContract: auctionDurationExtended.tokenContract,
      duration: auctionDurationExtended.duration,
      blockTimestamp: auctionDurationExtended.extendedAtTimestamp,
      blockNumber: BigInt(auctionDurationExtended.extendedAtBlock),
      txHash: auctionDurationExtended.transactionHash,
      auctionId: auctionId,
    });

    auctionDurationExtendeds.push(auctionDurationExtendedEvent);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionDurationExtendeds);
}
async function saveAuctionReservePriceUpdated(
  ctx: Context,
  auctionReservePriceUpdatedsData: AuctionReservePriceUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionReservePriceUpdated of auctionReservePriceUpdatedsData) {
    tokenIds.add(auctionReservePriceUpdated.tokenIndex.toString());
    auctions.add(auctionReservePriceUpdated.auctionId.toString());
  }

  let auctionReservePriceUpdateds: V2AuctionReservePriceUpdatedEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionReservePriceUpdatedData of auctionReservePriceUpdatedsData) {
    let tokenId = auctionReservePriceUpdatedData.tokenId;
    let auctionId = auctionReservePriceUpdatedData.auctionId;
    let auction = existingAuctions.get(auctionId.toString());

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        tokenContract: auctionReservePriceUpdatedData.tokenContract,
        tokenId: tokenId,
        auctionId: auctionId,
        tokenIndex: tokenId,
      });
      existingAuctions.set(auctionId.toString(), auction);
    }

    auction.reservePrice = auctionReservePriceUpdatedData.reservePrice;

    let auctionReservePriceUpdated = new V2AuctionReservePriceUpdatedEvent({
      id: auctionReservePriceUpdatedData.id,
      reservePrice: auctionReservePriceUpdatedData.reservePrice,
      tokenId: tokenId,
      tokenContract: auctionReservePriceUpdatedData.tokenContract,
      blockTimestamp: auctionReservePriceUpdatedData.updatedAtTimestamp,
      blockNumber: BigInt(auctionReservePriceUpdatedData.updatedAtBlock),
      txHash: auctionReservePriceUpdatedData.transactionHash,
      auctionId: auctionId,
    });

    auctionReservePriceUpdateds.push(auctionReservePriceUpdated);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionReservePriceUpdateds);
}

async function saveAuctionEnded(
  ctx: Context,
  auctionEndedsData: AuctionEndedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionEnded of auctionEndedsData) {
    tokenIds.add(auctionEnded.tokenIndex.toString());
    auctions.add(auctionEnded.auctionId.toString());
  }

  let auctionEndeds: V2AuctionEndedEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionEndedData of auctionEndedsData) {
    let tokenId = auctionEndedData.tokenId;
    let tokenIndex = auctionEndedData.tokenIndex;
    let auctionId = auctionEndedData.auctionId;

    let auction = existingAuctions.get(auctionId.toString());

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        tokenId: tokenId,
        tokenContract: auctionEndedData.tokenContract,
        currencyAddress: auctionEndedData.auctionCurrency,
        finalizedAtBlockNumber: BigInt(auctionEndedData.endedAtBlock),
        finalizedAtTimestamp: auctionEndedData.endedAtTimestamp,
        finalizedAtTxHash: auctionEndedData.transactionHash,
        curator: auctionEndedData.curator,
        winner: auctionEndedData.winner,
        status: V2StatusType.FINALIZED,
      });
      existingAuctions.set(auctionId.toString(), auction);
    }

    auction.curator = auctionEndedData.curator;
    auction.finalizedAtBlockNumber = BigInt(auctionEndedData.endedAtBlock);
    auction.finalizedAtTimestamp = auctionEndedData.endedAtTimestamp;
    auction.finalizedAtTxHash = auctionEndedData.transactionHash;
    auction.status = V2StatusType.FINALIZED;
    auction.currentBidder = auctionEndedData.winner;
    auction.winner = auctionEndedData.winner;
    auction.seller = auctionEndedData.tokenOwner;
    existingAuctions.set(auctionId.toString(), auction);

    let auctionEnded = new V2AuctionEndedEvent({
      id: auctionEndedData.id,
      tokenId: tokenId,
      tokenContract: auctionEndedData.tokenContract,
      tokenOwner: auctionEndedData.tokenOwner,
      winner: auctionEndedData.winner,
      curator: auctionEndedData.curator,
      curatorFee: auctionEndedData.curatorFee,
      amount: auctionEndedData.amount,
      auctionCurrency: auctionEndedData.auctionCurrency,
      blockTimestamp: auctionEndedData.endedAtTimestamp,
      blockNumber: BigInt(auctionEndedData.endedAtBlock),
      txHash: auctionEndedData.transactionHash,
      auctionId: auctionId,
    });

    auctionEndeds.push(auctionEnded);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionEndeds);
}

async function saveAuctionCanceled(
  ctx: Context,
  auctionCanceledsData: AuctionCanceledEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionCanceled of auctionCanceledsData) {
    tokenIds.add(auctionCanceled.tokenIndex.toString());
    auctions.add(auctionCanceled.auctionId.toString());
  }

  let auctionCanceleds: V2AuctionCanceledEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionCanceledData of auctionCanceledsData) {
    let tokenId = auctionCanceledData.tokenId;
    let tokenIndex = auctionCanceledData.tokenIndex;
    let auctionId = auctionCanceledData.auctionId;

    let auction = existingAuctions.get(auctionId.toString());

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        auctionId: auctionCanceledData.auctionId,
        seller: auctionCanceledData.tokenOwner,
        status: V2StatusType.CANCELED,
        tokenContract: auctionCanceledData.tokenContract,
        tokenId: tokenId,
        tokenIndex: tokenIndex,
      });
      existingAuctions.set(auctionId.toString(), auction);
    }

    auction.status = V2StatusType.CANCELED;
    auction.canceledAtTimestamp = auctionCanceledData.canceledAtTimestamp;
    auction.canceledAtBlockNumber = BigInt(auctionCanceledData.canceledAtBlock);
    auction.canceledAtTxHash = auctionCanceledData.transactionHash;

    let auctionCanceled = new V2AuctionCanceledEvent({
      id: auctionCanceledData.id,
      tokenId: tokenId,
      tokenContract: auctionCanceledData.tokenContract,
      tokenOwner: auctionCanceledData.tokenOwner,
      blockTimestamp: auctionCanceledData.canceledAtTimestamp,
      blockNumber: BigInt(auctionCanceledData.canceledAtBlock),
      txHash: auctionCanceledData.transactionHash,
      auctionId: auctionId,
    });

    auctionCanceleds.push(auctionCanceled);
  }

  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionCanceleds);
}

async function saveAuctionCreated(
  ctx: Context,
  auctionCreatedsData: AuctionCreatedEventData[]
) {
  let tokenIds: Set<string> = new Set();
  let auctions: Set<string> = new Set();

  for (let auctionCreated of auctionCreatedsData) {
    tokenIds.add(auctionCreated.tokenIndex.toString());
    auctions.add(auctionCreated.auctionId.toString());
  }

  let auctionCreateds: V2AuctionCreatedEvent[] = [];
  let existingAuctions = await ctx.store
    .findBy(V2Auction, { id: In([...auctions]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let auctionCreatedData of auctionCreatedsData) {
    let tokenId = auctionCreatedData.tokenId;
    let tokenContract = auctionCreatedData.tokenContract;
    let tokenIndex = auctionCreatedData.tokenIndex;
    let auctionId = auctionCreatedData.auctionId;

    let auction = existingAuctions.get(auctionId.toString());

    if (auction == null) {
      auction = new V2Auction({
        id: auctionId.toString(),
        tokenIndex: auctionCreatedData.tokenId,
        tokenContract: tokenContract,
        tokenId: tokenId,
        auctionId: auctionId,
        createdAtBlockNumber: BigInt(auctionCreatedData.createdAtBlock),
        createdAtTimestamp: auctionCreatedData.createdAtTimestamp,
        createdAtTxHash: auctionCreatedData.transactionHash,
        reservePrice: auctionCreatedData.reservePrice,
        currencyAddress: auctionCreatedData.auctionCurrency,
        curator: auctionCreatedData.curator,
        curatorFeePercentage: auctionCreatedData.curatorFeePercentage,
        duration: auctionCreatedData.duration,
        seller: auctionCreatedData.tokenOwner,
        status: V2StatusType.PENDING,
      });

      existingAuctions.set(auctionId.toString(), auction);
    }

    let auctionCreated = new V2AuctionCreatedEvent({
      id: auctionCreatedData.id,
      auctionId: auctionCreatedData.auctionId,
      duration: auctionCreatedData.duration,
      reservePrice: auctionCreatedData.reservePrice,
      curator: auctionCreatedData.curator,
      tokenOwner: auctionCreatedData.tokenOwner,
      curatorFeePercentage: auctionCreatedData.curatorFeePercentage,
      auctionCurrency: auctionCreatedData.auctionCurrency,
      blockTimestamp: auctionCreatedData.createdAtTimestamp,
      blockNumber: BigInt(auctionCreatedData.createdAtBlock),
      txHash: auctionCreatedData.transactionHash,
      tokenId: auctionCreatedData.tokenId,
      tokenContract: auctionCreatedData.tokenContract,
    });

    auctionCreateds.push(auctionCreated);
  }
  await ctx.store.save([...existingAuctions.values()]);
  await ctx.store.save(auctionCreateds);
}
