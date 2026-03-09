import { TypeormDatabase } from "@subsquid/typeorm-store";
import { processor } from "./processor";

import {
	type CR1155AlbumPurchasedEvent,
	type CR1155ApprovalForAllEvent,
	type CR1155ContractPermissionsUpdatedEvent,
	type CR1155CreatorAttributionEvent,
	type CR1155InitializedEvent,
	type CR1155OwnershipTransferStartedEvent,
	type CR1155OwnershipTransferredEvent,
	type CR1155TokenCreatedEvent,
	type CR1155TokenMintedEvent,
	type CR1155TokenPayoutAddressUpdatedEvent,
	type CR1155TokenPermissionsUpdatedEvent,
	type CR1155TokenPurchasedEvent,
	type CR1155TransferBatchEvent,
	type CR1155TransferSingleEvent,
	type CR1155URIUpdatedEvent,
	type CR1155UpgradedEvent,
	type CRFactoryCRContractCreatedEvent,
	type CRFactoryInitializedEvent,
	type CRFactoryOwnershipTransferredEvent,
	type CRFactoryUpgradedEvent,
	type USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent,
	type USDCFixedPriceControllerMintConfigurationUpdatedEvent,
	type USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent,
	type USDCFixedPriceControllerReferralRewardBPSUpdatedEvent,
	type USDCFixedPriceControllerReferralRewardToggledEvent,
	handleCR1155AlbumPurchased,
	handleCR1155ApprovalForAll,
	handleCR1155ContractPermissionsUpdated,
	handleCR1155CreatorAttribution,
	handleCR1155Initialized,
	handleCR1155OwnershipTransferStarted,
	handleCR1155OwnershipTransferred,
	handleCR1155TokenCreated,
	handleCR1155TokenMinted,
	handleCR1155TokenPayoutAddressUpdated,
	handleCR1155TokenPermissionsUpdated,
	handleCR1155TokenPurchased,
	handleCR1155TransferBatch,
	handleCR1155TransferSingle,
	handleCR1155URIUpdated,
	handleCR1155Upgraded,
	handleCRFactoryCRContractCreated,
	handleCRFactoryInitialized,
	handleCRFactoryOwnershipTransferred,
	handleCRFactoryUpgraded,
	handleUSDCFixedPriceControllerAlbumMintConfigurationUpdated,
	handleUSDCFixedPriceControllerMintConfigurationUpdated,
	handleUSDCFixedPriceControllerProtocolFeeBPSUpdated,
	handleUSDCFixedPriceControllerReferralRewardBPSUpdated,
	handleUSDCFixedPriceControllerReferralRewardToggled,
	saveCR1155AlbumPurchased,
	saveCR1155ApprovalForAll,
	saveCR1155CRContractUpgraded,
	saveCR1155CRTokenTransferBatch,
	saveCR1155CRTokenTransferSingle,
	saveCR1155ContractPermissionsUpdated,
	saveCR1155CreatorAttribution,
	saveCR1155Initialized,
	saveCR1155OwnershipTransferStarted,
	saveCR1155OwnershipTransferred,
	saveCR1155TokenCreated,
	saveCR1155TokenMinted,
	saveCR1155TokenPayoutAddressUpdated,
	saveCR1155TokenPermissionsUpdated,
	saveCR1155TokenPurchased,
	saveCR1155TokenURIUpdated,
	saveCRFactoryCRContractCreated,
	saveCRFactoryInitialized,
	saveCRFactoryOwnershipTransferred,
	saveCRFactoryUpgraded,
	saveUSDCFixedPriceControllerAlbumMintConfigUpdated,
	saveUSDCFixedPriceControllerMintConfigUpdated,
	saveUSDCFixedPriceControllerProtocolFeeBPSUpdated,
	saveUSDCFixedPriceControllerReferralRewardBPSUpdated,
	saveUSDCFixedPriceControllerReferralRewardToggled,
} from "../global-main";

import * as CR1155Contract from "../abi/cr1155";
import * as CRFactoryContract from "../abi/crfactory";
import * as USDCFixedPriceControllerContract from "../abi/usdcfixedpricecontroller";
import { CRContractCreated } from "../model";

const database = new TypeormDatabase({
	stateSchema: "basesepolia_catalogrelease",
	isolationLevel: "SERIALIZABLE",
	supportHotBlocks: true,
});

const CHAIN_ID = 84532;
const CHAIN_ID_BIGINT = 84532n;
const CRFACTORY_BASE_SEPOLIA_ADDRESS =
	"0x055f3E685F462b4b517328283A3436e87E98B9E2";

const USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA =
	"0x86777318a91d4aE0f148AB9EBAC2dF4A9E18e11D";

let cr1155Addresses: Set<string>;

