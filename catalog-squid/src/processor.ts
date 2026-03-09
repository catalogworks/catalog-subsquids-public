import {
	DataHandlerContext,
	EvmBatchProcessor,
	EvmBatchProcessorFields,
	BlockHeader,
	Log as _Log,
	Transaction as _Transaction,
} from "@subsquid/evm-processor";

import { Store, TypeormDatabase } from "@subsquid/typeorm-store";
import { In } from "typeorm";
import {
	CNFT,
	Transfer,
	ContentUpdatedEvent,
	MetadataUpdatedEvent,
	CreatorUpdatedEvent,
	RoyaltyUpdatedEvent,
	CatalogMetadata,
} from "./model";
import { isFunctionResultDecodingError } from "./abi/abi.support";

import * as erc721 from "./abi/catalog";
import { ethers } from "ethers";
import Axios from "axios";
import https from "https";
import { lookupArchive } from "@subsquid/archive-registry";

export const CONTRACT_ADDRESS = "0x0bC2A24ce568DAd89691116d5B34DEB6C203F342";

const database = new TypeormDatabase({
	stateSchema: "catalog",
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
		address: [CONTRACT_ADDRESS],
		topic0: [erc721.events.Transfer.topic],
		transaction: true,
		range: {
			from: 14_566_826,
		},
	})
	.addLog({
		address: [CONTRACT_ADDRESS],
		topic0: [erc721.events.ContentUpdated.topic],
		transaction: true,
		range: {
			from: 14_566_826,
		},
	})
	.addLog({
		address: [CONTRACT_ADDRESS],
		topic0: [erc721.events.MetadataUpdated.topic],
		transaction: true,
		range: {
			from: 14_566_826,
		},
	})
	.addLog({
		address: [CONTRACT_ADDRESS],
		topic0: [erc721.events.CreatorUpdated.topic],
		transaction: true,
		range: {
			from: 14_566_826,
		},
	})
	.addLog({
		address: [CONTRACT_ADDRESS],
		topic0: [erc721.events.RoyaltyUpdated.topic],
		transaction: true,
		range: {
			from: 14_566_826,
		},
	})
	.addTransaction({
		sighash: [erc721.functions.mint.sighash],
		to: [CONTRACT_ADDRESS],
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

processor.run(database, async (ctx) => {
	let transfersData: TransferEventData[] = [];
	let contentUpdatedsData: ContentUpdatedEventData[] = [];
	let metadataUpdatedData: MetadataUpdatedEventData[] = [];
	let creatorUpdatedData: CreatorUpdatedEventData[] = [];
	let royaltyUpdatedData: RoyaltyUpdatedEventData[] = [];

	for (let block of ctx.blocks) {
		for (let log of block.logs) {
			if (
				log.address.toLowerCase() == CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === erc721.events.Transfer.topic
			) {
				transfersData.push(handleTransfer(ctx, log));
			}
			if (
				log.address.toLowerCase() == CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === erc721.events.ContentUpdated.topic
			) {
				contentUpdatedsData.push(handleContentUpdated(ctx, log));
			}
			if (
				log.address.toLowerCase() == CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === erc721.events.MetadataUpdated.topic
			) {
				metadataUpdatedData.push(handleMetadataUpdated(ctx, log));
			}
			if (
				log.address.toLowerCase() == CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === erc721.events.CreatorUpdated.topic
			) {
				creatorUpdatedData.push(handleCreatorUpdated(ctx, log));
			}
			if (
				log.address.toLowerCase() == CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === erc721.events.RoyaltyUpdated.topic
			) {
				royaltyUpdatedData.push(handleRoyaltyUpdated(ctx, log));
			}
		}
	}

	await saveTransfers(ctx, transfersData);
	await saveContentUpdated(ctx, contentUpdatedsData);
	await saveMetadataUpdated(ctx, metadataUpdatedData);
	await saveCreatorUpdated(ctx, creatorUpdatedData);
	await saveRoyaltyUpdated(ctx, royaltyUpdatedData);
});

interface ContentUpdatedEventData {
	id: string;
	createdAtBlockNumber: number;
	createdAtTimestamp: Date;
	transactionHash: string;
	from: string;
	to: string;
	contentHash: string;
	tokenIndex: bigint;
	block: Block;
}

interface TransferEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	from: string;
	to: string;
	tokenIndex: bigint;
	block: Block;
}

interface MetadataUpdatedEventData {
	id: string;
	createdAtBlockNumber: number;
	createdAtTimestamp: Date;
	transactionHash: string;
	from: string;
	to: string;
	tokenIndex: bigint;
	block: Block;
}

interface CreatorUpdatedEventData {
	id: string;
	createdAtBlockNumber: number;
	createdAtTimestamp: Date;
	transactionHash: string;
	from: string;
	to: string;
	tokenIndex: bigint;
	block: Block;
}

interface RoyaltyUpdatedEventData {
	id: string;
	createdAtBlockNumber: number;
	createdAtTimestamp: Date;
	transactionHash: string;
	from: string;
	to: string;
	tokenIndex: bigint;
	block: Block;
}

function handleTransfer(ctx: Context, log: _Log): TransferEventData {
	let { from, to, tokenId } = erc721.events.Transfer.decode(log);

	let transfer: TransferEventData = {
		id: log.id,
		tokenIndex: tokenId,
		from,
		to,
		timestamp: new Date(log.block.timestamp),
		blockNumber: log.block.height,
		txHash: log.transaction!.hash,
		block: log.block,
	};

	return transfer;
}

function handleContentUpdated(
	ctx: Context,
	log: _Log,
): ContentUpdatedEventData {
	let { tokenId, contentURI, contentHash } =
		erc721.events.ContentUpdated.decode(log);

	let contentUpdated: ContentUpdatedEventData = {
		id: log.id,
		tokenIndex: tokenId,
		contentHash,
		from: "",
		to: contentURI,
		createdAtTimestamp: new Date(log.block.timestamp),
		createdAtBlockNumber: log.block.height,
		transactionHash: log.transaction!.hash,
		block: log.block,
	};
	return contentUpdated;
}

function handleMetadataUpdated(
	ctx: Context,
	log: _Log,
): MetadataUpdatedEventData {
	let { tokenId, metadataURI } = erc721.events.MetadataUpdated.decode(log);

	let metadataUpdated: MetadataUpdatedEventData = {
		id: log.id,
		tokenIndex: tokenId,
		from: "",
		to: metadataURI,
		createdAtTimestamp: new Date(log.block.timestamp),
		createdAtBlockNumber: log.block.height,
		transactionHash: log.transaction!.hash,
		block: log.block,
	};
	return metadataUpdated;
}

function handleCreatorUpdated(
	ctx: Context,
	log: _Log,
): CreatorUpdatedEventData {
	let { tokenId, creator } = erc721.events.CreatorUpdated.decode(log);

	let creatorUpdated: CreatorUpdatedEventData = {
		id: log.id,
		tokenIndex: tokenId,
		from: "",
		to: creator,
		createdAtTimestamp: new Date(log.block.timestamp),
		createdAtBlockNumber: log.block.height,
		transactionHash: log.transaction!.hash,
		block: log.block,
	};
	return creatorUpdated;
}

function handleRoyaltyUpdated(
	ctx: Context,
	log: _Log,
): RoyaltyUpdatedEventData {
	let { tokenId, payoutAddress } = erc721.events.RoyaltyUpdated.decode(log);

	let royaltyUpdated: RoyaltyUpdatedEventData = {
		id: log.id,
		tokenIndex: tokenId,
		from: "",
		to: payoutAddress,
		createdAtTimestamp: new Date(log.block.timestamp),
		createdAtBlockNumber: log.block.height,
		transactionHash: log.transaction!.hash,
		block: log.block,
	};
	return royaltyUpdated;
}

async function saveCreatorUpdated(
	ctx: Context,
	creatorsData: CreatorUpdatedEventData[],
) {
	let tokensIds: Set<string> = new Set();

	for (let creatorUpdated of creatorsData) {
		tokensIds.add(creatorUpdated.tokenIndex.toString());
	}

	let creatorUpdateds: CreatorUpdatedEvent[] = [];

	let tokens = await ctx.store
		.findBy(CNFT, { id: In([...tokensIds]) })
		.then((q) => new Map(q.map((i) => [i.id, i])));
	for (let creatorUpdatedData of creatorsData) {
		let tokenId = creatorUpdatedData.tokenIndex.toString();
		let creator = creatorUpdatedData.to;

		let token = tokens.get(tokenId);
		if (token == null) {
			let contract = new erc721.Contract(
				ctx,
				{ height: creatorUpdatedData.createdAtBlockNumber },
				CONTRACT_ADDRESS,
			);

			token = new CNFT({
				id: tokenId,
				creator: creator,
				contentHash: "",
				metadataURI: "",
				contentURI: "",
				royaltyPayoutAddress: "",
			});
			tokens.set(tokenId, token);
		}

		token.creator = creator;
		let { id, createdAtBlockNumber, createdAtTimestamp, transactionHash, to } =
			creatorUpdatedData;

		let creatorUpdated = new CreatorUpdatedEvent({
			id: id,
			cnft: token,
			to: to,
			createdAtTimestamp: createdAtTimestamp,
			createdAtBlockNumber: createdAtBlockNumber,
			transactionHash: transactionHash,
		});
		creatorUpdateds.push(creatorUpdated);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(creatorUpdateds);
}

async function saveRoyaltyUpdated(
	ctx: Context,
	royaltiesData: RoyaltyUpdatedEventData[],
) {
	let tokensIds: Set<string> = new Set();

	for (let royaltyUpdated of royaltiesData) {
		tokensIds.add(royaltyUpdated.tokenIndex.toString());
	}

	let royaltyUpdateds: RoyaltyUpdatedEvent[] = [];

	let tokens = await ctx.store
		.findBy(CNFT, { id: In([...tokensIds]) })
		.then((q) => new Map(q.map((i) => [i.id, i])));
	for (let royaltyUpdatedData of royaltiesData) {
		let tokenId = royaltyUpdatedData.tokenIndex.toString();
		let payoutAddress = royaltyUpdatedData.to;

		let token = tokens.get(tokenId);
		if (token == null) {
			let contract = new erc721.Contract(
				ctx,
				{ height: royaltyUpdatedData.createdAtBlockNumber },
				CONTRACT_ADDRESS,
			);

			token = new CNFT({
				id: tokenId,
				creator: "",
				contentHash: "",
				metadataURI: "",
				contentURI: "",
				royaltyPayoutAddress: payoutAddress,
			});
			tokens.set(tokenId, token);
		}

		token.royaltyPayoutAddress = payoutAddress;
		let { id, createdAtBlockNumber, createdAtTimestamp, transactionHash, to } =
			royaltyUpdatedData;

		let royaltyUpdated = new RoyaltyUpdatedEvent({
			id: id,
			cnft: token,
			to: to,
			createdAtTimestamp: createdAtTimestamp,
			createdAtBlockNumber: createdAtBlockNumber,
			transactionHash: transactionHash,
		});
		royaltyUpdateds.push(royaltyUpdated);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(royaltyUpdateds);
}

async function saveMetadataUpdated(
	ctx: Context,
	metadatasData: MetadataUpdatedEventData[],
) {
	let tokensIds: Set<string> = new Set();

	for (let metadataUpdated of metadatasData) {
		tokensIds.add(metadataUpdated.tokenIndex.toString());
	}

	let metadataUpdateds: MetadataUpdatedEvent[] = [];
	let catalogMetadatas: CatalogMetadata[] = [];

	let tokens = await ctx.store
		.findBy(CNFT, { id: In([...tokensIds]) })
		.then((q) => new Map(q.map((i) => [i.id, i])));
	let metadatas = await ctx.store
		.findBy(CatalogMetadata, { id: In([...tokensIds]) })
		.then((q) => new Map(q.map((i) => [i.id, i])));
	for (let metadataUpdatedData of metadatasData) {
		let tokenId = metadataUpdatedData.tokenIndex.toString();
		let mURI = metadataUpdatedData.to;

		let token = tokens.get(tokenId);
		let existingMetadata = metadatas.get(tokenId);
		if (token == null) {
			let contract = new erc721.Contract(
				ctx,
				{ height: metadataUpdatedData.createdAtBlockNumber },
				CONTRACT_ADDRESS,
			);

			token = new CNFT({
				id: tokenId,
				tokenId: tokenId,
				metadataURI: metadataUpdatedData.to,
			});
			tokens.set(tokenId, token);
		}

		token.metadataURI = metadataUpdatedData.to;

		if (token && token.metadataURI) {
			let metadata = await fetchMetadata(
				ctx,
				token.metadataURI.replace("ipfs://", ""),
			);
			if (metadata && existingMetadata == null) {
				token.metadata = metadata;
				let parsedMetadata = new CatalogMetadata({
					id: tokenId,
					name: metadata.name,
					version: metadata.version,
					title: metadata.title,
					description: metadata.description,
					artist: metadata.artist,
					duration: metadata.duration,
					mimeType: metadata.mimeType,
					losslessAudio: metadata.losslessAudio,
					image: metadata.image,
					externalURL: metadata.external_url,
					animationURL: metadata.animation_url,
				});
				token.catalogMetadata = parsedMetadata;
				catalogMetadatas.push(parsedMetadata);
			} else if (metadata && existingMetadata) {
				// Update existing metadata
				existingMetadata.name = metadata.name;
				existingMetadata.version = metadata.version;
				existingMetadata.title = metadata.title;
				existingMetadata.description = metadata.description;
				existingMetadata.artist = metadata.artist;
				existingMetadata.duration = metadata.duration;
				existingMetadata.mimeType = metadata.mimeType;
				existingMetadata.losslessAudio = metadata.losslessAudio;
				existingMetadata.image = metadata.image;
				existingMetadata.externalURL = metadata.external_url;
				existingMetadata.animationURL = metadata.animation_url;
				metadatas.set(tokenId, existingMetadata);
			}
		}

		let { id, createdAtBlockNumber, createdAtTimestamp, transactionHash, to } =
			metadataUpdatedData;

		let metadataUpdated = new MetadataUpdatedEvent({
			id: id,
			cnft: token,
			from: metadataUpdatedData.from,
			to: to,
			updatedAtTimestamp: createdAtTimestamp,
			updatedAtBlockNumber: createdAtBlockNumber,
			updatedAtTxHash: transactionHash,
		});

		metadataUpdateds.push(metadataUpdated);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save([...metadatas.values()]);
	await ctx.store.save(metadataUpdateds);
	await ctx.store.save(catalogMetadatas);
}
async function saveContentUpdated(
	ctx: Context,
	contentsData: ContentUpdatedEventData[],
) {
	let tokensIds: Set<string> = new Set();

	for (let contentUpdated of contentsData) {
		tokensIds.add(contentUpdated.tokenIndex.toString());
	}

	let contentUpdateds: ContentUpdatedEvent[] = [];

	let tokens = await ctx.store
		.findBy(CNFT, { id: In([...tokensIds]) })
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (let contentUpdatedData of contentsData) {
		let tokenId = contentUpdatedData.tokenIndex.toString();
		let cHash = contentUpdatedData.contentHash;
		let cURI = contentUpdatedData.to;

		let token = tokens.get(tokenId);
		if (token == null) {
			let contract = new erc721.Contract(
				ctx,
				{ height: contentUpdatedData.createdAtBlockNumber },
				CONTRACT_ADDRESS,
			);
			token = new CNFT({
				id: tokenId,
				tokenId: tokenId,
				contentHash: cHash,
				contentURI: cURI,
				createdAtTxHash: contentUpdatedData.transactionHash,
			});
			tokens.set(tokenId, token);
		}
		token.contentHash = cHash;
		token.contentURI = cURI;

		let {
			id,
			createdAtBlockNumber,
			createdAtTimestamp,
			transactionHash,
			to,
			contentHash,
		} = contentUpdatedData;
		let contentUpdated = new ContentUpdatedEvent({
			id: id,
			createdAtBlockNumber: createdAtBlockNumber,
			createdAtTimestamp: createdAtTimestamp,
			transactionHash: transactionHash,
			contentHash: contentHash,
			to: to,
			cnft: token,
		});

		contentUpdateds.push(contentUpdated);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(contentUpdateds);
}

async function saveTransfers(ctx: Context, transfersData: TransferEventData[]) {
	let tokensIds: Set<string> = new Set();
	let ownersIds: Set<string> = new Set();

	for (let transferData of transfersData) {
		tokensIds.add(transferData.tokenIndex.toString());
		ownersIds.add(transferData.from);
		ownersIds.add(transferData.to);
	}

	let transfers: Transfer[] = [];
	let catalogMetadatas: CatalogMetadata[] = [];

	let tokens = await ctx.store
		.findBy(CNFT, { id: In([...tokensIds]) })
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
				CONTRACT_ADDRESS,
			);
			let bps = await contract.royaltyInfo(
				transferData.tokenIndex,
				ethers.parseEther("100"),
			);
			let bpsNum = bps[1];

			token = new CNFT({
				id: tokenId,
				tokenId: tokenId,
				tokenIndex: BigInt(tokenId),
				createdAtTxHash: transferData.txHash,
				createdAtBlockNumber: BigInt(transferData.blockNumber),
				createdAtTimestamp: transferData.timestamp,
				tokenContract: CONTRACT_ADDRESS,
				royaltyPayoutAddress: await contract
					.royaltyPayoutAddress(transferData.tokenIndex)
					.catch((e) => {
						if (isFunctionResultDecodingError(e)) {
							return "unknown";
						} else {
							throw e;
						}
					}),
				royaltyBPS: BigInt(bpsNum) ? BigInt(bpsNum) : BigInt(0),
				metadataURI: await contract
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
		token.owner = to;

		if (token && token.owner === ethers.ZeroAddress) {
			token.burnedAtBlockNumber = BigInt(transferData.blockNumber);
			token.burnedAtTimestamp = transferData.timestamp;
			token.burnedAtTxHash = transferData.txHash;
		}

		if (token && from === ethers.ZeroAddress) {
			token.createdAtBlockNumber = BigInt(transferData.blockNumber);
			token.createdAtTimestamp = transferData.timestamp;
			token.creator = to;
			token.createdAtTxHash = transferData.txHash;

			if (token && token.metadataURI) {
				let metadata = await fetchMetadata(
					ctx,
					token.metadataURI.replace("ipfs://", ""),
				);
				if (metadata) {
					token.metadata = metadata;
					let parsedMetadata = new CatalogMetadata({
						id: tokenId,
						name: metadata.name,
						version: metadata.version,
						title: metadata.title,
						description: metadata.description,
						artist: metadata.artist,
						duration: metadata.duration,
						mimeType: metadata.mimeType,
						losslessAudio: metadata.losslessAudio,
						image: metadata.image,
						externalURL: metadata.external_url,
						animationURL: metadata.animation_url,
					});
					token.catalogMetadata = parsedMetadata;
					catalogMetadatas.push(parsedMetadata);
				}
			}
		} else {
			tokens.set(token.id, token);
		}

		let { id, blockNumber, txHash, timestamp } = transferData;

		let transfer = new Transfer({
			id: id,
			transferredAtBlockNumber: blockNumber,
			transferredAtTimestamp: timestamp,
			transferredAtTxHash: txHash,
			from,
			to,
			cnft: token,
		});

		transfers.push(transfer);
	}
	await ctx.store.save(catalogMetadatas);
	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(transfers);
}

export const IPFS_GATEWAYS = [
	"https://catalog.mypinata.cloud/ipfs",
	"https://catalog.myfilebase.com/ipfs",
	"https://ipfs.io/ipfs",
];

export const createApi = (baseURL: string) =>
	Axios.create({
		baseURL,
		headers: {
			"Content-Type": "application/json",
		},
		withCredentials: false,
		timeout: 5000,
		httpsAgent: new https.Agent({ keepAlive: true }),
	});

export const fetchMetadata = async (
	ctx: DataHandlerContext<Store, Fields>,
	cid: string,
): Promise<any | null> => {
	for (const gateway of IPFS_GATEWAYS) {
		const api = createApi(gateway);
		try {
			const { status, data } = await api.get(`/${cid}`);
			ctx.log.info(`[IPFS] ${status} Gateway: ${gateway} CID: ${cid}`);
			if (status < 400) {
				return data;
			}
		} catch (e) {
			ctx.log.warn(`[IPFS] ERROR CID: ${cid} TRY ${(e as Error).message}`);
		}
	}
	ctx.log.error(`[IPFS] All gateways failed for CID: ${cid}`);
	return null;
};
