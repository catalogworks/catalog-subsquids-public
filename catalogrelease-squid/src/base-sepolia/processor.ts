import {
	type BlockHeader,
	type DataHandlerContext,
	EvmBatchProcessor,
	type EvmBatchProcessorFields,
	type Log as _Log,
	type Transaction as _Transaction,
} from "@subsquid/evm-processor";
import type { Store } from "@subsquid/typeorm-store";
import { assertNotNull } from "@subsquid/util-internal";

import * as CatalogRelease1155Contract from "../abi/cr1155";
import * as CatalogReleaseFactoryContract from "../abi/crfactory";
import * as USDCFixedPriceControllerContract from "../abi/usdcfixedpricecontroller";

export const CATALOG_RELEASE_FACTORY_ADDRESS =
	"0x055f3E685F462b4b517328283A3436e87E98B9E2";
export const USDC_FIXED_PRICE_CONTROLLER_ADDRESS =
	"0x86777318a91d4aE0f148AB9EBAC2dF4A9E18e11D";

export const CHAIN_ID = 84532;

export const processor = new EvmBatchProcessor()
	// Lookup archive by the network name in Subsquid registry
	// See https://docs.subsquid.io/evm-indexing/supported-networks/
	.setGateway("https://v2.archive.subsquid.io/network/base-sepolia")
	// Chain RPC endpoint is required for
	//  - indexing unfinalized blocks https://docs.subsquid.io/basics/unfinalized-blocks/
	//  - querying the contract state https://docs.subsquid.io/evm-indexing/query-state/
	.setRpcEndpoint({
		// Set the URL via .env for local runs or via secrets when deploying to Subsquid Cloud
		// https://docs.subsquid.io/deploy-squid/env-variables/
		url: assertNotNull(
			process.env.RPC_ENDPOINT_BASE_SEPOLIA,
			"No RPC endpoint supplied",
		),
		// More RPC connection options at https://docs.subsquid.io/evm-indexing/configuration/initialization/#set-data-source
		rateLimit: 40,
		requestTimeout: 100000,
	})
	.setFinalityConfirmation(75)
	.addLog({
		address: [CATALOG_RELEASE_FACTORY_ADDRESS],
		topic0: [
			CatalogReleaseFactoryContract.events.CRContractCreated.topic,
			CatalogReleaseFactoryContract.events.Initialized.topic,
			CatalogReleaseFactoryContract.events.OwnershipTransferred.topic,
			CatalogReleaseFactoryContract.events.Upgraded.topic,
		],
		transaction: true,
	})
	.addLog({
		topic0: [
			CatalogRelease1155Contract.events.AlbumPurchased.topic,
			CatalogRelease1155Contract.events.ApprovalForAll.topic,
			CatalogRelease1155Contract.events.ContractPermissionsUpdated.topic,
			CatalogRelease1155Contract.events.CreatorAttribution.topic,
			CatalogRelease1155Contract.events.Initialized.topic,
			CatalogRelease1155Contract.events.OwnershipTransferStarted.topic,
			CatalogRelease1155Contract.events.TokenCreated.topic,
			CatalogRelease1155Contract.events.TokenMinted.topic,
			CatalogRelease1155Contract.events.TokenPayoutAddressUpdated.topic,
			CatalogRelease1155Contract.events.TokenPermissionsUpdated.topic,
			CatalogRelease1155Contract.events.TokenPurchased.topic,
			CatalogRelease1155Contract.events.TransferBatch.topic,
			CatalogRelease1155Contract.events.TransferSingle.topic,
			CatalogRelease1155Contract.events.URI.topic,
			CatalogRelease1155Contract.events.Upgraded.topic,
		],
		transaction: true,
	})
	.addLog({
		address: [USDC_FIXED_PRICE_CONTROLLER_ADDRESS],
		topic0: [
			USDCFixedPriceControllerContract.events.AlbumMintConfigurationUpdated
				.topic,
			USDCFixedPriceControllerContract.events.MintConfigurationUpdated.topic,
			USDCFixedPriceControllerContract.events.OwnershipTransferStarted.topic,
			USDCFixedPriceControllerContract.events.OwnershipTransferred.topic,
			USDCFixedPriceControllerContract.events.ProtocolFeePercentageUpdated
				.topic,
			USDCFixedPriceControllerContract.events.ReferralRewardBPSUpdated.topic,
			USDCFixedPriceControllerContract.events.ReferralRewardToggled.topic,
		],
		transaction: true,
	})
	.setFields({
		log: {
			data: true,
			topics: true,
			transactionHash: true,
		},
		transaction: {
			from: true,
			value: true,
			hash: true,
			input: true,
		},
	})
	.setBlockRange({
		from: process.env.BASE_SEPOLIA_START_BLOCK
			? Number.parseInt(process.env.BASE_SEPOLIA_START_BLOCK)
			: 12956312,
	});

export type Fields = EvmBatchProcessorFields<typeof processor>;
export type Context = DataHandlerContext<Store, Fields>;
export type Block = BlockHeader<Fields>;
export type Log = _Log<Fields>;
export type Transaction = _Transaction<Fields>;
export type ProcessorContext<Store> = DataHandlerContext<Store, Fields>;
