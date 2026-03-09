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
import * as erc721 from "./abi/Media";
import * as market from "./abi/Market";
import {
  Media,
  MediaTransfer,
  MetadataURIUpdatedEvent,
  ContentURIUpdatedEvent,
  V1Ask,
  V1Offer,
  V1StatusType,
  MediaMetadata,
} from "./model";
import { In } from "typeorm";
import { ethers } from "ethers";
import { isFunctionResultDecodingError } from "./abi/abi.support";
import Axios from "axios";
import https from "https";

import { catalogIds } from "./catalogids";

const MEDIA_ADDRESS = "0xabEFBc9fD2F806065b4f3C237d4b59D9A97Bcac7";
const MARKET_ADDRESS = "0xE5BFAB544ecA83849c53464F85B7164375Bdaac1";

const database = new TypeormDatabase({
  stateSchema: "zorav1",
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
    address: [MEDIA_ADDRESS],
    topic0: [erc721.events.Transfer.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MEDIA_ADDRESS],
    topic0: [erc721.events.TokenURIUpdated.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MEDIA_ADDRESS],
    topic0: [erc721.events.TokenMetadataURIUpdated.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.AskCreated.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.AskRemoved.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.BidCreated.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.BidRemoved.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.BidFinalized.topic],
    transaction: true,
    range: {
      from: 11565020,
    },
  })
  .addLog({
    address: [MARKET_ADDRESS],
    topic0: [market.events.BidShareUpdated.topic],
    transaction: true,
    range: {
      from: 11565020,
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
  return `${String(height).padStart(10, "0")}-${hash.slice(3, 8)}`;
}

processor.run(database, async (ctx) => {
  let transfersData: MediaTransferEventData[] = [];
  let tokenURIUpdatedData: TokenURIUpdatedEventData[] = [];
  let metadataURIUpdatedData: MetadataURIUpdatedEventData[] = [];
  let askCreatedData: AskCreatedEventData[] = [];
  let askRemovedData: AskRemovedEventData[] = [];
  let bidCreatedData: BidCreatedEventData[] = [];
  let bidRemovedData: BidRemovedEventData[] = [];
  let bidFinalizedData: BidFinalizedEventData[] = [];
  let bidShareUpdatedData: BidShareUpdatedEventData[] = [];

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      if (
        log.address.toLowerCase() !== MEDIA_ADDRESS.toLowerCase() &&
        log.address.toLowerCase() !== MARKET_ADDRESS.toLowerCase()
      )
        continue;

      if (log.topics[0] === erc721.events.Transfer.topic) {
        let { tokenId } = erc721.events.Transfer.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          transfersData.push(handleMediaTransfer(ctx, log));
        }
      }
      if (log.topics[0] === erc721.events.TokenURIUpdated.topic) {
        let { _tokenId } = erc721.events.TokenURIUpdated.decode(log);
        if (catalogIds.includes(_tokenId.toString())) {
          tokenURIUpdatedData.push(handleTokenURIUpdated(ctx, log));
        }
      }
      if (log.topics[0] === erc721.events.TokenMetadataURIUpdated.topic) {
        let { _tokenId } = erc721.events.TokenMetadataURIUpdated.decode(log);
        if (catalogIds.includes(_tokenId.toString())) {
          metadataURIUpdatedData.push(handleMetadataURIUpdated(ctx, log));
        }
      }
      if (log.topics[0] === market.events.AskCreated.topic) {
        let { tokenId } = market.events.AskCreated.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          askCreatedData.push(handleAskCreated(ctx, log));
        }
      }

      if (log.topics[0] === market.events.AskRemoved.topic) {
        let { tokenId } = market.events.AskRemoved.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          askRemovedData.push(handleAskRemoved(ctx, log));
        }
      }

      if (log.topics[0] === market.events.BidCreated.topic) {
        let { tokenId } = market.events.BidCreated.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          bidCreatedData.push(handleBidCreated(ctx, log));
        }
      }

      if (log.topics[0] === market.events.BidRemoved.topic) {
        let { tokenId } = market.events.BidRemoved.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          bidRemovedData.push(handleBidRemoved(ctx, log));
        }
      }
      if (log.topics[0] === market.events.BidFinalized.topic) {
        let { tokenId } = market.events.BidFinalized.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          bidFinalizedData.push(handleBidFinalized(ctx, log));
        }
      }
      if (log.topics[0] === market.events.BidShareUpdated.topic) {
        let { tokenId } = market.events.BidShareUpdated.decode(log);
        if (catalogIds.includes(tokenId.toString())) {
          bidShareUpdatedData.push(handleBidShareUpdated(ctx, log));
        }
      }
    }
  }

  await saveMediaTransfers(ctx, transfersData);
  await saveTokenURIUpdated(ctx, tokenURIUpdatedData);
  await saveMetadataURIUpdated(ctx, metadataURIUpdatedData);
  await saveBidCreated(ctx, bidCreatedData);
  await saveBidRemoved(ctx, bidRemovedData);
  await saveBidFinalized(ctx, bidFinalizedData);
  await saveAskCreated(ctx, askCreatedData);
  await saveAskRemoved(ctx, askRemovedData);
  await saveBidShareUpdated(ctx, bidShareUpdatedData);
});

