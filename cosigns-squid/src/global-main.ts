// handlers used by both processors with type support for both chains/processors

import {
	ArtistOrAdminMint,
	CatalogMetadata,
	CosignAdminPermissionUpdated,
	CosignFeePercentagesUpdated,
	CosignPlatformFeeRecipientUpdated,
	CosignToken,
	CosignTokenPayoutAddressUpdated,
	CosignTokenPriceUpdated,
	CosignTokenPurchased,
	CosignTokenReferralRewardPercentageUpdated,
	CosignTokenSetup,
	CosignTokenURIUpdated,
	Cosigner,
} from "./model";
import type {
	Block as MainnetBlock,
	// processor as mainnetprocessor,
} from "./base-mainnet/processor";
import type {
	Log as MainnetLog,
	Context as MainnetContext,
	Fields as MainnetFields,
} from "./base-mainnet/processor";
import type {
	Block as SepoliaBlock,
	// processor as sepoliaprocessor,
} from "./base-sepolia/processor";
import type {
	Log as SepoliaLog,
	Context as SepoliaContext,
	Fields as SepoliaFields,
} from "./base-sepolia/processor";

import type { Store } from "@subsquid/typeorm-store";
import * as CosignContract from "./abi/cosigns";
import { In } from "typeorm";
import type { DataHandlerContext } from "@subsquid/evm-processor";
import Axios from "axios";
import https from "node:https";

export function generateTokenEntityId(tokenId: string, chainId: number) {
	return `${chainId}-${tokenId}`;
}

export interface CosignTokenSetupEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	referralRewardPercentage: number;
	l1TokenContractAddress: string;
	artistAddress: string;
	metadataURI: string;
	contentHash: string;
}

export interface CosignTokenArtistOrAdminMintEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	amount: bigint;
	recipient: string;
}

export interface CosignTokenPurchaseEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	amount: bigint;
	value: bigint;
	recipient: string;
	buyer: string;
	referralAddress0: string;
	referralAddress1: string;
}

export interface CosignTokenPayoutAddressUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	newPayoutAddress: string;
}

export interface CosignTokenReferralRewardPercentageUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	newReferralRewardPercentage: bigint;
}

export interface CosignFeePercentagesUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	newArtistFeePercentage: bigint;
	newPlatformFeePercentage: bigint;
}

export interface CosignPriceUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	newTokenPrice: bigint;
}

export interface CosignPlatformFeeRecipientUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	newPlatformFeeRecipient: string;
}

export interface CosignAdminPermissionUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	adminAddress: string;
	newPermission: bigint;
}

export interface CosignTokenTransferSingleEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	amount: bigint;
	recipient: string;
}

export interface CosignTokenTransferBatchEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndices: bigint[];
	amounts: bigint[];
	recipient: string;
}

export interface CosignTokenURIUpdatedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	tokenIndex: bigint;
	newURI: string;
}

export interface CosignContractUpgradedEventData {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
	newImplementationAddress: string;
}

export function handleCosignTokenSetup(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenSetupEventData {
	const event = CosignContract.events.TokenCreated.decode(log);
	let tokenSetup: CosignTokenSetupEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event._tokenId,
		referralRewardPercentage: 0, // TODO: get this from the contract
		l1TokenContractAddress: event._contract,
		artistAddress: event._artist,
		metadataURI: event._uri,
		contentHash: event._contentHash,
	};

	return tokenSetup;
}

export function handleCosignTokenArtistOrAdminMint(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenArtistOrAdminMintEventData {
	const event = CosignContract.events.TokenMinted.decode(log);

	let tokenArtistOrAdminMint: CosignTokenArtistOrAdminMintEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event.tokenId,
		amount: event.amount,
		recipient: event.artist,
	};

	return tokenArtistOrAdminMint;
}

export function handleCosignTokenPurchase(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenPurchaseEventData {
	const event = CosignContract.events.TokenPurchased.decode(log);

	let tokenPurchase: CosignTokenPurchaseEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event.tokenId,
		amount: event.amount,
		value: log.transaction!.value,
		recipient: event.buyer.toLowerCase(),
		buyer: event.buyer.toLowerCase(),
		referralAddress0: event.referrer0,
		referralAddress1: event.referrer1,
	};

	return tokenPurchase;
}

export function handleCosignTokenPayoutAddressUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenPayoutAddressUpdatedEventData {
	const event = CosignContract.events.TokenPayoutAddressUpdated.decode(log);

	let tokenPayoutAddressUpdated: CosignTokenPayoutAddressUpdatedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event.tokenId,
		newPayoutAddress: event.payoutAddress.toLowerCase(),
	};

	return tokenPayoutAddressUpdated;
}

export function handleCosignTokenReferralRewardPercentageUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenReferralRewardPercentageUpdatedEventData {
	const event = CosignContract.events.ReferralRewardUpdated.decode(log);

	let tokenReferralRewardPercentageUpdated: CosignTokenReferralRewardPercentageUpdatedEventData =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction!.hash,
			chainId: CHAIN_ID,
			contractAddress: CONTRACT_ADDRESS,
			from: log.transaction!.from,
			to: log.transaction!.to as string,
			block: log.block,
			tokenIndex: event.tokenId,
			newReferralRewardPercentage: event.rewardBPS,
		};

	return tokenReferralRewardPercentageUpdated;
}

export function handleCosignFeePercentagesUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignFeePercentagesUpdatedEventData {
	const event = CosignContract.events.FeesUpdated.decode(log);

	let feePercentagesUpdated: CosignFeePercentagesUpdatedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		newArtistFeePercentage: event.artistFee,
		newPlatformFeePercentage: event.platformFee,
	};

	return feePercentagesUpdated;
}

export function handleCosignPriceUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignPriceUpdatedEventData {
	const event = CosignContract.events.TokenPriceUpdated.decode(log);

	let priceUpdated: CosignPriceUpdatedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		newTokenPrice: event.tokenPrice,
	};

	return priceUpdated;
}

export function handleCosignPlatformFeeRecipientUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignPlatformFeeRecipientUpdatedEventData {
	const event = CosignContract.events.PlatformFeeRecipientUpdated.decode(log);

	let platformFeeRecipientUpdated: CosignPlatformFeeRecipientUpdatedEventData =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction!.hash,
			chainId: CHAIN_ID,
			contractAddress: CONTRACT_ADDRESS,
			from: log.transaction!.from,
			to: log.transaction!.to as string,
			block: log.block,
			newPlatformFeeRecipient: event.platformFeeRecipient.toLowerCase(),
		};

	return platformFeeRecipientUpdated;
}

export function handleCosignAdminPermissionUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignAdminPermissionUpdatedEventData {
	const event = CosignContract.events.PermissionUpdated.decode(log);

	let adminPermissionUpdated: CosignAdminPermissionUpdatedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		adminAddress: event.admin.toLowerCase(),
		newPermission: event.authScope,
	};

	return adminPermissionUpdated;
}

export function handleCosignTokenTransferSingle(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenTransferSingleEventData {
	const event = CosignContract.events.TransferSingle.decode(log);

	let tokenTransferSingle: CosignTokenTransferSingleEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event.id,
		amount: event.value,
		recipient: event.to.toLowerCase(),
	};

	return tokenTransferSingle;
}

export function handleCosignTokenTransferBatch(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenTransferBatchEventData {
	const event = CosignContract.events.TransferBatch.decode(log);

	let tokenTransferBatch: CosignTokenTransferBatchEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndices: event.ids,
		// TODO: fix this
		amounts: event.values as unknown as bigint[],
		recipient: event.to.toLowerCase(),
	};

	return tokenTransferBatch;
}

export function handleCosignTokenURIUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignTokenURIUpdatedEventData {
	const event = CosignContract.events.URI.decode(log);

	let tokenURIUpdated: CosignTokenURIUpdatedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		tokenIndex: event.id,
		newURI: event.value,
	};

	return tokenURIUpdated;
}

export function handleCosignContractUpgraded(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CosignContractUpgradedEventData {
	const event = CosignContract.events.Upgraded.decode(log);

	let contractUpgraded: CosignContractUpgradedEventData = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction!.hash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction!.from,
		to: log.transaction!.to as string,
		block: log.block,
		newImplementationAddress: event.implementation,
	};

	return contractUpgraded;
}