const setToStringWithQuotes = (set: Set<string>): string =>
	Array.from(set)
		.map((item) => `"${item}"`)
		.join(", ");

processor.run(database, async (ctx) => {
	const albumPurchasedData: CR1155AlbumPurchasedEvent[] = [];
	const approvalForAllData: CR1155ApprovalForAllEvent[] = [];
	const contractPermissionsUpdatedData: CR1155ContractPermissionsUpdatedEvent[] =
		[];
	const creatorAttributionData: CR1155CreatorAttributionEvent[] = [];
	const initializedData: CR1155InitializedEvent[] = [];
	const ownershipTransferStartedData: CR1155OwnershipTransferStartedEvent[] =
		[];
	const ownershipTransferredData: CR1155OwnershipTransferredEvent[] = [];
	const tokenCreatedData: CR1155TokenCreatedEvent[] = [];
	const tokenMintedData: CR1155TokenMintedEvent[] = [];
	const tokenPayoutAddressUpdatedData: CR1155TokenPayoutAddressUpdatedEvent[] =
		[];
	const tokenPermissionsUpdatedData: CR1155TokenPermissionsUpdatedEvent[] = [];
	const tokenPurchasedData: CR1155TokenPurchasedEvent[] = [];
	const transferBatchData: CR1155TransferBatchEvent[] = [];
	const transferSingleData: CR1155TransferSingleEvent[] = [];
	const uriUpdatedData: CR1155URIUpdatedEvent[] = [];
	const upgradedData: CR1155UpgradedEvent[] = [];
	const crFactoryCRContractCreatedData: CRFactoryCRContractCreatedEvent[] = [];
	const crFactoryInitializedData: CRFactoryInitializedEvent[] = [];
	const crFactoryOwnershipTransferredData: CRFactoryOwnershipTransferredEvent[] =
		[];
	const crFactoryUpgradedData: CRFactoryUpgradedEvent[] = [];
	const usdcFixedPriceControllerAlbumMintConfigurationUpdatedData: USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent[] =
		[];
	const usdcFixedPriceControllerMintConfigurationUpdatedData: USDCFixedPriceControllerMintConfigurationUpdatedEvent[] =
		[];
	const usdcFixedPriceControllerProtocolFeeBPSUpdatedData: USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent[] =
		[];
	const usdcFixedPriceControllerReferralRewardBPSUpdatedData: USDCFixedPriceControllerReferralRewardBPSUpdatedEvent[] =
		[];
	const usdcFixedPriceControllerReferralRewardToggledData: USDCFixedPriceControllerReferralRewardToggledEvent[] =
		[];

	if (!cr1155Addresses) {
		cr1155Addresses = await ctx.store
			.findBy(CRContractCreated, { chainId: CHAIN_ID_BIGINT })
			.then((q) => new Set(q.map((c) => c.createdAddress)));
	}

	// First pass: Gather all new contract addresses
	for (const c of ctx.blocks) {
		for (const log of c.logs) {
			const lowerCaseLogAddress = log.address.toLowerCase();

			if (
				lowerCaseLogAddress === CRFACTORY_BASE_SEPOLIA_ADDRESS.toLowerCase() &&
				log.topics[0] === CRFactoryContract.events.CRContractCreated.topic
			) {
				const crContractCreatedEvent = handleCRFactoryCRContractCreated(
					ctx,
					log,
					CHAIN_ID,
					CRFACTORY_BASE_SEPOLIA_ADDRESS,
				);
				cr1155Addresses.add(crContractCreatedEvent.crContract.toLowerCase());
				crFactoryCRContractCreatedData.push(crContractCreatedEvent);
			}
		}
	}

	for (const c of ctx.blocks) {
		for (const log of c.logs) {
			const lowerCaseLogAddress = log.address.toLowerCase();

			// CR FACTORY HANDLERS
			// MARK: CRFactory handlers
			if (
				lowerCaseLogAddress === CRFACTORY_BASE_SEPOLIA_ADDRESS.toLowerCase() &&
				log.topics[0] === CRFactoryContract.events.Initialized.topic
			) {
				crFactoryInitializedData.push(
					handleCRFactoryInitialized(
						ctx,
						log,
						CHAIN_ID,
						CRFACTORY_BASE_SEPOLIA_ADDRESS,
					),
				);
			}

			if (
				lowerCaseLogAddress === CRFACTORY_BASE_SEPOLIA_ADDRESS.toLowerCase() &&
				log.topics[0] === CRFactoryContract.events.Upgraded.topic
			) {
				crFactoryUpgradedData.push(
					handleCRFactoryUpgraded(
						ctx,
						log,
						CHAIN_ID,
						CRFACTORY_BASE_SEPOLIA_ADDRESS,
					),
				);
			}

			if (
				lowerCaseLogAddress === CRFACTORY_BASE_SEPOLIA_ADDRESS.toLowerCase() &&
				log.topics[0] === CRFactoryContract.events.OwnershipTransferred.topic
			) {
				crFactoryOwnershipTransferredData.push(
					handleCRFactoryOwnershipTransferred(
						ctx,
						log,
						CHAIN_ID,
						CRFACTORY_BASE_SEPOLIA_ADDRESS,
					),
				);
			}

			// CR1155 HANDLERS
			// MARK: CR1155 handlers
			if (
				log.topics[0] === CR1155Contract.events.Initialized.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				initializedData.push(handleCR1155Initialized(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.Upgraded.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				upgradedData.push(handleCR1155Upgraded(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.TokenCreated.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				tokenCreatedData.push(handleCR1155TokenCreated(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.TokenPurchased.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				tokenPurchasedData.push(handleCR1155TokenPurchased(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.AlbumPurchased.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				albumPurchasedData.push(handleCR1155AlbumPurchased(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.CreatorAttribution.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				creatorAttributionData.push(
					handleCR1155CreatorAttribution(ctx, log, CHAIN_ID),
				);
			}

			if (
				log.topics[0] === CR1155Contract.events.TokenMinted.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				tokenMintedData.push(handleCR1155TokenMinted(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] ===
					CR1155Contract.events.TokenPayoutAddressUpdated.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				tokenPayoutAddressUpdatedData.push(
					handleCR1155TokenPayoutAddressUpdated(ctx, log, CHAIN_ID),
				);
			}

			if (
				log.topics[0] === CR1155Contract.events.TokenPermissionsUpdated.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				tokenPermissionsUpdatedData.push(
					handleCR1155TokenPermissionsUpdated(ctx, log, CHAIN_ID),
				);
			}

			if (
				log.topics[0] ===
					CR1155Contract.events.ContractPermissionsUpdated.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				contractPermissionsUpdatedData.push(
					handleCR1155ContractPermissionsUpdated(ctx, log, CHAIN_ID),
				);
			}

			if (
				log.topics[0] === CR1155Contract.events.URI.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				uriUpdatedData.push(handleCR1155URIUpdated(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.ApprovalForAll.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				approvalForAllData.push(handleCR1155ApprovalForAll(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.TransferSingle.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				transferSingleData.push(handleCR1155TransferSingle(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] === CR1155Contract.events.TransferBatch.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				transferBatchData.push(handleCR1155TransferBatch(ctx, log, CHAIN_ID));
			}

			if (
				log.topics[0] ===
					CR1155Contract.events.OwnershipTransferStarted.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				ownershipTransferStartedData.push(
					handleCR1155OwnershipTransferStarted(ctx, log, CHAIN_ID),
				);
			}

			if (
				log.topics[0] === CR1155Contract.events.OwnershipTransferred.topic &&
				cr1155Addresses.has(lowerCaseLogAddress)
			) {
				ownershipTransferredData.push(
					handleCR1155OwnershipTransferred(ctx, log, CHAIN_ID),
				);
			}

			// USDCFixedPriceController HANDLERS
			// MARK: USDCFixedPriceController handlers
			if (
				lowerCaseLogAddress ===
					USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA.toLowerCase() &&
				log.topics[0] ===
					USDCFixedPriceControllerContract.events.MintConfigurationUpdated.topic
			) {
				usdcFixedPriceControllerMintConfigurationUpdatedData.push(
					handleUSDCFixedPriceControllerMintConfigurationUpdated(
						ctx,
						log,
						CHAIN_ID,
					),
				);
			}

			if (
				lowerCaseLogAddress ===
					USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA.toLowerCase() &&
				log.topics[0] ===
					USDCFixedPriceControllerContract.events.ProtocolFeePercentageUpdated
						.topic
			) {
				usdcFixedPriceControllerProtocolFeeBPSUpdatedData.push(
					handleUSDCFixedPriceControllerProtocolFeeBPSUpdated(
						ctx,
						log,
						CHAIN_ID,
					),
				);
			}

			if (
				lowerCaseLogAddress ===
					USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA.toLowerCase() &&
				log.topics[0] ===
					USDCFixedPriceControllerContract.events.ReferralRewardBPSUpdated.topic
			) {
				usdcFixedPriceControllerReferralRewardBPSUpdatedData.push(
					handleUSDCFixedPriceControllerReferralRewardBPSUpdated(
						ctx,
						log,
						CHAIN_ID,
					),
				);
			}

			if (
				lowerCaseLogAddress ===
					USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA.toLowerCase() &&
				log.topics[0] ===
					USDCFixedPriceControllerContract.events.ReferralRewardToggled.topic
			) {
				usdcFixedPriceControllerReferralRewardToggledData.push(
					handleUSDCFixedPriceControllerReferralRewardToggled(
						ctx,
						log,
						CHAIN_ID,
					),
				);
			}

			if (
				lowerCaseLogAddress ===
				USDC_FIXED_PRICE_CONTROLLER_ADDRESS_BASE_SEPOLIA.toLowerCase()
			) {
				if (
					log.topics[0] ===
					USDCFixedPriceControllerContract.events.AlbumMintConfigurationUpdated
						.topic
				) {
					usdcFixedPriceControllerAlbumMintConfigurationUpdatedData.push(
						handleUSDCFixedPriceControllerAlbumMintConfigurationUpdated(
							ctx,
							log,
							CHAIN_ID,
						),
					);
				}
			}
		}
		// tx handlers here
	}

	// CR Factory savers
	// MARK: CRFactory savers
	await saveCRFactoryInitialized(
		ctx,
		crFactoryInitializedData,
		CHAIN_ID,
		CRFACTORY_BASE_SEPOLIA_ADDRESS,
	);
	await saveCRFactoryCRContractCreated(
		ctx,
		crFactoryCRContractCreatedData,
		CHAIN_ID,
		CRFACTORY_BASE_SEPOLIA_ADDRESS,
	);

	await saveCRFactoryUpgraded(
		ctx,
		crFactoryUpgradedData,
		CHAIN_ID,
		CRFACTORY_BASE_SEPOLIA_ADDRESS,
	);
	await saveCRFactoryOwnershipTransferred(
		ctx,
		crFactoryOwnershipTransferredData,
		CHAIN_ID,
		CRFACTORY_BASE_SEPOLIA_ADDRESS,
	);

	// CR1155 savers
	// MARK: CR1155 savers
	await saveCR1155Initialized(ctx, initializedData, CHAIN_ID);
	await saveCR1155CRContractUpgraded(ctx, upgradedData, CHAIN_ID);
	await saveCR1155TokenCreated(ctx, tokenCreatedData, CHAIN_ID);
	await saveCR1155TokenPurchased(ctx, tokenPurchasedData, CHAIN_ID);
	await saveCR1155AlbumPurchased(ctx, albumPurchasedData, CHAIN_ID);
	await saveCR1155CreatorAttribution(ctx, creatorAttributionData, CHAIN_ID);
	await saveCR1155TokenMinted(ctx, tokenMintedData, CHAIN_ID);
	await saveCR1155TokenPayoutAddressUpdated(
		ctx,
		tokenPayoutAddressUpdatedData,
		CHAIN_ID,
	);
	await saveCR1155TokenPermissionsUpdated(
		ctx,
		tokenPermissionsUpdatedData,
		CHAIN_ID,
	);
	await saveCR1155ContractPermissionsUpdated(
		ctx,
		contractPermissionsUpdatedData,
		CHAIN_ID,
	);
	await saveCR1155TokenURIUpdated(ctx, uriUpdatedData, CHAIN_ID);
	await saveCR1155ApprovalForAll(ctx, approvalForAllData, CHAIN_ID);
	await saveCR1155CRTokenTransferSingle(ctx, transferSingleData, CHAIN_ID);
	await saveCR1155CRTokenTransferBatch(ctx, transferBatchData, CHAIN_ID);
	await saveCR1155OwnershipTransferStarted(
		ctx,
		ownershipTransferStartedData,
		CHAIN_ID,
	);
	await saveCR1155OwnershipTransferred(ctx, ownershipTransferredData, CHAIN_ID);

	// USDCFixedPriceController savers
	// MARK: USDCFixedPriceController savers
	await saveUSDCFixedPriceControllerMintConfigUpdated(
		ctx,
		usdcFixedPriceControllerMintConfigurationUpdatedData,
		CHAIN_ID,
	);

	await saveUSDCFixedPriceControllerProtocolFeeBPSUpdated(
		ctx,
		usdcFixedPriceControllerProtocolFeeBPSUpdatedData,
		CHAIN_ID,
	);

	await saveUSDCFixedPriceControllerReferralRewardBPSUpdated(
		ctx,
		usdcFixedPriceControllerReferralRewardBPSUpdatedData,
		CHAIN_ID,
	);

	await saveUSDCFixedPriceControllerReferralRewardToggled(
		ctx,
		usdcFixedPriceControllerReferralRewardToggledData,
		CHAIN_ID,
	);

	await saveUSDCFixedPriceControllerAlbumMintConfigUpdated(
		ctx,
		usdcFixedPriceControllerAlbumMintConfigurationUpdatedData,
		CHAIN_ID,
	);
});