interface MediaTransferEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  from: string;
  to: string;
  tokenIndex: bigint;
}

interface TokenURIUpdatedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  from: string;
  to: string;
  owner: string;
}
interface MetadataURIUpdatedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  from: string;
  to: string;
  owner: string;
}

interface AskCreatedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  amount: bigint;
  currency: string;
}

interface AskRemovedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  amount: bigint;
  currency: string;
}

interface BidCreatedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  amount: bigint;
  currency: string;
  bidder: string;
  sellOnShare: bigint;
}

interface BidRemovedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  amount: bigint;
  currency: string;
  bidder: string;
  sellOnShare: bigint;
}

interface BidFinalizedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  amount: bigint;
  currency: string;
  bidder: string;
  seller: string;
  sellOnShare: bigint;
}

interface BidShareUpdatedEventData {
  id: string;
  blockNumber: number;
  timestamp: Date;
  txHash: string;
  tokenIndex: bigint;
  tokenId: bigint;
  prevMediaOwnerBidShare: bigint;
  creatorBidShare: bigint;
  ownerBidShare: bigint;
}

function handleAskRemoved(ctx: Context, log: _Log): AskRemovedEventData {
  let { tokenId, ask } = market.events.AskRemoved.decode(log);

  let askRemoved: AskRemovedEventData = {
    id: log.id,
    tokenIndex: tokenId,
    tokenId: tokenId,
    amount: ask.amount,
    currency: ask.currency,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
  };

  return askRemoved;
}

function handleMediaTransfer(ctx: Context, log: _Log): MediaTransferEventData {
  let { from, to, tokenId } = erc721.events.Transfer.decode(log);

  let transfer: MediaTransferEventData = {
    id: log.id,
    tokenIndex: tokenId,
    from,
    to,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
  };

  return transfer;
}

function handleTokenURIUpdated(
  ctx: Context,
  log: _Log
): TokenURIUpdatedEventData {
  let { _tokenId, owner, _uri } = erc721.events.TokenURIUpdated.decode(log);

  ctx.log.info(
    `TokenURIUpdated: tokenId:${_tokenId} owner:${owner} uri:${_uri}`
  );

  let transfer: TokenURIUpdatedEventData = {
    id: log.id,
    tokenIndex: _tokenId,
    from: "",
    to: _uri,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    owner,
  };

  return transfer;
}

function handleMetadataURIUpdated(
  ctx: Context,
  log: _Log
): MetadataURIUpdatedEventData {
  let { _tokenId, owner, _uri } =
    erc721.events.TokenMetadataURIUpdated.decode(log);

  let transfer: MetadataURIUpdatedEventData = {
    id: log.id,
    tokenIndex: _tokenId,
    from: "",
    to: _uri,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    owner,
  };

  return transfer;
}

function handleAskCreated(ctx: Context, log: _Log): AskCreatedEventData {
  let { tokenId, ask } = market.events.AskCreated.decode(log);

  let transfer: AskCreatedEventData = {
    id: log.id,
    tokenIndex: tokenId,
    tokenId: tokenId,
    amount: ask.amount,
    currency: ask.currency,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
  };
  return transfer;
}

function handleBidCreated(ctx: Context, log: _Log): BidCreatedEventData {
  let { tokenId, bid } = market.events.BidCreated.decode(log);

  let bidCreated: BidCreatedEventData = {
    id: `${bid.bidder}-${tokenId}-${bid.amount}`,
    tokenIndex: tokenId,
    tokenId: tokenId,
    amount: bid.amount,
    currency: bid.currency,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    bidder: bid.bidder,
    sellOnShare: BigInt(bid.sellOnShare[0]),
  };
  return bidCreated;
}