export async function saveCosignTokenSetup(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenSetupEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenSetups: CosignTokenSetup[] = [];
	let cosignCatalogMetadatas: CatalogMetadata[] = [];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenSetupData of logDatas) {
		let tokenId = tokenSetupData.tokenIndex.toString();
		let contentHash = tokenSetupData.contentHash;
		let uri = tokenSetupData.metadataURI;

		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			// create the cosign token entity
			let contract = new CosignContract.Contract(
				ctx,
				{ height: tokenSetupData.blockNumber },
				CONTRACT_ADDRESS,
			);

			// get L1 details
			let l1Details = await contract.getL1Details(tokenSetupData.tokenIndex);
			let l1TokenId = l1Details[1];

			let artistPayoutAddress = await contract
				.tokenInfo(tokenSetupData.tokenIndex)
				.then((info) => info.artistPayoutAddress);
			let tokenReferralRewardPercentage = await contract.referralRewards(
				tokenSetupData.tokenIndex,
			);

			token = new CosignToken({
				id: generateTokenEntityId(tokenId, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				cosignContractAddress: CONTRACT_ADDRESS,
				tokenId: tokenId,
				tokenIndex: tokenSetupData.tokenIndex,
				l1TokenId: l1TokenId.toString(),
				l1TokenIndex: l1TokenId,
				l1TokenAddress: tokenSetupData.l1TokenContractAddress
					? tokenSetupData.l1TokenContractAddress
					: l1Details[0],
				artist: tokenSetupData.artistAddress.toLowerCase(),
				artistPayoutAddress: artistPayoutAddress.toLowerCase(),
				totalMinted: 0n,
				totalPurchased: 0n,
				totalAmountInSales: 0n,
				createdAtTxHash: tokenSetupData.txHash,
				createdAtTimestamp: tokenSetupData.timestamp,
				createdAtBlockNumber: BigInt(tokenSetupData.blockNumber),
				cosigners: [],
				// metadata: metadatajson,
				tokenURI: uri,
				contentHash: contentHash,
				referralRewardPercentage: tokenReferralRewardPercentage,
			});

			if (token?.tokenURI) {
				let metadatajson = await fetchMetadata(
					ctx,
					token.tokenURI.replace("ar://", ""),
				);

				if (metadatajson) {
					// modify since we're using "" in animation_url
					metadatajson.animation_url = "_";
					token.metadata = metadatajson;
					let parsedMetadata = new CatalogMetadata({
						id: token.id,
						name: metadatajson.name,
						version: metadatajson.version,
						title: metadatajson.title,
						description: metadatajson.description,
						artist: metadatajson.artist,
						duration: metadatajson.duration,
						mimeType: metadatajson.mimeType,
						losslessAudio: metadatajson.losslessAudio,
						image: metadatajson.image,
						externalURL: metadatajson.external_url,
						animationURL: " ",
					});
					token.catalogMetadata = parsedMetadata;

					cosignCatalogMetadatas.push(parsedMetadata);
				}
			}

			tokens.set(token.id, token);
		}

		// create the cosign token setup entity
		let tokenSetup = new CosignTokenSetup({
			id: tokenSetupData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			cosignToken: token,
			cosignTokenId: tokenId,
			cosignTokenIndex: tokenSetupData.tokenIndex,
			from: tokenSetupData.from,
			setupAtTxHash: tokenSetupData.txHash,
			setupAtTimestamp: tokenSetupData.timestamp,
			setupAtBlockNumber: BigInt(tokenSetupData.blockNumber),
			referralRewardPercentage: token.referralRewardPercentage,
		});

		cosignTokenSetups.push(tokenSetup);
	}
	await ctx.store.save(cosignCatalogMetadatas);

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenSetups);
}

export async function saveArtistOrAdminMint(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenArtistOrAdminMintEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenArtistOrAdminMints: ArtistOrAdminMint[] = [];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenMintData of logDatas) {
		let tokenId = tokenMintData.tokenIndex.toString();
		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			console.log(
				`Token ${tokenId} not found in database during artist or admin mint processing.`,
			);
			continue;
		}

		// update the cosign token entity
		token.totalMinted += tokenMintData.amount;

		// create the cosign token artist or admin mint entity
		let tokenArtistOrAdminMint = new ArtistOrAdminMint({
			id: tokenMintData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			cosignToken: token,
			cosignTokenId: tokenId,
			cosignTokenIndex: tokenMintData.tokenIndex,
			mintedBy: tokenMintData.from.toLowerCase(),
			mintedAtTxHash: tokenMintData.txHash,
			mintedAtTimestamp: tokenMintData.timestamp,
			mintedAtBlockNumber: BigInt(tokenMintData.blockNumber),
			mintedAmount: tokenMintData.amount,
			recipient: tokenMintData.recipient.toLowerCase(),
		});

		cosignTokenArtistOrAdminMints.push(tokenArtistOrAdminMint);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenArtistOrAdminMints);
}

