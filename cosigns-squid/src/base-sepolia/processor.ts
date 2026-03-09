import { assertNotNull } from "@subsquid/util-internal";
import {
	BlockHeader,
	DataHandlerContext,
	EvmBatchProcessor,
	EvmBatchProcessorFields,
	Log as _Log,
	Transaction as _Transaction,
} from "@subsquid/evm-processor";

import { Store } from "@subsquid/typeorm-store";

import * as CosignContract from "../abi/cosigns";

export const CONTRACT_ADDRESS = "0xA9d06704e872C868be343C8DDBb2B412d17dea6c";
export const CHAIN_ID = 84532;

export const processor = new EvmBatchProcessor()
	.setGateway("https://v2.archive.subsquid.io/network/base-sepolia")
	.setRpcEndpoint({
		url: assertNotNull(
			process.env.RPC_ENDPOINT_BASE_SEPOLIA,
			"RPC_ENDPOINT_BASE_SEPOLIA is not set",
		),
		rateLimit: 40,
		requestTimeout: 100000,
	})
	.setFinalityConfirmation(75)
	.addLog({
		address: [CONTRACT_ADDRESS],
		topic0: [
			CosignContract.events.ApprovalForAll.topic,
			CosignContract.events.FeesUpdated.topic,
			CosignContract.events.Initialized.topic,
			CosignContract.events.OwnershipTransferred.topic,
			CosignContract.events.PermissionUpdated.topic,
			CosignContract.events.PlatformFeeRecipientUpdated.topic,
			CosignContract.events.ReferralRewardUpdated.topic,
			CosignContract.events.TokenCreated.topic,
			CosignContract.events.TokenMinted.topic,
			CosignContract.events.TokenPayoutAddressUpdated.topic,
			CosignContract.events.TokenPriceUpdated.topic,
			CosignContract.events.TokenPurchased.topic,
			CosignContract.events.TransferBatch.topic,
			CosignContract.events.TransferSingle.topic,
			CosignContract.events.URI.topic,
			CosignContract.events.Upgraded.topic,
		],
		transaction: true,
		range: {
			from: process.env.START_BLOCK_BASE_SEPOLIA
				? parseInt(process.env.START_BLOCK_BASE_SEPOLIA)
				: 3325250,
		},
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
		},
	})
	.setBlockRange({
		from: 3325250,
	});

export type Fields = EvmBatchProcessorFields<typeof processor>;
export type Context = DataHandlerContext<Store, Fields>;
export type Block = BlockHeader<Fields>;
export type Log = _Log<Fields>;
export type Transaction = _Transaction<Fields>;
export type ProcessorContext<Store> = DataHandlerContext<Store, Fields>;