function handleBidRemoved(ctx: Context, log: _Log): BidRemovedEventData {
  let { tokenId, bid } = market.events.BidRemoved.decode(log);

  let bidRemoved: BidRemovedEventData = {
    id: `${bid.bidder}-${tokenId}-${bid.amount}`,
    tokenIndex: tokenId,
    tokenId: tokenId,
    amount: bid.amount,
    currency: bid.currency,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    bidder: bid.bidder,
    sellOnShare: BigInt(bid.sellOnShare[0]),
  };
  return bidRemoved;
}

function handleBidFinalized(ctx: Context, log: _Log): BidFinalizedEventData {
  let { tokenId, bid } = market.events.BidFinalized.decode(log);

  let bidFinalized: BidFinalizedEventData = {
    id: `${bid.bidder}-${tokenId}-${bid.amount}`,
    tokenIndex: tokenId,
    tokenId: tokenId,
    amount: bid.amount,
    currency: bid.currency,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    bidder: bid.bidder,
    sellOnShare: BigInt(bid.sellOnShare[0]),
    seller: bid.recipient,
  };
  return bidFinalized;
}

function handleBidShareUpdated(
  ctx: Context,
  log: _Log
): BidShareUpdatedEventData {
  let { tokenId, bidShares } = market.events.BidShareUpdated.decode(log);

  let bidShareUpdated: BidShareUpdatedEventData = {
    id: log.id,
    tokenIndex: tokenId,
    tokenId: tokenId,
    timestamp: new Date(log.block.timestamp),
    blockNumber: log.block.height,
    txHash: log.transaction!.hash,
    creatorBidShare: BigInt(bidShares.creator.value),
    ownerBidShare: BigInt(bidShares.owner.value),
    prevMediaOwnerBidShare: BigInt(bidShares.prevOwner.value),
  };
  return bidShareUpdated;
}