export async function saveCosignTokenPurchased(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenPurchaseEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenPurchases: CosignTokenPurchased[] = [];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenPurchaseData of logDatas) {
		let tokenId = tokenPurchaseData.tokenIndex.toString();
		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			console.log(
				`Token ${tokenId} not found in database during token purchase processing.`,
			);
			continue;
		}

		// calculate the value received by the artist
		let contract = new CosignContract.Contract(
			ctx,
			{ height: tokenPurchaseData.blockNumber },
			CONTRACT_ADDRESS,
		);

		// get fee percentages and token price
		let artistFeePercentage = await contract.artistFee();
		let platformFeePercentage = await contract.platformFee();
		let tokenPrice = await contract.tokenPrice();
		let referralPercentage = token.referralRewardPercentage;
		let purchaseValue = tokenPurchaseData.amount * tokenPrice;

		// update the cosign token entity
		token.totalPurchased += tokenPurchaseData.amount;
		token.totalAmountInSales += purchaseValue; // tokenPurchaseData.value is incorrect for batched transactions (e.g. https://basescan.org/tx/0x3592ebf5ba6e802c75627f63f0f81e3bf8a08d4bf7eb61a88c22b44e07963adf)

		// push cosigner to the cosign token entity
		if (token.cosigners) {
			token.cosigners.push(
				new Cosigner({
					address: tokenPurchaseData.buyer.toLowerCase(),
					amount: tokenPurchaseData.amount,
				}),
			);
		} else {
			token.cosigners = [
				new Cosigner({
					address: tokenPurchaseData.buyer.toLowerCase(),
					amount: tokenPurchaseData.amount,
				}),
			];
		}

		// calculate the value received by the artist
		// artist value = artist fee percentage minus referral percentage
		// platform value = platform fee percentage

		let artistShare =
			(purchaseValue * (artistFeePercentage - referralPercentage)) / 100n;
		let platformShare = (purchaseValue * platformFeePercentage) / 100n;
		let referral0Share = (purchaseValue * referralPercentage) / 100n / 2n;
		let referral1Share = (purchaseValue * referralPercentage) / 100n / 2n;

		let from = tokenPurchaseData.from.toLowerCase();
		let buyer = tokenPurchaseData.buyer.toLowerCase();

		// handle purchaseTokenForRecipient case where msg.sender is not the recipient
		let recipient = from === buyer ? from : buyer;

		// handle purchaseTokenForRecipient case where msg.sender is not the token recipient but is the "buyer"
		if (buyer !== from) buyer = from;

		// create the cosign token purchased entity
		let tokenPurchased = new CosignTokenPurchased({
			id: tokenPurchaseData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			cosignToken: token,
			cosignTokenId: tokenId,
			cosignTokenIndex: tokenPurchaseData.tokenIndex,
			from: from,
			value: purchaseValue,
			amount: tokenPurchaseData.amount,
			buyer: buyer,
			recipient: recipient,
			purchasedAtTxHash: tokenPurchaseData.txHash,
			purchasedAtTimestamp: tokenPurchaseData.timestamp,
			purchasedAtBlockNumber: BigInt(tokenPurchaseData.blockNumber),
			referral0: tokenPurchaseData.referralAddress0,
			referral1: tokenPurchaseData.referralAddress1,
			referralRewardPercentage: token.referralRewardPercentage,
			valueReceivedByArtist: artistShare,
			valueReceivedByReferral0: referral0Share,
			valueReceivedByReferral1: referral1Share,
			valueReceivedByPlatform: platformShare,
		});

		cosignTokenPurchases.push(tokenPurchased);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenPurchases);
}

export async function saveCosignTokenPayoutAddressUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenPayoutAddressUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenPayoutAddressUpdateds: CosignTokenPayoutAddressUpdated[] = [];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenPayoutAddressUpdatedData of logDatas) {
		let tokenId = tokenPayoutAddressUpdatedData.tokenIndex.toString();
		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			console.log(
				`Token ${tokenId} not found in database during token payout address updated processing.`,
			);
			continue;
		}

		const oldPayoutAddress = token.artistPayoutAddress;
		// update the cosign token entity
		token.artistPayoutAddress =
			tokenPayoutAddressUpdatedData.newPayoutAddress.toLowerCase();

		// create the cosign token payout address updated entity
		let tokenPayoutAddressUpdated = new CosignTokenPayoutAddressUpdated({
			id: tokenPayoutAddressUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			cosignToken: token,
			cosignTokenId: tokenId,
			cosignTokenIndex: tokenPayoutAddressUpdatedData.tokenIndex,
			from: tokenPayoutAddressUpdatedData.from.toLowerCase(),
			newPayoutAddress:
				tokenPayoutAddressUpdatedData.newPayoutAddress.toLowerCase(),
			payoutAddressUpdatedAtTxHash: tokenPayoutAddressUpdatedData.txHash,
			payoutAddressUpdatedAtTimestamp: tokenPayoutAddressUpdatedData.timestamp,
			payoutAddressUpdatedAtBlockNumber: BigInt(
				tokenPayoutAddressUpdatedData.blockNumber,
			),
			previousPayoutAddress: oldPayoutAddress.toLowerCase(),
		});

		cosignTokenPayoutAddressUpdateds.push(tokenPayoutAddressUpdated);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenPayoutAddressUpdateds);
}

export async function saveCosignTokenReferralRewardPercentageUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenReferralRewardPercentageUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenReferralRewardPercentageUpdateds: CosignTokenReferralRewardPercentageUpdated[] =
		[];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenReferralRewardPercentageUpdatedData of logDatas) {
		let tokenId =
			tokenReferralRewardPercentageUpdatedData.tokenIndex.toString();
		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			console.log(
				`Token ${tokenId} not found in database during token referral reward percentage updated processing.`,
			);
			continue;
		}

		// update the cosign token entity
		token.referralRewardPercentage =
			tokenReferralRewardPercentageUpdatedData.newReferralRewardPercentage;

		// create the cosign token referral reward percentage updated entity
		let tokenReferralRewardPercentageUpdated =
			new CosignTokenReferralRewardPercentageUpdated({
				id: tokenReferralRewardPercentageUpdatedData.id,
				chainId: BigInt(CHAIN_ID),
				cosignContractAddress: CONTRACT_ADDRESS,
				cosignToken: token,
				cosignTokenId: tokenId,
				cosignTokenIndex: tokenReferralRewardPercentageUpdatedData.tokenIndex,
				from: tokenReferralRewardPercentageUpdatedData.from,
				newReferralRewardPercentage:
					tokenReferralRewardPercentageUpdatedData.newReferralRewardPercentage,
				referralRewardPercentageUpdatedAtTxHash:
					tokenReferralRewardPercentageUpdatedData.txHash,
				referralRewardPercentageUpdatedAtTimestamp:
					tokenReferralRewardPercentageUpdatedData.timestamp,
				referralRewardPercentageUpdatedAtBlockNumber: BigInt(
					tokenReferralRewardPercentageUpdatedData.blockNumber,
				),
			});

		cosignTokenReferralRewardPercentageUpdateds.push(
			tokenReferralRewardPercentageUpdated,
		);
	}

	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenReferralRewardPercentageUpdateds);
}

export async function saveCosignFeePercentagesUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignFeePercentagesUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let cosignFeePercentageUpdateds: CosignFeePercentagesUpdated[] = [];

	for (let feePercentageUpdatedData of logDatas) {
		let contract = new CosignContract.Contract(
			ctx,
			{ height: feePercentageUpdatedData.blockNumber },
			CONTRACT_ADDRESS,
		);

		// get old fee percentages
		let oldArtistFeePercentage = await contract.artistFee();
		let oldPlatformFeePercentage = await contract.platformFee();

		// create the cosign fee percentages updated entity
		let feePercentageUpdated = new CosignFeePercentagesUpdated({
			id: feePercentageUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			from: feePercentageUpdatedData.from,
			newArtistFeePercentage: feePercentageUpdatedData.newArtistFeePercentage,
			newPlatformFeePercentage:
				feePercentageUpdatedData.newPlatformFeePercentage,
			previousArtistFeePercentage: oldArtistFeePercentage,
			previousPlatformFeePercentage: oldPlatformFeePercentage,
			cosignFeePercentagesUpdatedAtTxHash: feePercentageUpdatedData.txHash,
			cosignFeePercentagesUpdatedAtTimestamp:
				feePercentageUpdatedData.timestamp,
			cosignFeePercentagesUpdatedAtBlockNumber: BigInt(
				feePercentageUpdatedData.blockNumber,
			),
		});

		cosignFeePercentageUpdateds.push(feePercentageUpdated);
	}

	await ctx.store.save(cosignFeePercentageUpdateds);
}

