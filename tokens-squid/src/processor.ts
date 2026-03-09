import { Store, TypeormDatabase } from "@subsquid/typeorm-store";
import {
  DataHandlerContext,
  EvmBatchProcessor,
  EvmBatchProcessorFields,
  BlockHeader,
  Log as _Log,
  Transaction as _Transaction,
} from "@subsquid/evm-processor";

import { TokenTransferEvent, Token } from "./model";
import * as erc721 from "./abi/ERC721";
import * as media from "./abi/Media";
import { Multicall } from "./abi/multicall";

import { catalogIds } from "./catalogids";
import { In } from "typeorm";
import { isFunctionResultDecodingError } from "./abi/abi.support";
import { lookupArchive } from "@subsquid/archive-registry";

const ZORA_MEDIA_ADDRESS = "0xabEFBc9fD2F806065b4f3C237d4b59D9A97Bcac7";
const CATALOG_ADDRESS = "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342";
const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
const MULTICALL_ADDRESS = "0x5ba1e12693dc8f9c48aad8770482f4739beed696";

const database = new TypeormDatabase({
  stateSchema: "tokens",
  isolationLevel: "SERIALIZABLE",
  supportHotBlocks: true,
});

const processor = new EvmBatchProcessor()
  .setDataSource({
    archive: lookupArchive("eth-mainnet", { release: "ArrowSquid" }),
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
    address: [ZORA_MEDIA_ADDRESS],
    topic0: [erc721.events.Transfer.topic],
    transaction: true,
    range: {
      from: 11_996_517,
    },
  })
  .addLog({
    address: [CATALOG_ADDRESS],
    topic0: [erc721.events.Transfer.topic],
    transaction: true,
    range: {
      from: 14_566_826,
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

processor.run(database, async (ctx) => {
  let transferData: TransferEventData[] = [];

  for (let block of ctx.blocks) {
    for (let log of block.logs) {
      if (
        log.address.toLowerCase() !== ZORA_MEDIA_ADDRESS.toLowerCase() &&
        log.address.toLowerCase() !== CATALOG_ADDRESS.toLowerCase()
      ) {
        continue;
      }
      if (log.topics[0] == erc721.events.Transfer.topic) {
        ctx.log.info(`Found transfer event ${log.id}, address ${log.address}`);
        let { tokenId } = erc721.events.Transfer.decode(log);
        let { address } = log;

        if (
          address === ZORA_MEDIA_ADDRESS.toLowerCase() &&
          catalogIds.includes(tokenId.toString())
        ) {
          transferData.push(handleTransferEvent(ctx, log));
        } else if (address === CATALOG_ADDRESS.toLowerCase()) {
          transferData.push(handleTransferEvent(ctx, log));
        }
      }
    }
  }

  await saveTransfers(ctx, transferData);
});

interface TransferEventData {
  id: string;
  from: string;
  to: string;
  tokenId: string;
  blockNumber: number;
  blockTimestamp: Date;
  transactionHash: string;
  tokenContract: string;
  tokenIndex: bigint;
}

function handleTransferEvent(ctx: Context, log: _Log): TransferEventData {
  let { from, to, tokenId } = erc721.events.Transfer.decode(log);
  let { address } = log;

  return {
    id: log.id,
    from,
    to,
    tokenId: tokenId.toString(),
    blockNumber: log.block.height,
    blockTimestamp: new Date(log.block.timestamp),
    transactionHash: log.transaction!.hash,
    tokenContract: address,
    tokenIndex: tokenId,
  };
}

async function saveTransfers(ctx: Context, transfersData: TransferEventData[]) {
  let tokenidentifiers: Set<string> = new Set();

  for (let transferData of transfersData) {
    tokenidentifiers.add(
      `${transferData.tokenContract}-${transferData.tokenId}`
    );
  }

  let transfers: TokenTransferEvent[] = [];

  let tokensStore = await ctx.store
    .findBy(Token, { id: In([...tokenidentifiers]) })
    .then((q) => new Map(q.map((i) => [i.id, i])));
  let newTokens: Token[] = [];

  for (let transferData of transfersData) {
    let contract = new erc721.Contract(
      ctx,
      { height: transferData.blockNumber },
      transferData.tokenContract
    );
    let token = tokensStore.get(
      `${transferData.tokenContract}-${transferData.tokenId}`
    );

    if (token == null) {
      let inputTokenContract: string;
      if (transferData.tokenContract === ZORA_MEDIA_ADDRESS.toLowerCase()) {
        inputTokenContract = ZORA_MEDIA_ADDRESS;
      } else if (transferData.tokenContract === CATALOG_ADDRESS.toLowerCase()) {
        inputTokenContract = CATALOG_ADDRESS;
      } else {
        inputTokenContract = transferData.tokenContract;
      }
      token = new Token({
        id: `${transferData.tokenContract}-${transferData.tokenId}`,
        tokenId: transferData.tokenId,
        tokenContract: inputTokenContract,
        tokenIndex: transferData.tokenIndex,
        createdAtBlockNumber: BigInt(transferData.blockNumber),
        createdAtBlockTimestamp: transferData.blockTimestamp,
        creator: transferData.to,
        owner: transferData.to,
        createdAtTxHash: transferData.transactionHash,
        symbol: inputTokenContract === ZORA_MEDIA_ADDRESS ? "ZORA" : "RECORD",
        name:
          inputTokenContract === ZORA_MEDIA_ADDRESS ? "Zora Media" : "Catalog",
        tokenURI: await contract
          .tokenURI(transferData.tokenIndex)
          .catch((e) => {
            if (isFunctionResultDecodingError(e)) {
              return "unknown";
            } else {
              throw e;
            }
          }),
      });

      tokensStore.set(token.id, token);
      newTokens.push(token);
    }

    let { id, from, to, blockNumber, blockTimestamp, transactionHash } =
      transferData;

    let transfer = new TokenTransferEvent({
      id: id,
      blockNumber: BigInt(blockNumber),
      blockTimestamp: blockTimestamp,
      transactionHash: transactionHash,
      from: from,
      to: to,
      token: token,
      tokenContract: transferData.tokenContract,
      tokenIndex: transferData.tokenIndex,
      tokenId: transferData.tokenId,
    });

    if (token && transferData.from === ZERO_ADDRESS) {
      token.createdAtBlockNumber = BigInt(transferData.blockNumber);
      token.createdAtBlockTimestamp = transferData.blockTimestamp;
      token.creator = transferData.to;
      token.owner = transferData.to;
      token.createdAtTxHash = transferData.transactionHash;
      // token.createdAtTransferEvent = transfer;
    } else if (token) {
      token.owner = transferData.to;
      tokensStore.set(token.id, token);
    }

    transfers.push(transfer);
  }

  // await initTokens(ctx, newTokens);

  await ctx.store.save([...tokensStore.values()]);
  await ctx.store.save(transfers);
}

async function initTokens(ctx: Context, tokens: Token[]) {
  let lastBatchBlockHeader = ctx.blocks[ctx.blocks.length - 1].header;
  let multicall = new Multicall(ctx, lastBatchBlockHeader, MULTICALL_ADDRESS);

  const contracts = [ZORA_MEDIA_ADDRESS, CATALOG_ADDRESS];
  for (const contract of contracts) {
    // Group tokens by contract
    let groupedTokens = tokens.filter(
      (token) => token.tokenContract === contract
    );
    ctx.log.debug(`Fetching tokenURIs for ${groupedTokens.length} tokens`);
    ctx.log.debug(`current contract: ${contract}`);
    let args = groupedTokens.map((t) => [BigInt(t.tokenId as string)]);

    // Perform multicall for each group
    ctx.log.info(`args: ${args}`);
    ctx.log.info(`contract: ${contract}`);
    ctx.log.info(`multicall: ${multicall}`);

    let uris = await multicall.tryAggregate(
      contract === ZORA_MEDIA_ADDRESS
        ? media.functions.tokenURI
        : erc721.functions.tokenURI,
      contract,
      args,
      50
    );

    // Assign tokenURIs to tokens
    for (let i = 0; i < uris.length; i++) {
      if (uris[i].success) {
        groupedTokens[i].tokenURI = uris[i].value;
      }

      if (uris[i].success === false) {
        ctx.log.error(
          `Error fetching tokenURI for token ${groupedTokens[i].id} at index ${i} in contract ${contract}`
        );
        // retry
        let retryArgs = [[groupedTokens[i].tokenIndex]];
        let retryUri = await multicall.tryAggregate(
          erc721.functions.tokenURI,
          contract,
          retryArgs,
          100
        );
        if (retryUri[0].success) {
          groupedTokens[i].tokenURI = retryUri[0].value;
        }
      }
    }
  }
}