async function saveBidShareUpdated(
  ctx: Context,
  bidShareUpdatedsData: BidShareUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let bidShareUpdated of bidShareUpdatedsData) {
    tokenIds.add(bidShareUpdated.tokenIndex.toString());
  }

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let bidShareUpdatedData of bidShareUpdatedsData) {
    let tokenId = bidShareUpdatedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let contract = new erc721.Contract(
      ctx,
      { height: bidShareUpdatedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    token.royaltyBPS = bidShareUpdatedData.creatorBidShare;
    token.ownerSlice = bidShareUpdatedData.ownerBidShare;
    token.prevOwnerSlice = bidShareUpdatedData.prevMediaOwnerBidShare;
  }

  await ctx.store.save([...tokens.values()]);
}

async function saveBidFinalized(
  ctx: Context,
  bidFinalizedsData: BidFinalizedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let bidFinalized of bidFinalizedsData) {
    tokenIds.add(bidFinalized.tokenIndex.toString());
  }

  let bidFinalizeds: V1Offer[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let bids = await ctx.store
    .findBy(V1Offer, { id: In([...bidFinalizedsData.map((i) => i.id)]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let bidFinalizedData of bidFinalizedsData) {
    let tokenId = bidFinalizedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let bid = bids.get(bidFinalizedData.id);
    let contract = new erc721.Contract(
      ctx,
      { height: bidFinalizedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    let bidFinalized: V1Offer;

    if (bid == null) {
      // check if the offer entity exists but the price has changed
      let checkIfOfferExists = await ctx.store
        .findBy(V1Offer, {
          offerer: bidFinalizedData.bidder,
          status: V1StatusType.CREATED,
          tokenId: tokenId,
        })
        .then((q) => q[0]);

      if (checkIfOfferExists == null) {
        bid = new V1Offer({
          id: bidFinalizedData.id,
          media: token,
          amount: bidFinalizedData.amount,
          currencyAddress: bidFinalizedData.currency,
          finalizedAtTimestamp: bidFinalizedData.timestamp,
          finalizedAtBlockNumber: BigInt(bidFinalizedData.blockNumber),
          finalizedAtTxHash: bidFinalizedData.txHash,
          createdAtBlockNumber: BigInt(bidFinalizedData.blockNumber),
          createdAtTimestamp: bidFinalizedData.timestamp,
          createdAtTxHash: bidFinalizedData.txHash,
          offerer: bidFinalizedData.bidder,
          slice: bidFinalizedData.sellOnShare,
          recipient: bidFinalizedData.seller,
          status: V1StatusType.FINALIZED,
          tokenContract: token.tokenContract ?? MEDIA_ADDRESS,
          tokenId: tokenId,
          tokenIndex: BigInt(tokenId),
        });
        bids.set(bidFinalizedData.id, bid);
      } else {
        ctx.log.info(
          `existing offer found for ${
            bidFinalizedData.id
          }, ${bidFinalizedData.tokenIndex.toString()}}`
        );
        bid = checkIfOfferExists;
        bids.set(bidFinalizedData.id, bid);
      }
    }

    bid.amount = bidFinalizedData.amount;
    bid.finalizedAtTimestamp = bidFinalizedData.timestamp;
    bid.finalizedAtBlockNumber = BigInt(bidFinalizedData.blockNumber);
    bid.finalizedAtTxHash = bidFinalizedData.txHash;
    bid.status = V1StatusType.FINALIZED;
    bid.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
  }
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save([...bids.values()]);
  await ctx.store.save(bidFinalizeds);
}

async function saveBidRemoved(
  ctx: Context,
  bidRemovedsData: BidRemovedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let bidRemoved of bidRemovedsData) {
    tokenIds.add(bidRemoved.tokenIndex.toString());
  }

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let bids = await ctx.store
    .findBy(V1Offer, { id: In([...bidRemovedsData.map((i) => i.id)]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let bidRemovedData of bidRemovedsData) {
    let tokenId = bidRemovedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let bid = bids.get(bidRemovedData.id);
    let contract = new erc721.Contract(
      ctx,
      { height: bidRemovedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    if (bid == null) {
      // check if the offer entity exists but the price has changed
      let checkIfOfferExists = await ctx.store
        .findBy(V1Offer, {
          offerer: bidRemovedData.bidder,
          status: V1StatusType.CREATED,
          tokenId: tokenId,
        })
        .then((q) => q[0]);

      if (checkIfOfferExists == null) {
        bid = new V1Offer({
          id: bidRemovedData.id,
          media: token,
          offerer: bidRemovedData.bidder,
          amount: bidRemovedData.amount,
          currencyAddress: bidRemovedData.currency,
          slice: bidRemovedData.sellOnShare,
          createdAtTimestamp: bidRemovedData.timestamp,
          createdAtBlockNumber: BigInt(bidRemovedData.blockNumber),
          createdAtTxHash: bidRemovedData.txHash,
          canceledAtBlockNumber: BigInt(bidRemovedData.blockNumber),
          canceledAtTimestamp: bidRemovedData.timestamp,
          canceledAtTxHash: bidRemovedData.txHash,
          status: V1StatusType.CANCELED,
          tokenContract: token.tokenContract ?? MEDIA_ADDRESS,
          tokenId: tokenId,
          tokenIndex: BigInt(tokenId),
        });
        bids.set(bidRemovedData.id, bid);
      } else {
        ctx.log.info(
          `existing offer found for ${
            bidRemovedData.id
          }, ${bidRemovedData.tokenIndex.toString()}}`
        );
        bid = checkIfOfferExists;
        bids.set(bidRemovedData.id, bid);
      }
    }

    bid.canceledAtBlockNumber = BigInt(bidRemovedData.blockNumber);
    bid.canceledAtTimestamp = bidRemovedData.timestamp;
    bid.canceledAtTxHash = bidRemovedData.txHash;
    bid.status = V1StatusType.REMOVED;
    bid.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
  }
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save([...bids.values()]);
}

async function saveBidCreated(
  ctx: Context,
  bidCreatedsData: BidCreatedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let bidCreated of bidCreatedsData) {
    tokenIds.add(bidCreated.tokenIndex.toString());
  }

  let bidCreateds: V1Offer[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let bids = await ctx.store
    .findBy(V1Offer, { id: In([...bidCreatedsData.map((i) => i.id)]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let bidCreatedData of bidCreatedsData) {
    let tokenId = bidCreatedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let bid = bids.get(bidCreatedData.id);
    let contract = new erc721.Contract(
      ctx,
      { height: bidCreatedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    const sellerAddress = await contract.ownerOf(BigInt(tokenId)).catch((e) => {
      if (isFunctionResultDecodingError(e)) {
        return "unknown";
      } else {
        throw e;
      }
    });

    if (bid == null) {
      bid = new V1Offer({
        id: bidCreatedData.id,
        media: token,
        amount: bidCreatedData.amount,
        currencyAddress: bidCreatedData.currency,
        offerer: bidCreatedData.bidder,
        slice: bidCreatedData.sellOnShare,
        createdAtTimestamp: bidCreatedData.timestamp,
        createdAtBlockNumber: BigInt(bidCreatedData.blockNumber),
        createdAtTxHash: bidCreatedData.txHash,
        status: V1StatusType.CREATED,
        tokenContract: token.tokenContract ?? MEDIA_ADDRESS,
        tokenId: tokenId,
        tokenIndex: BigInt(tokenId),
        seller:
          sellerAddress === bidCreatedData.bidder
            ? token.prevOwner
            : sellerAddress,
      });
      bids.set(bidCreatedData.id, bid);
    }
  }
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save([...bids.values()]);
}

async function saveAskRemoved(
  ctx: Context,
  askRemovedsData: AskRemovedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let askRemoved of askRemovedsData) {
    tokenIds.add(askRemoved.tokenIndex.toString());
  }

  let askRemoveds: V1Ask[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let asks = await ctx.store
    .findBy(V1Ask, { id: In([...askRemovedsData.map((i) => i.id)]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askRemovedData of askRemovedsData) {
    let tokenId = askRemovedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let ask = asks.get(askRemovedData.id);
    let contract = new erc721.Contract(
      ctx,
      { height: askRemovedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    let askRemoved: V1Ask;

    let checkIfRelatedOfferExists = await ctx.store
      .findBy(V1Offer, {
        amount: askRemovedData.amount,
        status: V1StatusType.FINALIZED,
        tokenId: tokenId,
      })
      .then((q) => q[0]);

    if (ask == null) {
      /// check if the ask exists
      let checkIfAskExists = await ctx.store
        .findBy(V1Ask, {
          amount: askRemovedData.amount,
          status: V1StatusType.CREATED,
          tokenId: tokenId,
        })
        .then((q) => q[0]);

      /// if the ask does not exist, and the askRemovedData amount is 0, we can ignore this event
      if (
        checkIfAskExists == null &&
        askRemovedData.amount == BigInt(0) &&
        askRemovedData.currency == ethers.ZeroAddress
      ) {
        ctx.log.info(`Ignoring ask removed event for ${tokenId} with amount 0`);
        continue;
      }

      if (checkIfAskExists == null) {
        askRemoved = new V1Ask({
          id: askRemovedData.id,
          media: token,
          amount: askRemovedData.amount,
          currencyAddress: askRemovedData.currency,
          createdAtBlockNumber: BigInt(askRemovedData.blockNumber),
          createdAtTimestamp: askRemovedData.timestamp,
          createdAtTxHash: askRemovedData.txHash,
          canceledAtBlockNumber: BigInt(askRemovedData.blockNumber),
          canceledAtTimestamp: askRemovedData.timestamp,
          canceledAtTxHash: askRemovedData.txHash,
          seller: token.owner,
          status: V1StatusType.CANCELED,
          tokenContract: token.tokenContract ?? MEDIA_ADDRESS,
          tokenId: tokenId,
          tokenIndex: BigInt(tokenId),
        });
      } else {
        /// ask is finalized if there is a related offer
        if (checkIfRelatedOfferExists) {
          ctx.log.info(
            `Found related offer for ask, marking as finalized, tokenId ${tokenId} + ask found`
          );

          askRemoved = checkIfAskExists;
          askRemoved.status = V1StatusType.FINALIZED;
          askRemoved.finalizedAtBlockNumber = BigInt(
            askRemovedData.blockNumber
          );
          askRemoved.buyer = checkIfRelatedOfferExists.offerer;
          askRemoved.finalizedAtTimestamp = askRemovedData.timestamp;
          askRemoved.finalizedAtTxHash = askRemovedData.txHash;
          askRemoved.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
        } else {
          askRemoved = checkIfAskExists;
          askRemoved.status = V1StatusType.CANCELED;
          askRemoved.canceledAtBlockNumber = BigInt(askRemovedData.blockNumber);
          askRemoved.canceledAtTimestamp = askRemovedData.timestamp;
          askRemoved.canceledAtTxHash = askRemovedData.txHash;
          askRemoved.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
        }
      }
    } else {
      askRemoved = ask;

      /// if an offer exists related to this ask, its a finalized ask
      if (checkIfRelatedOfferExists) {
        ctx.log.info(
          `Found related offer for ask, marking as finalized, tokenId ${tokenId}`
        );
        askRemoved.status = V1StatusType.FINALIZED;
        askRemoved.finalizedAtBlockNumber = BigInt(askRemovedData.blockNumber);
        askRemoved.finalizedAtTimestamp = askRemovedData.timestamp;
        askRemoved.finalizedAtTxHash = askRemovedData.txHash;
        askRemoved.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
        askRemoved.buyer = checkIfRelatedOfferExists.offerer;
      } else {
        ask.canceledAtBlockNumber = BigInt(askRemovedData.blockNumber);
        ask.canceledAtTimestamp = askRemovedData.timestamp;
        ask.canceledAtTxHash = askRemovedData.txHash;
        askRemoved.status = V1StatusType.CANCELED;
        askRemoved.tokenContract = token.tokenContract ?? MEDIA_ADDRESS;
      }
    }

    askRemoveds.push(askRemoved);
  }
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save(askRemoveds);
}
async function saveAskCreated(
  ctx: Context,
  askCreatedsData: AskCreatedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let askCreated of askCreatedsData) {
    tokenIds.add(askCreated.tokenIndex.toString());
  }

  let askCreateds: V1Ask[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let asks = await ctx.store
    .findBy(V1Ask, { id: In([...askCreatedsData.map((i) => i.id)]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let askCreatedData of askCreatedsData) {
    let tokenId = askCreatedData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    let ask = asks.get(askCreatedData.id);
    let contract = new erc721.Contract(
      ctx,
      { height: askCreatedData.blockNumber },
      MEDIA_ADDRESS
    );

    if (token == null) {
      token = new Media({
        id: tokenId,
      });

      tokens.set(tokenId, token);
    }

    const sellerAddress = await contract.ownerOf(BigInt(tokenId)).catch((e) => {
      if (isFunctionResultDecodingError(e)) {
        return "unknown";
      } else {
        throw e;
      }
    });

    let askCreated = new V1Ask({
      id: askCreatedData.id,
      amount: askCreatedData.amount,
      seller: sellerAddress ? sellerAddress : token.owner,
      currencyAddress: askCreatedData.currency,
      createdAtTimestamp: askCreatedData.timestamp,
      createdAtBlockNumber: BigInt(askCreatedData.blockNumber),
      createdAtTxHash: askCreatedData.txHash,
      media: token,
      status: V1StatusType.CREATED,
      tokenContract: token.tokenContract ?? MEDIA_ADDRESS,
      tokenId: tokenId,
      tokenIndex: BigInt(tokenId),
    });

    askCreateds.push(askCreated);
  }

  await ctx.store.save([...tokens.values()]);
  await ctx.store.save(askCreateds);
}

async function saveMetadataURIUpdated(
  ctx: Context,
  tokenURIUpdatedsData: MetadataURIUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let tokenURIUpdated of tokenURIUpdatedsData) {
    tokenIds.add(tokenURIUpdated.tokenIndex.toString());
  }

  let metadataUpdates: MetadataURIUpdatedEvent[] = [];
  let mediaMetadatas: MediaMetadata[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let metadatas = await ctx.store
    .findBy(MediaMetadata, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let metadataUpdatedData of tokenURIUpdatedsData) {
    let tokenId = metadataUpdatedData.tokenIndex.toString();
    let creator = metadataUpdatedData.owner;

    let token = tokens.get(tokenId);
    let existingMetadata = metadatas.get(tokenId);
    if (token == null) {
      let contract = new erc721.Contract(
        ctx,
        { height: metadataUpdatedData.blockNumber },
        MEDIA_ADDRESS
      );

      token = new Media({
        id: tokenId,
        creator: creator,
        metadataURI: metadataUpdatedData.to,
      });

      tokens.set(tokenId, token);
    }

    if (token.metadataURI == metadataUpdatedData.to) {
      continue;
    }
    token.metadataURI = metadataUpdatedData.to;

    if (metadataUpdatedData.from == metadataUpdatedData.to) {
      continue;
    }

    if (token && token.metadataURI) {
      let metadata = await fetchMetadata(
        ctx,
        token.metadataURI
      );
      if (metadata && existingMetadata == null) {
        token.metadata = metadata;

        if (token.catalogMetadata == null) {
          const metadataBody = metadata.body;
          let parsedMetadata = new MediaMetadata({
            id: tokenId,
            version: metadataBody.version,
            title: metadataBody.title,
            artist: metadataBody.artist,
            notes: metadataBody.notes,
            duration: metadataBody.duration,
            mimeType: metadataBody.mimeType,
            trackNumber: metadataBody.trackNumber,
            artworkURI: metadataBody.artwork?.info?.uri ?? metadataBody.artwork?.uri,
            artworkMimeType: metadataBody.artwork?.info?.mimeType ?? metadataBody.artwork?.mimeType,
          });
          token.catalogMetadata = parsedMetadata;
          mediaMetadatas.push(parsedMetadata);
        }
      } else if (metadata && existingMetadata) {
        const updateBody = metadata.body ?? metadata;
        existingMetadata.version = updateBody.version;
        existingMetadata.title = updateBody.title;
        existingMetadata.artist = updateBody.artist;
        existingMetadata.notes = updateBody.notes;
        existingMetadata.duration = updateBody.duration;
        existingMetadata.mimeType = updateBody.mimeType;
        existingMetadata.trackNumber = updateBody.trackNumber;
        existingMetadata.artworkURI = updateBody.artwork?.info?.uri ?? updateBody.artwork?.uri;
        existingMetadata.artworkMimeType = updateBody.artwork?.info?.mimeType ?? updateBody.artwork?.mimeType;
        metadatas.set(tokenId, existingMetadata);
      }
    }

    let { id, blockNumber, timestamp, txHash, tokenIndex, from, to } =
      metadataUpdatedData;

    let metadataURIUpdated = new MetadataURIUpdatedEvent({
      id,
      createdAtBlockNumber: BigInt(blockNumber),
      createdAtTimestamp: timestamp,
      transactionHash: txHash,
      from: from,
      to: to,
      media: token,
    });
    metadataUpdates.push(metadataURIUpdated);
  }
  await ctx.store.save(mediaMetadatas);
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save([...metadatas.values()]);
  await ctx.store.save(metadataUpdates);
  await ctx.store.save(mediaMetadatas);
}
async function saveTokenURIUpdated(
  ctx: Context,
  tokenURIUpdatedsData: TokenURIUpdatedEventData[]
) {
  let tokenIds: Set<string> = new Set();

  for (let tokenURIUpdated of tokenURIUpdatedsData) {
    tokenIds.add(tokenURIUpdated.tokenIndex.toString());
  }

  let tokenURIUpdateds: ContentURIUpdatedEvent[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokenIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let tokenURIUpdatedData of tokenURIUpdatedsData) {
    let tokenId = tokenURIUpdatedData.tokenIndex.toString();
    let creator = tokenURIUpdatedData.owner;

    let token = tokens.get(tokenId);

    if (token == null) {
      let contract = new erc721.Contract(
        ctx,
        { height: tokenURIUpdatedData.blockNumber },
        MEDIA_ADDRESS
      );

      token = new Media({
        id: tokenId,
        creator: creator,
        contentURI: tokenURIUpdatedData.to,
      });

      tokens.set(tokenId, token);
    }

    token.contentURI = tokenURIUpdatedData.to;
    let { id, blockNumber, timestamp, txHash, tokenIndex, from, to } =
      tokenURIUpdatedData;

    let tokenURIUpdated = new ContentURIUpdatedEvent({
      id,
      createdAtBlockNumber: BigInt(blockNumber),
      createdAtTimestamp: timestamp,
      transactionHash: txHash,
      from: from,
      to: to,
      media: token,
    });
    tokenURIUpdateds.push(tokenURIUpdated);
  }
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save(tokenURIUpdateds);
}

async function saveMediaTransfers(
  ctx: Context,
  transfersData: MediaTransferEventData[]
) {
  let tokensIds: Set<string> = new Set();
  let ownersIds: Set<string> = new Set();

  for (let transferData of transfersData) {
    tokensIds.add(transferData.tokenIndex.toString());
    ownersIds.add(transferData.from);
    ownersIds.add(transferData.to);
  }

  let transfers: MediaTransfer[] = [];
  let mediaMetadatas: MediaMetadata[] = [];

  let tokens = await ctx.store
    .findBy(Media, { id: In([...tokensIds]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));

  for (let transferData of transfersData) {
    const to = transferData.to;
    const from = transferData.from;

    let tokenId = transferData.tokenIndex.toString();

    let token = tokens.get(tokenId);
    if (token == null) {
      let contract = new erc721.Contract(
        ctx,
        { height: transferData.blockNumber },
        MEDIA_ADDRESS
      );

      token = new Media({
        id: tokenId,
        tokenId: tokenId,
        transactionHash: transferData.txHash,
        tokenContract: MEDIA_ADDRESS,
        tokenIndex: BigInt(tokenId),
        prevOwner: transferData.from,
        metadataURI: await contract
          .tokenMetadataURI(transferData.tokenIndex)
          .catch((e) => {
            if (isFunctionResultDecodingError(e)) {
              return "unknown";
            } else {
              throw e;
            }
          }),
        contentHash: await contract
          .tokenContentHashes(transferData.tokenIndex)
          .catch((e) => {
            if (isFunctionResultDecodingError(e)) {
              return "unknown";
            } else {
              throw e;
            }
          }),
        contentURI: await contract
          .tokenURI(transferData.tokenIndex)
          .catch((e) => {
            if (isFunctionResultDecodingError(e)) {
              return "unknown";
            } else {
              throw e;
            }
          }),
      });
      tokens.set(token.id, token);
    }
    token.owner = transferData.to;
    if (transferData.from.toLowerCase() !== MARKET_ADDRESS.toLowerCase()) {
      token.prevOwner = transferData.from;
      token.prevOwnerSlice = token.ownerSlice;
    }
    if (token && to === ethers.ZeroAddress) {
      token.burnedAtBlockNumber = BigInt(transferData.blockNumber);
      token.burnedAtTimestamp = transferData.timestamp;
      token.burnedAtTxHash = transferData.txHash;
    }

    if (token && from === ethers.ZeroAddress) {
      token.createdAtBlockNumber = BigInt(transferData.blockNumber);
      token.createdAtTimestamp = transferData.timestamp;
      token.createdAtTxHash = transferData.txHash;
      token.creator = to;
      if (token && token.metadataURI) {
        let metadata = await fetchMetadata(
          ctx,
          token.metadataURI
        );
        if (metadata) {
          token.metadata = metadata;
          const metadataBody = metadata.body;
          let parsedMetadata = new MediaMetadata({
            id: tokenId,
            version: metadataBody.version,
            title: metadataBody.title,
            artist: metadataBody.artist,
            notes: metadataBody.notes,
            duration: metadataBody.duration,
            mimeType: metadataBody.mimeType,
            trackNumber: metadataBody.trackNumber,
            artworkURI: metadataBody.artwork?.info?.uri ?? metadataBody.artwork?.uri,
            artworkMimeType: metadataBody.artwork?.info?.mimeType ?? metadataBody.artwork?.mimeType,
          });
          token.catalogMetadata = parsedMetadata;
          mediaMetadatas.push(parsedMetadata);
        }
      }
    }

    let { id, blockNumber, txHash, timestamp } = transferData;

    let transfer = new MediaTransfer({
      id: id,
      createdAtBlockNumber: blockNumber,
      createdAtTimestamp: timestamp,
      transactionHash: txHash,
      from,
      to,
      media: token,
    });

    transfers.push(transfer);
  }

  await ctx.store.save(mediaMetadatas);
  await ctx.store.save([...tokens.values()]);
  await ctx.store.save(transfers);
}

export const IPFS_BASE_URL = "https://catalog.mypinata.cloud/ipfs";
export const ARWEAVE_BASE_URL = "https://gateway.irys.xyz";

export const api = Axios.create({
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
  timeout: 5000,
  httpsAgent: new https.Agent({ keepAlive: true }),
});

export const fetchMetadata = async (
  ctx: DataHandlerContext<Store, Fields>,
  uri: string
): Promise<any | null> => {
  try {
    let url: string;

    if (uri.startsWith("ar://")) {
      const arweaveId = uri.replace("ar://", "");
      url = `${ARWEAVE_BASE_URL}/${arweaveId}`;
    } else {
      // Handle IPFS URIs
      let cid = uri;
      cid = cid.replace("ipfs://", "");
      cid = cid.replace("https://ipfs.fleek.co/ipfs/", "");
      cid = cid.replace("https://ipfs.io/ipfs/", "");
      url = `${IPFS_BASE_URL}/${cid}`;
    }

    const { status, data } = await api.get(url);
    ctx.log.info(`[METADATA] ${status} URL: ${url}`);
    if (status < 400) {
      return data;
    }
  } catch (e) {
    ctx.log.warn(`[METADATA] ERROR URI: ${uri} TRY ${(e as Error).message}`);
  }
  return null;
};