export async function saveCosignTokenPriceUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignPriceUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let cosignTokenPriceUpdateds: CosignTokenPriceUpdated[] = [];

	for (let tokenPriceUpdatedData of logDatas) {
		let contract = new CosignContract.Contract(
			ctx,
			{ height: tokenPriceUpdatedData.blockNumber },
			CONTRACT_ADDRESS,
		);

		// get old token price
		let oldTokenPrice = await contract.tokenPrice();

		// create the cosign token price updated entity
		let tokenPriceUpdated = new CosignTokenPriceUpdated({
			id: tokenPriceUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			from: tokenPriceUpdatedData.from,
			newPrice: tokenPriceUpdatedData.newTokenPrice,
			previousPrice: oldTokenPrice,
			cosignTokenPriceUpdatedAtTxHash: tokenPriceUpdatedData.txHash,
			cosignTokenPriceUpdatedAtTimestamp: tokenPriceUpdatedData.timestamp,
			cosignTokenPriceUpdatedAtBlockNumber: BigInt(
				tokenPriceUpdatedData.blockNumber,
			),
		});

		cosignTokenPriceUpdateds.push(tokenPriceUpdated);
	}

	await ctx.store.save(cosignTokenPriceUpdateds);
}

export async function saveCosignPlatformFeeRecipientUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignPlatformFeeRecipientUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let cosignPlatformFeeRecipientUpdateds: CosignPlatformFeeRecipientUpdated[] =
		[];

	for (let platformFeeRecipientUpdatedData of logDatas) {
		let contract = new CosignContract.Contract(
			ctx,
			{ height: platformFeeRecipientUpdatedData.blockNumber - 1 },
			CONTRACT_ADDRESS,
		);

		// get old platform fee recipient
		let oldPlatformFeeRecipient = await contract.platformFeeRecipient();

		// create the cosign platform fee recipient updated entity
		let platformFeeRecipientUpdated = new CosignPlatformFeeRecipientUpdated({
			id: platformFeeRecipientUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			from: platformFeeRecipientUpdatedData.from,
			newPlatformFeeRecipient:
				platformFeeRecipientUpdatedData.newPlatformFeeRecipient.toLowerCase(),
			previousPlatformFeeRecipient: oldPlatformFeeRecipient.toLowerCase(),
			cosignPlatformFeeRecipientUpdatedAtTxHash:
				platformFeeRecipientUpdatedData.txHash,
			cosignPlatformFeeRecipientUpdatedAtTimestamp:
				platformFeeRecipientUpdatedData.timestamp,
			cosignPlatformFeeRecipientUpdatedAtBlockNumber: BigInt(
				platformFeeRecipientUpdatedData.blockNumber,
			),
		});

		cosignPlatformFeeRecipientUpdateds.push(platformFeeRecipientUpdated);
	}

	await ctx.store.save(cosignPlatformFeeRecipientUpdateds);
}

export async function saveCosignAdminPermissionUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignAdminPermissionUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let cosignAdminPermissionUpdateds: CosignAdminPermissionUpdated[] = [];

	for (let adminPermissionUpdatedData of logDatas) {
		let contract = new CosignContract.Contract(
			ctx,
			{ height: adminPermissionUpdatedData.blockNumber - 1 },
			CONTRACT_ADDRESS,
		);

		// get old admin permission
		let oldAdminPermission = await contract.authPermissions(
			adminPermissionUpdatedData.adminAddress,
		);

		// create the cosign admin permission updated entity
		let adminPermissionUpdated = new CosignAdminPermissionUpdated({
			id: adminPermissionUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			from: adminPermissionUpdatedData.from.toLowerCase(),
			permittingAddress: adminPermissionUpdatedData.adminAddress.toLowerCase(),
			newAdminPermission: adminPermissionUpdatedData.newPermission,
			previousAdminPermission: oldAdminPermission,
			cosignAdminPermissionUpdatedAtTxHash: adminPermissionUpdatedData.txHash,
			cosignAdminPermissionUpdatedAtTimestamp:
				adminPermissionUpdatedData.timestamp,
			cosignAdminPermissionUpdatedAtBlockNumber: BigInt(
				adminPermissionUpdatedData.blockNumber,
			),
		});

		cosignAdminPermissionUpdateds.push(adminPermissionUpdated);
	}

	await ctx.store.save(cosignAdminPermissionUpdateds);
}

