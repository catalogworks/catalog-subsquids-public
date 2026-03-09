import { TypeormDatabase } from "@subsquid/typeorm-store";

import { CHAIN_ID, CONTRACT_ADDRESS, processor } from "./processor";

import * as CosignContract from "../abi/cosigns";

import {
	CosignTokenSetupEventData,
	CosignTokenArtistOrAdminMintEventData,
	CosignTokenPurchaseEventData,
	CosignTokenPayoutAddressUpdatedEventData,
	CosignTokenReferralRewardPercentageUpdatedEventData,
	CosignFeePercentagesUpdatedEventData,
	CosignPriceUpdatedEventData,
	CosignPlatformFeeRecipientUpdatedEventData,
	CosignAdminPermissionUpdatedEventData,
	CosignTokenTransferSingleEventData,
	CosignTokenTransferBatchEventData,
	CosignTokenURIUpdatedEventData,
	CosignContractUpgradedEventData,
	handleCosignTokenSetup,
	handleCosignTokenArtistOrAdminMint,
	handleCosignTokenPurchase,
	handleCosignTokenPayoutAddressUpdated,
	handleCosignTokenReferralRewardPercentageUpdated,
	handleCosignFeePercentagesUpdated,
	handleCosignPriceUpdated,
	handleCosignPlatformFeeRecipientUpdated,
	handleCosignAdminPermissionUpdated,
	handleCosignTokenTransferSingle,
	handleCosignTokenTransferBatch,
	handleCosignTokenURIUpdated,
	handleCosignContractUpgraded,
	saveCosignTokenSetup,
	saveArtistOrAdminMint,
	saveCosignTokenPurchased,
	saveCosignTokenPayoutAddressUpdated,
	saveCosignTokenReferralRewardPercentageUpdated,
	saveCosignFeePercentagesUpdated,
	saveCosignTokenPriceUpdated,
	saveCosignPlatformFeeRecipientUpdated,
	saveCosignAdminPermissionUpdated,
	saveCosignTokenURIUpdated,
	BASE_URL,
	api,
	fetchMetadata,
	generateTokenEntityId,
} from "../global-main";

const database = new TypeormDatabase({
	stateSchema: "basemainnet_cosigns",
	isolationLevel: "SERIALIZABLE",
	supportHotBlocks: true,
});

processor.run(database, async (ctx) => {
	const tokenCreatedData: CosignTokenSetupEventData[] = [];
	const tokenArtistOrAdminMintData: CosignTokenArtistOrAdminMintEventData[] =
		[];
	const tokenPurchaseData: CosignTokenPurchaseEventData[] = [];
	const tokenPayoutAddressUpdatedData: CosignTokenPayoutAddressUpdatedEventData[] =
		[];
	const tokenReferralRewardPercentageUpdatedData: CosignTokenReferralRewardPercentageUpdatedEventData[] =
		[];
	const feePercentagesUpdatedData: CosignFeePercentagesUpdatedEventData[] = [];
	const priceUpdatedData: CosignPriceUpdatedEventData[] = [];
	const platformFeeRecipientUpdatedData: CosignPlatformFeeRecipientUpdatedEventData[] =
		[];
	const adminPermissionUpdatedData: CosignAdminPermissionUpdatedEventData[] =
		[];
	const tokenTransferSingleData: CosignTokenTransferSingleEventData[] = [];
	const tokenTransferBatchData: CosignTokenTransferBatchEventData[] = [];
	const tokenURIUpdatedData: CosignTokenURIUpdatedEventData[] = [];

	for (const c of ctx.blocks) {
		for (const log of c.logs) {
			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TokenCreated.topic
			) {
				tokenCreatedData.push(
					handleCosignTokenSetup(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TokenMinted.topic
			) {
				tokenArtistOrAdminMintData.push(
					handleCosignTokenArtistOrAdminMint(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TokenPurchased.topic
			) {
				tokenPurchaseData.push(
					handleCosignTokenPurchase(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TokenPayoutAddressUpdated.topic
			) {
				tokenPayoutAddressUpdatedData.push(
					handleCosignTokenPayoutAddressUpdated(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.ReferralRewardUpdated.topic
			) {
				tokenReferralRewardPercentageUpdatedData.push(
					handleCosignTokenReferralRewardPercentageUpdated(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.FeesUpdated.topic
			) {
				feePercentagesUpdatedData.push(
					handleCosignFeePercentagesUpdated(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TokenPriceUpdated.topic
			) {
				priceUpdatedData.push(
					handleCosignPriceUpdated(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] ===
					CosignContract.events.PlatformFeeRecipientUpdated.topic
			) {
				platformFeeRecipientUpdatedData.push(
					handleCosignPlatformFeeRecipientUpdated(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.PermissionUpdated.topic
			) {
				adminPermissionUpdatedData.push(
					handleCosignAdminPermissionUpdated(
						ctx,
						log,
						CHAIN_ID,
						CONTRACT_ADDRESS,
					),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TransferSingle.topic
			) {
				tokenTransferSingleData.push(
					handleCosignTokenTransferSingle(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.TransferBatch.topic
			) {
				tokenTransferBatchData.push(
					handleCosignTokenTransferBatch(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}

			if (
				log.address.toLowerCase() === CONTRACT_ADDRESS.toLowerCase() &&
				log.topics[0] === CosignContract.events.URI.topic
			) {
				tokenURIUpdatedData.push(
					handleCosignTokenURIUpdated(ctx, log, CHAIN_ID, CONTRACT_ADDRESS),
				);
			}
		}
		// for (let tx of c.transactions) {
		// }
	}

	await saveCosignTokenSetup(ctx, tokenCreatedData, CHAIN_ID, CONTRACT_ADDRESS);
	await saveArtistOrAdminMint(
		ctx,
		tokenArtistOrAdminMintData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignTokenPurchased(
		ctx,
		tokenPurchaseData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignTokenPayoutAddressUpdated(
		ctx,
		tokenPayoutAddressUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignTokenReferralRewardPercentageUpdated(
		ctx,
		tokenReferralRewardPercentageUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignFeePercentagesUpdated(
		ctx,
		feePercentagesUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignTokenPriceUpdated(
		ctx,
		priceUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignPlatformFeeRecipientUpdated(
		ctx,
		platformFeeRecipientUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignAdminPermissionUpdated(
		ctx,
		adminPermissionUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
	await saveCosignTokenURIUpdated(
		ctx,
		tokenURIUpdatedData,
		CHAIN_ID,
		CONTRACT_ADDRESS,
	);
});