export async function saveCosignTokenURIUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CosignTokenURIUpdatedEventData[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	let tokenIds: Set<string> = new Set();

	for (let data of logDatas) {
		tokenIds.add(data.tokenIndex.toString());
	}

	let cosignTokenURIUpdateds: CosignTokenURIUpdated[] = [];
	let cosignCatalogMetadatas: CatalogMetadata[] = [];

	let tokens = await ctx.store
		.findBy(CosignToken, {
			tokenId: In([...tokenIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.tokenId, i])));

	for (let tokenURIUpdatedData of logDatas) {
		let tokenId = tokenURIUpdatedData.tokenIndex.toString();
		let token = tokens.get(tokenId);

		// should be expected here
		if (token == null) {
			console.log(
				`Token ${tokenId} not found in database during token URI updated processing.`,
			);
			continue;
		}

		const prevURI = token.tokenURI;

		// update the cosign token entity
		token.tokenURI = tokenURIUpdatedData.newURI;

		let metadata = await fetchMetadata(
			ctx,
			tokenURIUpdatedData.newURI.replace("ar://", ""),
		);
		token.metadata = metadata;

		// create the cosign token URI updated entity
		let tokenURIUpdated = new CosignTokenURIUpdated({
			id: tokenURIUpdatedData.id,
			chainId: BigInt(CHAIN_ID),
			cosignContractAddress: CONTRACT_ADDRESS,
			cosignToken: token,
			cosignTokenId: tokenId,
			cosignTokenIndex: tokenURIUpdatedData.tokenIndex,
			from: tokenURIUpdatedData.from.toLowerCase(),
			previousTokenURI: prevURI,
			newTokenURI: tokenURIUpdatedData.newURI,
			cosignTokenURIUpdatedAtTxHash: tokenURIUpdatedData.txHash,
			cosignTokenURIUpdatedAtTimestamp: tokenURIUpdatedData.timestamp,
			cosignTokenURIUpdatedAtBlockNumber: BigInt(
				tokenURIUpdatedData.blockNumber,
			),
		});

		cosignTokenURIUpdateds.push(tokenURIUpdated);

		if (metadata) {
			if (token.catalogMetadata == null) {
				const parsedMetadata = new CatalogMetadata({
					id: token.id,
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
					animationURL: " ",
				});
				token.catalogMetadata = parsedMetadata;
			} else {
				token.catalogMetadata = {
					id: token.id,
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
				};
			}
			cosignCatalogMetadatas.push(token.catalogMetadata);
		}
	}
	await ctx.store.save(cosignCatalogMetadatas);
	await ctx.store.save([...tokens.values()]);
	await ctx.store.save(cosignTokenURIUpdateds);
	await ctx.store.save(cosignCatalogMetadatas);
}

export const BASE_URL = "https://gateway.irys.xyz";
export const BACKUP_BASE_URL = "https://arweave.net";

export const api = Axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: false,
	timeout: 5000,
	httpsAgent: new https.Agent({ keepAlive: true }),
});

// Add a response interceptor
api.interceptors.response.use(
	(response) => {
		// Ensure the response is of type JSON
		const contentType = response.headers["content-type"];
		if (contentType?.includes("application/json")) {
			return response;
		}
		// Reject the promise with a custom error message
		return Promise.reject(new Error("Response not in JSON format"));
	},
	(error) => {
		// Handle errors
		return Promise.reject(error);
	},
);

export const fetchMetadata = async (
	ctx: DataHandlerContext<Store, MainnetFields | SepoliaFields>,
	cid: string,
): Promise<any | null> => {
	try {
		const response = await api.get(`${BASE_URL}/${cid}`);
		ctx.log.info(`[ARWEAVE] ${response.status} CID: ${cid}`);
		// No need to check content type here, interceptor handles it
		return response.data;
	} catch (e) {
		ctx.log.warn(`[ARWEAVE] ERROR CID: ${cid} TRY ${(e as Error).message}`);
	}
	return null;
};
