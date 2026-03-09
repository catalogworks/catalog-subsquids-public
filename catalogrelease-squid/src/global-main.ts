import type {
	Block as MainnetBlock,
	// processor as mainnetprocessor,
} from "./base-mainnet/processor";
import type {
	Context as MainnetContext,
	Fields as MainnetFields,
	Log as MainnetLog,
} from "./base-mainnet/processor";
import type {
	Block as SepoliaBlock,
	// processor as sepoliaprocessor,
} from "./base-sepolia/processor";
import type {
	Context as SepoliaContext,
	Fields as SepoliaFields,
	Log as SepoliaLog,
} from "./base-sepolia/processor";

import { In } from "typeorm";

import { decodeAbiParameters, decodeFunctionData, zeroAddress } from "viem";
import * as CR1155 from "./abi/cr1155";
import * as CRFactoryContract from "./abi/crfactory";
import * as USDCFixedPriceController from "./abi/usdcfixedpricecontroller";
import { catalogReleaseContractViemABI } from "./abi/cr1155-viemabi";
import { catalogReleaseFactoryContractViemABI } from "./abi/crfactory-viemabi";
import { USDCFixedPriceControllerContractViemABI } from "./abi/usdcfixedpricecontroller-viemabi";
import {
	Artwork,
	Attributes,
	CRAlbum,
	CRAlbumPurchased,
	CRApprovalForAll,
	CRAuthScope,
	CRContract,
	CRContractCreated,
	CRContractPermissionsUpdated,
	CRContractUpgraded,
	CRCreatorAttribution,
	CRFactory,
	CRFactoryInitialized,
	CRFactoryOwnershipTransferred,
	CRFactoryUpgraded,
	CRInitialized,
	CROwnershipTransferStarted,
	CROwnershipTransferred,
	CRToken,
	CRTokenCreated,
	CRTokenMinted,
	CRTokenPayoutAddressUpdated,
	CRTokenPermissionsUpdated,
	CRTokenPurchased,
	CRTokenTransferBatch,
	CRTokenTransferSingle,
	CRTokenURIUpdated,
	CatalogReleaseMetadata,
	Credit,
	Lyrics,
	Project,
	USDCFixedPriceControllerAlbumMintConfigUpdated,
	USDCFixedPriceControllerMintConfigUpdated,
	USDCFixedPriceControllerProtocolFeeBPSUpdated,
	USDCFixedPriceControllerReferralRewardBPSUpdated,
	USDCFixedPriceControllerReferralRewardToggled,
	Visualizer,
} from "./model";
import {
	computePurchaseValueDistribution,
	createCatalogMetadataEntity,
	fetchMetadata,
	updateCatalogMetadataEntity,
} from "./global-utils";
import { isCatalogMetadataSchema } from "./metadataSchemaCheck";

export function generateCRTokenEntityId(
	tokenId: string,
	contract: string,
	chainId: number,
) {
	return `${chainId}-${contract}-${tokenId}`;
}

export function generateCRContractEntityId(contract: string, chainId: number) {
	return `${chainId}-${contract}`;
}

export function generateCRAlbumEntityId(
	albumId: bigint,
	contract: string,
	chainId: number,
) {
	return `${chainId}-${contract}-${albumId}`;
}

export function generateCatalogReleaseMetadataEntityId(
	tokenId: string,
	contract: string,
	chainId: number,
) {
	return `${chainId}-${contract}-${tokenId}`;
}

export function bigIntArrayToNumberArray(bigIntArray: bigint[]): number[] {
	return bigIntArray.map((bigInt) => Number(bigInt));
}

enum AuthScope {
	OWNER = 1 << 0,
	ARTIST = 1 << 1,
	MANAGER = 1 << 2,
}

export function translateAuthScope(scope: bigint): CRAuthScope[] {
	const result: CRAuthScope[] = [];

	const scopeMapping: Record<AuthScope, CRAuthScope> = {
		[AuthScope.OWNER]: CRAuthScope.AUTH_SCOPE_OWNER,
		[AuthScope.ARTIST]: CRAuthScope.AUTH_SCOPE_ARTIST,
		[AuthScope.MANAGER]: CRAuthScope.AUTH_SCOPE_MANAGER,
	};

	for (let i = 0; i < Object.keys(AuthScope).length / 2; i++) {
		const bitValue = BigInt(1) << BigInt(i);
		if ((scope & bitValue) === bitValue) {
			const authScope = (1 << i) as AuthScope;
			const crAuthScope = scopeMapping[authScope];
			result.push(crAuthScope);
		}
	}

	return result;
}

export interface BaseEvent {
	id: string;
	blockNumber: number;
	timestamp: Date;
	txHash: string;
	chainId: number;
	contractAddress: string;
	from: string;
	to: string;
	block: MainnetBlock | SepoliaBlock;
}
// Factory Interfaces
export interface CRFactoryCRContractCreatedEvent extends BaseEvent {
	crContract: string;
	creator: string;
}

export interface CRFactoryInitializedEvent extends BaseEvent {
	version: bigint;
}

export interface CRFactoryOwnershipTransferredEvent extends BaseEvent {
	previousOwner: string;
	newOwner: string;
}

export interface CRFactoryUpgradedEvent extends BaseEvent {
	newImplementation: string;
}

// CR1155 Interfaces
export interface CR1155AlbumPurchasedEvent extends BaseEvent {
	buyer: string;
	recipient: string;
	albumId: bigint;
	amount: number;
	value: bigint;
	ref0: string;
	ref1: string;
}

export interface CR1155ApprovalForAllEvent extends BaseEvent {
	operator: string;
	approved: boolean;
}

export interface CR1155ContractPermissionsUpdatedEvent extends BaseEvent {
	permissionScope: bigint;
	operator: string;
}

export interface CR1155CreatorAttributionEvent extends BaseEvent {
	creator: string;
	structHash: string;
	domainName: string;
	version: string;
	signature: string;
}

export interface CR1155InitializedEvent extends BaseEvent {
	version: bigint;
	artist?: string;
	operator?: string;
	contractURI?: string;
	name?: string;
	nonce?: bigint;
}

export interface CR1155OwnershipTransferStartedEvent extends BaseEvent {
	fromAddress: string;
	toAddress: string;
}

export interface CR1155OwnershipTransferredEvent extends BaseEvent {
	previousOwner: string;
	newOwner: string;
}

export interface CR1155TokenCreatedEvent extends BaseEvent {
	tokenId: bigint;
	uri: string;
	contentHash: string;
	artist: string;
	artistPayoutAddress: string;
	tokenPrice: bigint;
}

export interface CR1155TokenMintedEvent extends BaseEvent {
	tokenId: bigint;
	recipient: string;
	amount: bigint;
	data: string;
}

export interface CR1155TokenPayoutAddressUpdatedEvent extends BaseEvent {
	payoutAddress: string;
	tokenId: bigint;
}

export interface CR1155TokenPermissionsUpdatedEvent extends BaseEvent {
	tokenId: bigint;
	permissionScope: bigint;
	operator: string;
}

export interface CR1155TokenPurchasedEvent extends BaseEvent {
	buyer: string;
	recipient: string;
	tokenId: bigint;
	amount: bigint;
	value: bigint;
	ref0: string;
	ref1: string;
}

export interface CR1155TransferBatchEvent extends BaseEvent {
	operator: string;
	fromAddress: string;
	toAddress: string;
	tokenIds: bigint[];
	amounts: bigint[];
}

export interface CR1155TransferSingleEvent extends BaseEvent {
	operator: string;
	fromAddress: string;
	toAddress: string;
	tokenId: bigint;
	amount: bigint;
}

export interface CR1155URIUpdatedEvent extends BaseEvent {
	tokenId: bigint;
	uri: string;
}

export interface CR1155UpgradedEvent extends BaseEvent {
	newImplementation: string;
}

// USDC Fixed Price Controller Interfaces
export interface USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent
	extends BaseEvent {
	albumId: bigint;
	tokenIds: bigint[];
	albumPrice: bigint;
	albumFundsRecipient: string;
	releaseContractAddress: string;
}

export interface USDCFixedPriceControllerMintConfigurationUpdatedEvent
	extends BaseEvent {
	tokenId: bigint;
	price: bigint;
	fundsRecipient: string;
	releaseContractAddress: string;
}

export interface USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent
	extends BaseEvent {
	protocolFeeBPS: bigint;
}

export interface USDCFixedPriceControllerReferralRewardBPSUpdatedEvent
	extends BaseEvent {
	referralRewardBPS: bigint;
}

export interface USDCFixedPriceControllerReferralRewardToggledEvent
	extends BaseEvent {
	enabled: boolean;
	releaseContractAddress: string;
}

// Handlers

export function handleCRFactoryCRContractCreated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CRFactoryCRContractCreatedEvent {
	const event = CRFactoryContract.events.CRContractCreated.decode(log);

	const contractCreated: CRFactoryCRContractCreatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		crContract: event._contractAddress,
		creator: event._creator,
	};
	return contractCreated;
}

export function handleCRFactoryInitialized(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CRFactoryInitializedEvent {
	const event = CRFactoryContract.events.Initialized.decode(log);

	const txCalldata = log.getTransaction().input;

	const initialized: CRFactoryInitializedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		version: event.version,
	};
	return initialized;
}

export function handleCRFactoryOwnershipTransferred(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CRFactoryOwnershipTransferredEvent {
	const event = CRFactoryContract.events.OwnershipTransferred.decode(log);
	const ownershipTransferred: CRFactoryOwnershipTransferredEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		previousOwner: event.previousOwner,
		newOwner: event.newOwner,
	};
	return ownershipTransferred;
}

export function handleCRFactoryUpgraded(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
): CRFactoryUpgradedEvent {
	const event = CRFactoryContract.events.Upgraded.decode(log);
	const upgraded: CRFactoryUpgradedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: CONTRACT_ADDRESS,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		newImplementation: event.implementation,
	};
	return upgraded;
}

export function handleCR1155AlbumPurchased(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155AlbumPurchasedEvent {
	const event = CR1155.events.AlbumPurchased.decode(log);

	const txCalldata = log.getTransaction().input;
	// decode the calldata
	const decodedCalldata =
		CR1155.functions.purchaseAlbumWithValue.decode(txCalldata);

	const albumPurchased: CR1155AlbumPurchasedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		buyer: event.buyer,
		// @note : recipient is not a field in the AlbumPurchased event, this needs to be the recipient from the transfer
		recipient: decodedCalldata._to ? decodedCalldata._to : event.buyer,
		albumId: event.albumId,
		amount: 1,
		ref0: event.referrer0,
		ref1: event.referrer1,
		value: decodedCalldata._value ? decodedCalldata._value : 0n,
	};
	return albumPurchased;
}

export function handleCR1155ApprovalForAll(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155ApprovalForAllEvent {
	const event = CR1155.events.ApprovalForAll.decode(log);
	const approvalForAll: CR1155ApprovalForAllEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		operator: event.operator,
		approved: event.approved,
	};
	return approvalForAll;
}

export function handleCR1155ContractPermissionsUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155ContractPermissionsUpdatedEvent {
	const event = CR1155.events.ContractPermissionsUpdated.decode(log);
	const contractPermissionsUpdated: CR1155ContractPermissionsUpdatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		permissionScope: event.authScope,
		operator: event.user,
	};
	return contractPermissionsUpdated;
}

export function handleCR1155CreatorAttribution(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155CreatorAttributionEvent {
	const event = CR1155.events.CreatorAttribution.decode(log);
	const creatorAttribution: CR1155CreatorAttributionEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		creator: event.creator,
		structHash: event.structHash,
		domainName: event.domainName,
		version: event.version,
		signature: event.signature,
	};
	return creatorAttribution;
}

export function handleCR1155Initialized(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155InitializedEvent {
	const tx = log.getTransaction();
	console.log("tx", tx);
	// @todo : remove mutable ref, use const
	let event;
	try {
		event = CR1155.events.Initialized.decode(log);
	} catch (e) {
		console.error("Error decoding Initialized event:", e);
		throw e;
	}

	const decoded = decodeFunctionData({
		abi: catalogReleaseFactoryContractViemABI,
		data: log.getTransaction().input as `0x${string}`,
	});

	const decodedFunctionName = decoded.functionName;
	const decodedArgs = decoded.args;

	const selector = log.getTransaction().input.slice(0, 10);

	ctx.log.info(`decoded function name: ${decodedFunctionName}`);
	ctx.log.info(`decoded args: ${decodedArgs}`);

	type UnsignedTxData = {
		_artist: string | `0x${string}`;
		_operator: string | `0x${string}`;
		_contractURI: string;
		_name: string;
		_calls: string[] | `0x${string}`[];
	};
	type SignedTxData = {
		artist: string | `0x${string}`;
		operator: string | `0x${string}`;
		contractURI: string;
		name: string;
		data?: string | `0x${string}` | `0x${string}`[];
		signature?: string | `0x${string}`;
		nonce: bigint;
	};

	let txData: UnsignedTxData | SignedTxData;

	// handle arranging data for deployReleaseContractWithCalls
	if (
		decodedFunctionName === "deployReleaseContractWithCalls" &&
		selector === "0xcab9d1b3"
	) {
		//map args to correct fields
		const [artist, operator, contractURI, name, calls] = decodedArgs;
		txData = {
			_artist: artist as `0x${string}`,
			_operator: operator as `0x${string}`,
			_contractURI: contractURI as string,
			_name: name as string,
			_calls: calls as `0x${string}`[],
		};
	} else if (
		decodedFunctionName === "deployReleaseContractWithCallsDeterministic" &&
		selector === "0xf1907f29"
	) {
		//map args to correct fields
		const [artist, operator, contractURI, name, calls] = decodedArgs;
		txData = {
			_artist: artist as `0x${string}`,
			_operator: operator as `0x${string}`,
			_contractURI: contractURI as string,
			_name: name as string,
			_calls: calls as `0x${string}`[],
		};
	} else {
		// selector is "0x104b7dab" (deployReleaseContractWithCallsDeterministic with signature)
		const [artist, operator, contractURI, name, data, signature, calls] =
			decodedArgs;

		const params = [
			{
				type: "tuple",
				components: [
					{ name: "artist", type: "address" },
					{ name: "operator", type: "address" },
					{ name: "contractURI", type: "string" },
					{ name: "name", type: "string" },
					{ name: "nonce", type: "uint256" },
				],
			},
		];
		try {
			const decode = decodeAbiParameters(params, data as `0x${string}`);
			ctx.log.info(`decoded data: ${decode.toString()}}`);

			txData = {
				artist: artist as `0x${string}`,
				operator: operator as `0x${string}`,
				contractURI: contractURI as string,
				name: name as string,
				data: data as `0x${string}`,
				signature: signature as `0x${string}`,
				nonce: (decode[4] as bigint) ? (decode[4] as bigint) : 0n,
			};
		} catch (e) {
			console.error("Error decoding ABI parameters:", e);
			throw e;
		}
	}

	const artist = "artist" in txData ? txData.artist : txData._artist;
	const operator = "operator" in txData ? txData.operator : txData._operator;
	const contractURI =
		"contractURI" in txData ? txData.contractURI : txData._contractURI;
	const name = "name" in txData ? txData.name : txData._name;
	const nonce = "nonce" in txData ? txData.nonce : 0n;

	const initialized: CR1155InitializedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		version: event.version,
		artist: artist,
		operator: operator,
		contractURI: contractURI,
		name: name,
		nonce: nonce,
	};

	return initialized;
}

export function handleCR1155OwnershipTransferStarted(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	// CONTRACT_ADDRESS: string,
): CR1155OwnershipTransferStartedEvent {
	const event = CR1155.events.OwnershipTransferStarted.decode(log);
	const ownershipTransferStarted: CR1155OwnershipTransferStartedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		fromAddress: event.previousOwner,
		toAddress: event.newOwner,
	};
	return ownershipTransferStarted;
}

export function handleCR1155OwnershipTransferred(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155OwnershipTransferredEvent {
	const event = CR1155.events.OwnershipTransferred.decode(log);
	const ownershipTransferred: CR1155OwnershipTransferredEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		previousOwner: event.previousOwner,
		newOwner: event.newOwner,
	};
	return ownershipTransferred;
}

export function handleCR1155TokenCreated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TokenCreatedEvent {
	const event = CR1155.events.TokenCreated.decode(log);

	/// decode tx data
	let decoded;

	// really fucked up try catch nesting to handle all cases
	try {
		decoded = decodeFunctionData({
			abi: catalogReleaseContractViemABI,
			data: log.getTransaction().input as `0x${string}`,
		});
	} catch (e) {
		ctx.log.info(`Error decoding function data: ${e}`);
		// not from the release contract
		try {
			decoded = decodeFunctionData({
				abi: catalogReleaseFactoryContractViemABI,
				data: log.getTransaction().input as `0x${string}`,
			});
		} catch (e) {
			ctx.log.info(`Error decoding function data: ${e}`);
			// not from the factory contract
			throw new Error(`failed to decode in handleCR1155TokenCreated: ${e}`);
		}
	}

	const decodedFunctionName = decoded.functionName;
	const decodedArgs = decoded.args;

	const selector = log.getTransaction().input.slice(0, 10);

	ctx.log.info(`decoded function name: ${decodedFunctionName}`);
	ctx.log.info(`decoded args: ${decodedArgs}`);

	type UnsignedTxData = {
		artist: string | `0x${string}`;
		artistPayoutAddress: string | `0x${string}`;
		contentHash: string | `0x${string}`;
		uri: string;
		tokenPrice: bigint;
	};

	type SignedTxData = {
		artist: string | `0x${string}`;
		artistPayoutAddress: string | `0x${string}`;
		contentHash: string | `0x${string}`;
		uri: string;
		tokenPrice: bigint;
		nonce: bigint;
	};

	let txData: UnsignedTxData | SignedTxData;

	// token created in lzPurchaseTokenWithValue
	if (decodedFunctionName === "lzPurchaseTokenWithValue") {
		const [data, signature, recipient, amount, value, ref0, ref1] = decodedArgs;
		// CR1155TokenConfig struct
		const params = [
			{
				type: "tuple",
				components: [
					{ name: "artist", type: "address" },
					{ name: "artistPayoutAddress", type: "address" },
					{ name: "contentHash", type: "bytes32" },
					{ name: "uri", type: "string" },
					{ name: "tokenPrice", type: "uint256" },
					{ name: "nonce", type: "uint256" },
				],
			},
		];

		const decode = decodeAbiParameters(params, data as `0x${string}`);
		txData = decode[0] as SignedTxData;
	} else if (decodedFunctionName === "setupToken") {
		const [input] = decodedArgs;
		txData = input as UnsignedTxData;
	} else if (decodedFunctionName === "multicall") {
		const [calls] = decodedArgs;
		const formattedCalls = calls as `0x${string}`[];

		const callTxDatas: UnsignedTxData[] = [];
		// iterate though calldata
		for (const call of formattedCalls) {
			const decodedCall = decodeFunctionData({
				abi: catalogReleaseContractViemABI,
				data: call,
			});

			if (decodedCall.functionName === "setupToken") {
				const [input] = decodedCall.args;
				callTxDatas.push(input);
			}

			if (decodedCall.functionName === "lzPurchaseTokenWithValue") {
				const [data, signature, recipient, amount, value, ref0, ref1] =
					decodedCall.args;
				const params = [
					{
						type: "tuple",
						components: [
							{ name: "artist", type: "address" },
							{ name: "artistPayoutAddress", type: "address" },
							{ name: "contentHash", type: "bytes32" },
							{ name: "uri", type: "string" },
							{ name: "tokenPrice", type: "uint256" },
							{ name: "nonce", type: "uint256" },
						],
					},
				];

				const decode = decodeAbiParameters(params, data as `0x${string}`);
				callTxDatas.push(decode[0] as SignedTxData);
			}
		}

		// find call in callTxData where uri matches event.uri and contentHash matches event.contentHash
		const foundTxData = callTxDatas.find((callTxData) => {
			return (
				callTxData.uri === event._uri &&
				callTxData.contentHash === event._contentHash
			);
		});

		if (!foundTxData) {
			throw new Error("No matching call found in callTxData");
		}

		txData = foundTxData;
	} else {
		// get call from deployment of contract
		throw new Error("Invalid function call");
	}

	const artist = txData.artist;
	const artistPayoutAddress = txData.artistPayoutAddress;
	const contentHash = txData.contentHash;
	const uri = txData.uri;
	const tokenPrice = txData.tokenPrice;

	const tokenCreated: CR1155TokenCreatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		tokenId: event._tokenId,
		uri: event._uri ? event._uri : uri,
		contentHash: event._contentHash ? event._contentHash : contentHash,
		artist: artist,
		artistPayoutAddress: artistPayoutAddress,
		tokenPrice: tokenPrice,
	};
	return tokenCreated;
}

export function handleCR1155TokenMinted(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TokenMintedEvent {
	const event = CR1155.events.TokenMinted.decode(log);

	// @todo : type or set as any
	let decoded;

	try {
		decoded = decodeFunctionData({
			abi: catalogReleaseContractViemABI,
			data: log.getTransaction().input as `0x${string}`,
		});
	} catch (e) {
		ctx.log.info(`Error decoding function data: ${e}`);
		// not from the release contract
		try {
			decoded = decodeFunctionData({
				abi: catalogReleaseFactoryContractViemABI,
				data: log.getTransaction().input as `0x${string}`,
			});
		} catch (e) {
			ctx.log.info(`Error decoding function data: ${e}`);
			// not from the factory contract
			throw new Error(`failed to decode in handleCR1155TokenCreated: ${e}`);
		}
	}

	const decodedFunctionName = decoded.functionName;
	const decodedArgs = decoded.args;

	const selector = log.getTransaction().input.slice(0, 10);

	ctx.log.info(`decoded function name: ${decodedFunctionName}`);
	ctx.log.info(`decoded args: ${decodedArgs}`);

	type UnsignedTxData = {
		_to: string;
		_tokenId: bigint;
		_amount: bigint;
		_data: string;
	};

	type SignedTxData = {
		recipient: string;
		tokenId: bigint;
		amount: bigint;
		data: string;
		nonce: bigint;
	};

	let txData: UnsignedTxData | SignedTxData;

	// unsigned case
	if (decodedFunctionName === "mintTokenAdmin" && selector === "0x2b409b7f") {
		const [_to, _tokenId, _amount, _data] = decodedArgs;

		txData = {
			_to: _to as string,
			_tokenId: _tokenId as bigint,
			_amount: _amount as bigint,
			_data: _data as string,
		};

		// signed case
	} else if (
		decodedFunctionName === "mintTokenAdmin" &&
		selector === "0x7d096713"
	) {
		const [_data, _signature, _signer] = decodedArgs;

		// CR1155MintTokenAdmin struct
		const params = [
			{
				type: "tuple",
				components: [
					{ name: "recipient", type: "address" },
					{ name: "tokenId", type: "uint256" },
					{ name: "amount", type: "uint256" },
					{ name: "data", type: "bytes" },
					{ name: "nonce", type: "uint256" },
				],
			},
		];

		const decode = decodeAbiParameters(params, _data as `0x${string}`);

		txData = decode[0] as SignedTxData;
	} else {
		// so i throw my hands up and play my song (invalid function call) yeah yeah yeah it's a party in the usa
		throw new Error(
			`unknown function call: ${decodedFunctionName} - ${selector} in handleCR1155TokenMinted`,
		);
	}

	const recipient = "recipient" in txData ? txData.recipient : txData._to;
	const data = "data" in txData ? txData.data : txData._data;

	const tokenMinted: CR1155TokenMintedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		tokenId: event.tokenId,
		// @note : event.artist is the recipient
		recipient: recipient ? recipient : event.artist,
		amount: event.amount,
		data: data ? data : "",
	};
	return tokenMinted;
}

export function handleCR1155TokenPayoutAddressUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TokenPayoutAddressUpdatedEvent {
	const event = CR1155.events.TokenPayoutAddressUpdated.decode(log);
	const tokenPayoutAddressUpdated: CR1155TokenPayoutAddressUpdatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		payoutAddress: event.payoutAddress,
		tokenId: event.tokenId,
	};
	return tokenPayoutAddressUpdated;
}

export function handleCR1155TokenPermissionsUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TokenPermissionsUpdatedEvent {
	const event = CR1155.events.TokenPermissionsUpdated.decode(log);
	const tokenPermissionsUpdated: CR1155TokenPermissionsUpdatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		tokenId: event.tokenId,
		permissionScope: event.authScope,
		operator: event.user,
	};
	return tokenPermissionsUpdated;
}

export function handleCR1155TokenPurchased(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TokenPurchasedEvent {
	const event = CR1155.events.TokenPurchased.decode(log);

	// handle decoding to get input value
	/// decode tx data
	// @todo : type or set as any
	let decoded;

	// really fucked up try catch nesting to handle all cases
	try {
		decoded = decodeFunctionData({
			abi: catalogReleaseContractViemABI,
			data: log.getTransaction().input as `0x${string}`,
		});
	} catch (e) {
		ctx.log.info(`Error decoding function data: ${e}`);
		// not from the release contract
		try {
			decoded = decodeFunctionData({
				abi: catalogReleaseFactoryContractViemABI,
				data: log.getTransaction().input as `0x${string}`,
			});
		} catch (e) {
			ctx.log.info(`Error decoding function data: ${e}`);
			// not from the factory contract
			throw new Error(`failed to decode in handleCR1155TokenCreated: ${e}`);
		}
	}

	const decodedFunctionName = decoded.functionName;
	const decodedArgs = decoded.args;

	const selector = log.getTransaction().input.slice(0, 10);

	ctx.log.info(`decoded function name: ${decodedFunctionName}`);
	ctx.log.info(`decoded args: ${decodedArgs}`);

	type UnsignedTxData = {
		artist: string | `0x${string}`;
		artistPayoutAddress: string | `0x${string}`;
		contentHash: string | `0x${string}`;
		uri: string;
		tokenPrice: bigint;
	};

	type SignedTxData = {
		artist: string | `0x${string}`;
		artistPayoutAddress: string | `0x${string}`;
		contentHash: string | `0x${string}`;
		uri: string;
		tokenPrice: bigint;
		nonce: bigint;
	};

	type SignedDataLzPurchase = {
		signedData: SignedTxData;
		recipient: string | `0x${string}`;
		amount: bigint;
		value: bigint;
		ref0: string;
		ref1: string;
	};

	type UnsignedDataPurchase = {
		recipient: string | `0x${string}`;
		tokenId: bigint;
		amount: bigint;
		value: bigint;
		ref0: string | `0x${string}`;
		ref1: string | `0x${string}`;
	};

	let txData:
		| UnsignedTxData
		| SignedTxData
		| SignedDataLzPurchase
		| UnsignedDataPurchase;

	// token purchased in lzPurchaseTokenWithValue
	if (decodedFunctionName === "lzPurchaseTokenWithValue") {
		const [data, signature, recipient, amount, value, ref0, ref1] = decodedArgs;
		// CR1155TokenConfig struct
		const params = [
			{
				type: "tuple",
				components: [
					{ name: "artist", type: "address" },
					{ name: "artistPayoutAddress", type: "address" },
					{ name: "contentHash", type: "bytes32" },
					{ name: "uri", type: "string" },
					{ name: "tokenPrice", type: "uint256" },
					{ name: "nonce", type: "uint256" },
				],
			},
		];

		const decode = decodeAbiParameters(params, data as `0x${string}`);
		txData = {
			signedData: decode[0] as SignedTxData,
			recipient: recipient as `0x${string}`,
			amount: amount as bigint,
			value: value as bigint,
			ref0: ref0 as string,
			ref1: ref1 as string,
		};
	} else if (decodedFunctionName === "setupToken") {
		const [input] = decodedArgs;
		txData = input as UnsignedTxData;
	} else if (decodedFunctionName === "purchaseTokenWithValue") {
		const [to, tokenId, amount, value, ref0, ref1] = decodedArgs;
		txData = {
			recipient: to as `0x${string}`,
			tokenId: tokenId as bigint,
			amount: amount as bigint,
			value: value as bigint,
			ref0: ref0 as `0x${string}`,
			ref1: ref1 as `0x${string}`,
		};
	} else {
		// get call from deployment of contract
		throw new Error(
			`Invalid function call, at txHash: ${log.transactionHash}, block: ${log.block.height}`,
		);
	}

	const value = txData && "value" in txData ? txData.value : 0n;

	const tokenPurchased: CR1155TokenPurchasedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		buyer: event.buyer,
		recipient: event.buyer,
		tokenId: event.tokenId,
		amount: event.amount,
		// @note : value is not a field in the TokenPurchased event, this needs to be the value from the transfer
		value: value,
		ref0: event.referrer0,
		ref1: event.referrer1,
	};
	return tokenPurchased;
}

export function handleCR1155TransferBatch(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TransferBatchEvent {
	const event = CR1155.events.TransferBatch.decode(log);
	const transferBatch: CR1155TransferBatchEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		operator: event.operator,
		fromAddress: event.from,
		toAddress: event.to,
		tokenIds: event.ids,
		amounts: event.values,
	};
	return transferBatch;
}

export function handleCR1155TransferSingle(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155TransferSingleEvent {
	const event = CR1155.events.TransferSingle.decode(log);
	const transferSingle: CR1155TransferSingleEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		operator: event.operator,
		fromAddress: event.from,
		toAddress: event.to,
		tokenId: event.id,
		amount: event.value,
	};
	return transferSingle;
}

export function handleCR1155URIUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155URIUpdatedEvent {
	const event = CR1155.events.URI.decode(log);
	const uriUpdated: CR1155URIUpdatedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		tokenId: event.id,
		uri: event.value,
	};
	return uriUpdated;
}

export function handleCR1155Upgraded(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): CR1155UpgradedEvent {
	const event = CR1155.events.Upgraded.decode(log);
	const upgraded: CR1155UpgradedEvent = {
		id: log.id,
		blockNumber: log.block.height,
		timestamp: new Date(log.block.timestamp),
		txHash: log.transaction?.hash ? log.transaction?.hash : log.transactionHash,
		chainId: CHAIN_ID,
		contractAddress: log.address,
		from: log.transaction?.from ? log.transaction?.from : "",
		to: log.transaction?.to ? log.transaction?.to : "",
		block: log.block,
		newImplementation: event.implementation,
	};
	return upgraded;
}

export function handleUSDCFixedPriceControllerAlbumMintConfigurationUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent {
	const event =
		USDCFixedPriceController.events.AlbumMintConfigurationUpdated.decode(log);
	const albumMintConfigurationUpdated: USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction?.hash
				? log.transaction?.hash
				: log.transactionHash,
			chainId: CHAIN_ID,
			contractAddress: log.address,
			from: log.transaction?.from ? log.transaction?.from : "",
			to: log.transaction?.to ? log.transaction?.to : "",
			block: log.block,
			albumId: event.albumId,
			tokenIds: event.configuration.tokenIds,
			albumPrice: event.configuration.albumPrice,
			albumFundsRecipient: event.configuration.fundsRecipient,
			releaseContractAddress: event.releaseContract,
		};
	return albumMintConfigurationUpdated;
}

export function handleUSDCFixedPriceControllerMintConfigurationUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): USDCFixedPriceControllerMintConfigurationUpdatedEvent {
	const event =
		USDCFixedPriceController.events.MintConfigurationUpdated.decode(log);
	ctx.log.info(
		`handle mint configuration updated event release contract: ${event.releaseContract}`,
	);
	const mintConfigurationUpdated: USDCFixedPriceControllerMintConfigurationUpdatedEvent =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction?.hash
				? log.transaction?.hash
				: log.transactionHash,
			chainId: CHAIN_ID,
			contractAddress: log.address,
			from: log.transaction?.from ? log.transaction?.from : "",
			to: log.transaction?.to ? log.transaction?.to : "",
			block: log.block,
			tokenId: event.tokenId,
			price: event.configuration.pricePerToken,
			fundsRecipient: event.configuration.fundsRecipient,
			releaseContractAddress: event.releaseContract,
		};
	return mintConfigurationUpdated;
}

export function handleUSDCFixedPriceControllerProtocolFeeBPSUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
	// CONTRACT_ADDRESS: string,
): USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent {
	const event =
		USDCFixedPriceController.events.ProtocolFeePercentageUpdated.decode(log);
	const protocolFeeBPSUpdated: USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction?.hash
				? log.transaction?.hash
				: log.transactionHash,
			chainId: CHAIN_ID,
			contractAddress: log.address,
			from: log.transaction?.from ? log.transaction?.from : "",
			to: log.transaction?.to ? log.transaction?.to : "",
			block: log.block,
			protocolFeeBPS: event.protocolFeePercentage,
		};
	return protocolFeeBPSUpdated;
}

export function handleUSDCFixedPriceControllerReferralRewardBPSUpdated(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): USDCFixedPriceControllerReferralRewardBPSUpdatedEvent {
	const event =
		USDCFixedPriceController.events.ReferralRewardBPSUpdated.decode(log);
	const referralRewardBPSUpdated: USDCFixedPriceControllerReferralRewardBPSUpdatedEvent =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction?.hash
				? log.transaction?.hash
				: log.transactionHash,
			chainId: CHAIN_ID,
			contractAddress: log.address,
			from: log.transaction?.from ? log.transaction?.from : "",
			to: log.transaction?.to ? log.transaction?.to : "",
			block: log.block,
			referralRewardBPS: event.referralRewardBPS,
		};
	return referralRewardBPSUpdated;
}

export function handleUSDCFixedPriceControllerReferralRewardToggled(
	ctx: MainnetContext | SepoliaContext,
	log: MainnetLog | SepoliaLog,
	CHAIN_ID: number,
): USDCFixedPriceControllerReferralRewardToggledEvent {
	const event =
		USDCFixedPriceController.events.ReferralRewardToggled.decode(log);
	const referralRewardToggled: USDCFixedPriceControllerReferralRewardToggledEvent =
		{
			id: log.id,
			blockNumber: log.block.height,
			timestamp: new Date(log.block.timestamp),
			txHash: log.transaction?.hash
				? log.transaction?.hash
				: log.transactionHash,
			chainId: CHAIN_ID,
			contractAddress: log.address,
			from: log.transaction?.from ? log.transaction?.from : "",
			to: log.transaction?.to ? log.transaction?.to : "",
			block: log.block,
			enabled: event.enabled,
			releaseContractAddress: event.releaseContract,
		};
	return referralRewardToggled;
}

// Save functions

export async function saveCRFactoryCRContractCreated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CRFactoryCRContractCreatedEvent[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	const cr1155Addresses: Set<string> = new Set();

	for (const data of logDatas) {
		cr1155Addresses.add(data.crContract);
	}

	const cr1155Createds: CRContractCreated[] = [];
	const crContracts: CRContract[] = [];

	const contracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...cr1155Addresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const contractCreatedData of logDatas) {
		const crContractAddress = contractCreatedData.crContract;
		ctx.log.info(`Processing CR1155 contract ${crContractAddress}`);
		const creator = contractCreatedData.creator;

		let crContract = contracts.get(crContractAddress);

		// likely null here
		if (crContract == null) {
			const newCRContract = new CR1155.Contract(
				ctx,
				{ height: contractCreatedData.blockNumber },
				crContractAddress,
			);

			// read contract data here
			const contractURI = await newCRContract.contractURI();
			const contractName = await newCRContract.name();
			const isReferralRewardEnabled = await newCRContract.referralReward();
			const totalTokens = await newCRContract.tokenCount();
			const implementationAddress = await newCRContract.implementation();
			const priceControllerContract =
				await newCRContract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(crContractAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: crContractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: creator.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(contractCreatedData.blockNumber),
				createdAtTimestamp: contractCreatedData.timestamp,
				createdAtTxHash: contractCreatedData.txHash,
				deployerAddress: contractCreatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			contracts.set(crContractAddress, crContract);
		}

		// create factory event entity
		const crCreated = new CRContractCreated({
			id: contractCreatedData.id,
			createdAtBlockNumber: BigInt(contractCreatedData.blockNumber),
			createdAtTimestamp: contractCreatedData.timestamp,
			createdAtTxHash: contractCreatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: CONTRACT_ADDRESS,
			deployerAddress: contractCreatedData.from.toLowerCase(),
			factoryAddress: contractCreatedData.to,
			creator: creator.toLowerCase(),
			implementationAddress: crContract.implementationAddress,
			createdAddress: crContractAddress,
		});

		cr1155Createds.push(crCreated);
	}

	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...cr1155Createds.values()]);
}

export async function saveCRFactoryInitialized(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CRFactoryInitializedEvent[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	const factoryAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		factoryAddresses.add(data.contractAddress);
	}

	const initializeds: CRFactoryInitialized[] = [];
	const factories: CRFactory[] = [];

	const existingFactories = await ctx.store
		.findBy(CRFactory, {
			contractAddress: In([...factoryAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const factoryInitData of logDatas) {
		const factoryAddress = factoryInitData.contractAddress;
		const factoryProxyVersion = factoryInitData.version;

		let factory = existingFactories.get(factoryAddress);

		// likely null here
		if (factory == null) {
			const contract = new CRFactoryContract.Contract(
				ctx,
				{ height: factoryInitData.blockNumber },
				factoryAddress,
			);

			const fatoryOwner = await contract.owner();
			const cr1155Implementation = await contract.cr1155Implementation();
			const usdcFixedPriceController =
				await contract.usdcFixedPriceController();

			factory = new CRFactory({
				id: generateCRContractEntityId(factoryAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: factoryAddress,
				ownerAddress: fatoryOwner.toLowerCase(),
				catalogReleaseImplementationAddress: cr1155Implementation,
				usdcFixedPriceControllerAddress: usdcFixedPriceController,
				createdAtBlockNumber: BigInt(factoryInitData.blockNumber),
				createdAtTimestamp: factoryInitData.timestamp,
				createdAtTxHash: factoryInitData.txHash,
				implementationAddress: zeroAddress,
			});

			factories.push(factory);

			existingFactories.set(factoryAddress, factory);
		}

		// create event entity

		const initialized = new CRFactoryInitialized({
			id: factoryInitData.id,
			initializedAtBlockNumber: BigInt(factoryInitData.blockNumber),
			initializedAtTimestamp: factoryInitData.timestamp,
			initializedAtTxHash: factoryInitData.txHash,
			chainId: BigInt(CHAIN_ID),
			factoryAddress: CONTRACT_ADDRESS,
			from: factoryInitData.from.toLowerCase(),
			version: factoryInitData.version.toString(),
		});

		initializeds.push(initialized);
	}

	await ctx.store.save(initializeds);
	await ctx.store.save([...factories.values()]);
}

export async function saveCRFactoryOwnershipTransferred(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CRFactoryOwnershipTransferredEvent[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	const factoryAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		factoryAddresses.add(data.contractAddress);
	}

	const transfereds: CRFactoryOwnershipTransferred[] = [];
	const factories: CRFactory[] = [];

	const existingFactories = await ctx.store
		.findBy(CRFactory, {
			contractAddress: In([...factoryAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const ownershipTransferredData of logDatas) {
		const factoryAddress = ownershipTransferredData.contractAddress;
		const previousOwner = ownershipTransferredData.previousOwner;
		const newOwner = ownershipTransferredData.newOwner;

		let factory = existingFactories.get(factoryAddress);

		// likely null here
		if (factory == null) {
			const contract = new CRFactoryContract.Contract(
				ctx,
				{ height: ownershipTransferredData.blockNumber },
				factoryAddress,
			);

			const fatoryOwner = await contract.owner();
			const cr1155Implementation = await contract.cr1155Implementation();
			const usdcFixedPriceController =
				await contract.usdcFixedPriceController();

			factory = new CRFactory({
				id: generateCRContractEntityId(factoryAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: factoryAddress,
				ownerAddress: fatoryOwner.toLowerCase(),
				catalogReleaseImplementationAddress: cr1155Implementation,
				usdcFixedPriceControllerAddress: usdcFixedPriceController,
				createdAtBlockNumber: BigInt(ownershipTransferredData.blockNumber),
				createdAtTimestamp: ownershipTransferredData.timestamp,
				createdAtTxHash: ownershipTransferredData.txHash,
			});

			factories.push(factory);

			existingFactories.set(factoryAddress, factory);
		} else {
			// update factory owner
			factory.ownerAddress = newOwner.toLowerCase();
			factories.push(factory);
		}

		// create event entity

		const ownershipTransferred = new CRFactoryOwnershipTransferred({
			id: ownershipTransferredData.id,
			ownershipTransferredAtBlockNumber: BigInt(
				ownershipTransferredData.blockNumber,
			),
			ownershipTransferredAtTimestamp: ownershipTransferredData.timestamp,
			ownershipTransferredAtTxHash: ownershipTransferredData.txHash,
			chainId: BigInt(CHAIN_ID),
			factoryAddress: CONTRACT_ADDRESS,
			from: ownershipTransferredData.from.toLowerCase(),
			previousOwner: previousOwner.toLowerCase(),
			newOwner: newOwner.toLowerCase(),
		});

		transfereds.push(ownershipTransferred);
	}

	await ctx.store.save(transfereds);
	await ctx.store.save([...factories.values()]);
}

export async function saveCRFactoryUpgraded(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CRFactoryUpgradedEvent[],
	CHAIN_ID: number,
	CONTRACT_ADDRESS: string,
) {
	const factoryAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		factoryAddresses.add(data.contractAddress);
	}

	const upgradeds: CRFactoryUpgraded[] = [];
	const factories: CRFactory[] = [];

	const existingFactories = await ctx.store
		.findBy(CRFactory, {
			contractAddress: In([...factoryAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const upgradedData of logDatas) {
		const factoryAddress = upgradedData.contractAddress;
		const newImplementation = upgradedData.newImplementation;

		let factory = existingFactories.get(factoryAddress);

		// likely null here
		if (factory == null) {
			const contract = new CRFactoryContract.Contract(
				ctx,
				{ height: upgradedData.blockNumber },
				factoryAddress,
			);

			const fatoryOwner = await contract.owner();
			const cr1155Implementation = await contract.cr1155Implementation();
			const usdcFixedPriceController =
				await contract.usdcFixedPriceController();

			factory = new CRFactory({
				id: generateCRContractEntityId(factoryAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: factoryAddress,
				ownerAddress: fatoryOwner.toLowerCase(),
				catalogReleaseImplementationAddress: cr1155Implementation,
				usdcFixedPriceControllerAddress: usdcFixedPriceController,
				createdAtBlockNumber: BigInt(upgradedData.blockNumber),
				createdAtTimestamp: upgradedData.timestamp,
				createdAtTxHash: upgradedData.txHash,
				implementationAddress: upgradedData.newImplementation,
			});

			factories.push(factory);

			existingFactories.set(factoryAddress, factory);
		}

		let previousFactoryImplementation: string | null;

		if (factory.implementationAddress !== newImplementation) {
			const contract = new CRFactoryContract.Contract(
				ctx,
				{ height: upgradedData.blockNumber },
				factoryAddress,
			);
			const cr1155Implementation = await contract.cr1155Implementation();

			previousFactoryImplementation = factory.implementationAddress;
			// update factory implementation
			factory.catalogReleaseImplementationAddress = cr1155Implementation;
			factory.implementationAddress = newImplementation;
			factories.push(factory);
		} else {
			previousFactoryImplementation = null;
		}

		// create event entity

		const upgraded = new CRFactoryUpgraded({
			id: upgradedData.id,
			upgradedAtBlockNumber: BigInt(upgradedData.blockNumber),
			upgradedAtTimestamp: upgradedData.timestamp,
			upgradedAtTxHash: upgradedData.txHash,
			chainId: BigInt(CHAIN_ID),
			factoryAddress: CONTRACT_ADDRESS,
			from: upgradedData.from.toLowerCase(),
			newImplementationAddress: newImplementation,
			// @todo : fix this
			previousImplementationAddress: previousFactoryImplementation
				? previousFactoryImplementation
				: "0x0000000000000000000000000000000000000000",
		});

		upgradeds.push(upgraded);
	}

	await ctx.store.save(upgradeds);
	await ctx.store.save([...factories.values()]);
}

export async function saveCR1155AlbumPurchased(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155AlbumPurchasedEvent[],
	CHAIN_ID: number,
) {
	const albumIds: Set<bigint> = new Set();
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		albumIds.add(data.albumId);
		contractAddresses.add(data.contractAddress);
	}

	const albums: CRAlbum[] = [];
	const albumPurchaseds: CRAlbumPurchased[] = [];
	const crContracts: CRContract[] = [];

	const existingAlbums = await ctx.store
		.findBy(CRAlbum, {
			albumId: In([...albumIds]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.albumId, i])));

	const existingCRContract = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const albumPurchasedData of logDatas) {
		const albumId = albumPurchasedData.albumId;
		const buyer = albumPurchasedData.buyer;
		const recipient = albumPurchasedData.recipient;

		let album = existingAlbums.get(albumId.toString());
		let contract = existingCRContract.get(albumPurchasedData.contractAddress);

		const crContract = new CR1155.Contract(
			ctx,
			{ height: albumPurchasedData.blockNumber },
			albumPurchasedData.contractAddress,
		);

		const contractAddress = albumPurchasedData.contractAddress;
		const albumData = await crContract.albumMintConfiguration(albumId);
		const priceControllerContract = await crContract.MINT_CONTROLLER_CONTRACT();

		if (contract == null) {
			contract = new CRContract({
				id: generateCRContractEntityId(
					albumPurchasedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: albumPurchasedData.contractAddress,
				contractURI: "",
				contractName: "",
				creator: "",
				isReferralRewardEnabled: false,
				totalTokens: 0n,
				implementationAddress: "",
				createdAtBlockNumber: BigInt(albumPurchasedData.blockNumber),
				createdAtTimestamp: albumPurchasedData.timestamp,
				createdAtTxHash: albumPurchasedData.txHash,
				deployerAddress: "",
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			existingCRContract.set(albumPurchasedData.contractAddress, contract);
			crContracts.push(contract);
		}

		// likely null here
		if (album == null) {
			album = new CRAlbum({
				id: generateCRAlbumEntityId(albumId, contractAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				albumId: albumId.toString(),
				albumIndex: albumId,
				creator: contract.creator ? contract.creator.toLowerCase() : "",
				createdAtBlockNumber: BigInt(albumPurchasedData.blockNumber),
				createdAtTimestamp: albumPurchasedData.timestamp,
				createdAtTxHash: albumPurchasedData.txHash,
				releaseContract: contract,
				contractAddress: contractAddress,
				albumPrice: albumData.albumPrice,
				albumPayoutAddress: albumData.fundsRecipient,
				priceControllerContract: priceControllerContract,
				tokenIds: bigIntArrayToNumberArray(albumData.tokenIds),
				tokens: bigIntArrayToNumberArray(albumData.tokenIds),
			});

			albums.push(album);

			existingAlbums.set(albumId.toString(), album);
		}

		// create event entity
		const usdcFixedPriceController = new USDCFixedPriceController.Contract(
			ctx,
			{ height: albumPurchasedData.blockNumber },
			priceControllerContract,
		);

		const currentProtocolFeePercentage = BigInt(
			await usdcFixedPriceController.PROTOCOL_FEE_PERCENTAGE(),
		);
		const currentReferralRewardPercentage =
			await usdcFixedPriceController.REFERRAL_REWARD_BPS();

		const {
			valueReceivedByArtist,
			valueReceivedByProtocol,
			valueReceivedByReferrer0,
			valueReceivedByReferrer1,
		} = computePurchaseValueDistribution({
			currentProtocolFeePercentage: currentProtocolFeePercentage,
			currentReferralRewardPercentage: currentReferralRewardPercentage,
			ref0: albumPurchasedData.ref0,
			ref1: albumPurchasedData.ref1,
			isReferralRewardEnabled: contract.isReferralRewardEnabled,
			paymentValue: albumPurchasedData.value,
		});

		// update contract sales totals
		contract.totalValueReceivedByArtist = contract.totalValueReceivedByArtist
			? contract.totalValueReceivedByArtist + valueReceivedByArtist
			: valueReceivedByArtist;

		contract.totalValueReceivedByPlatform =
			contract.totalValueReceivedByPlatform
				? contract.totalValueReceivedByPlatform + valueReceivedByProtocol
				: valueReceivedByProtocol;

		contract.totalValueReceivedByReferrals =
			contract.totalValueReceivedByReferrals
				? contract.totalValueReceivedByReferrals +
					valueReceivedByReferrer0 +
					valueReceivedByReferrer1
				: valueReceivedByReferrer0 + valueReceivedByReferrer1;

		existingCRContract.set(albumPurchasedData.contractAddress, contract);

		// update album sales totals
		album.totalValueReceivedByArtist = album.totalValueReceivedByArtist
			? album.totalValueReceivedByArtist + valueReceivedByArtist
			: valueReceivedByArtist;
		album.totalValueReceivedByPlatform = album.totalValueReceivedByPlatform
			? album.totalValueReceivedByPlatform + valueReceivedByProtocol
			: valueReceivedByProtocol;
		album.totalValueReceivedByReferrals = album.totalValueReceivedByReferrals
			? album.totalValueReceivedByReferrals +
				valueReceivedByReferrer0 +
				valueReceivedByReferrer1
			: valueReceivedByReferrer0 + valueReceivedByReferrer1;
		album.totalPurchased = album.totalPurchased
			? album.totalPurchased + 1n
			: 1n;
		album.totalAmountInSales = album.totalAmountInSales
			? album.totalAmountInSales + albumPurchasedData.value
			: albumPurchasedData.value;
		existingAlbums.set(albumId.toString(), album);

		const albumPurchased = new CRAlbumPurchased({
			id: albumPurchasedData.id,
			purchasedAtBlockNumber: BigInt(albumPurchasedData.blockNumber),
			purchasedAtTimestamp: albumPurchasedData.timestamp,
			purchasedAtTxHash: albumPurchasedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: contract.contractAddress,
			buyer: buyer.toLowerCase(),
			recipient: recipient.toLowerCase(),
			albumId: albumId.toString(),
			amount: 1n,
			referral0: albumPurchasedData.ref0.toLowerCase(),
			referral1: albumPurchasedData.ref1.toLowerCase(),
			crAlbum: album,
			value: albumPurchasedData.value
				? albumPurchasedData.value
				: album.albumPrice,
			valueReceivedByArtist: valueReceivedByArtist,
			valueReceivedByPlatform: valueReceivedByProtocol,
			valueReceivedByReferral0: valueReceivedByReferrer0,
			valueReceivedByReferral1: valueReceivedByReferrer1,
			albumIndex: album.albumIndex,
		});

		albumPurchaseds.push(albumPurchased);
	}

	await ctx.store.save([...albums.values()]);
	await ctx.store.save(albumPurchaseds);
	await ctx.store.save([...existingCRContract.values()]);
	await ctx.store.save([...existingAlbums.values()]);
}

export async function saveCR1155ApprovalForAll(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155ApprovalForAllEvent[],
	CHAIN_ID: number,
) {
	const approvalForAlls: CRApprovalForAll[] = [];

	for (const approvalForAllData of logDatas) {
		const operator = approvalForAllData.operator;
		const approved = approvalForAllData.approved;

		const approvalForAll = new CRApprovalForAll({
			id: approvalForAllData.id,
			approvedAtBlockNumber: BigInt(approvalForAllData.blockNumber),
			approvedAtTimestamp: approvalForAllData.timestamp,
			approvedAtTxHash: approvalForAllData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: approvalForAllData.contractAddress,
			from: approvalForAllData.from.toLowerCase(),
			operator: operator.toLowerCase(),
			approved: approved,
		});

		approvalForAlls.push(approvalForAll);
	}

	await ctx.store.save(approvalForAlls);
}

export async function saveCR1155ContractPermissionsUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155ContractPermissionsUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractPermissionsUpdateds: CRContractPermissionsUpdated[] = [];

	for (const contractPermissionsUpdatedData of logDatas) {
		const permissionScope = contractPermissionsUpdatedData.permissionScope;
		const operator = contractPermissionsUpdatedData.operator;

		const authScopeFormatted = translateAuthScope(permissionScope);

		const contractPermissionsUpdated = new CRContractPermissionsUpdated({
			id: contractPermissionsUpdatedData.id,
			updatedAtBlockNumber: BigInt(contractPermissionsUpdatedData.blockNumber),
			updatedAtTimestamp: contractPermissionsUpdatedData.timestamp,
			updatedAtTxHash: contractPermissionsUpdatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: contractPermissionsUpdatedData.contractAddress,
			from: contractPermissionsUpdatedData.from.toLowerCase(),
			permissionScope: permissionScope,
			operator: operator.toLowerCase(),
			authScope: authScopeFormatted,
			permissionScopeValue: authScopeFormatted,
		});

		contractPermissionsUpdateds.push(contractPermissionsUpdated);
	}

	await ctx.store.save(contractPermissionsUpdateds);
}

export async function saveCR1155CreatorAttribution(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155CreatorAttributionEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
	}

	const creatorAttributions: CRCreatorAttribution[] = [];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const creatorAttributionData of logDatas) {
		const creator = creatorAttributionData.creator;
		const structHash = creatorAttributionData.structHash;
		const domainName = creatorAttributionData.domainName;
		const version = creatorAttributionData.version;
		const signature = creatorAttributionData.signature;
		const contractAddress = creatorAttributionData.contractAddress;

		let crContract = existingCRContracts.get(contractAddress);

		// maybe null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: creatorAttributionData.blockNumber },
				contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(contractAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: creator.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(creatorAttributionData.blockNumber),
				createdAtTimestamp: creatorAttributionData.timestamp,
				createdAtTxHash: creatorAttributionData.txHash,
				deployerAddress: creatorAttributionData.from.toLowerCase(),
				attributedCreatorAddress: creator.toLowerCase(),
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(contractAddress, crContract);
		}

		// set the attributed creator address
		crContract.attributedCreatorAddress = creator.toLowerCase();

		existingCRContracts.set(contractAddress, crContract);

		const creatorAttribution = new CRCreatorAttribution({
			id: creatorAttributionData.id,
			attributedAtBlockNumber: BigInt(creatorAttributionData.blockNumber),
			attributedAtTimestamp: creatorAttributionData.timestamp,
			attributedAtTxHash: creatorAttributionData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: creatorAttributionData.contractAddress,
			attributedCreatorAddress: creator.toLowerCase(),
			structHash: structHash,
			domainName: domainName,
			version: version,
			signature: signature,
		});

		creatorAttributions.push(creatorAttribution);
	}

	await ctx.store.save(creatorAttributions);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...existingCRContracts.values()]);
}

export async function saveCR1155Initialized(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155InitializedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
	}

	const initializeds: CRInitialized[] = [];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const initializedData of logDatas) {
		const contractAddress = initializedData.contractAddress;
		// let artist = initializedData.artist;

		let crContract = existingCRContracts.get(contractAddress);

		// likely null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: initializedData.blockNumber },
				contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// biome-ignore lint/suspicious/noExplicitAny: allowed for now
			let metadataJSON: any;
			if (contractURI) {
				const metadata = await fetchMetadata(ctx, contractURI);
				metadataJSON = metadata;
			}

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(contractAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				contractMetadata: metadataJSON ? metadataJSON : {},
				creator: initializedData.artist
					? initializedData.artist.toLowerCase()
					: "",
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(initializedData.blockNumber),
				createdAtTimestamp: initializedData.timestamp,
				createdAtTxHash: initializedData.txHash,
				deployerAddress: initializedData.from.toLowerCase(),
				attributedCreatorAddress: initializedData.artist
					? initializedData.artist.toLowerCase()
					: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(contractAddress, crContract);
		}

		const initialized = new CRInitialized({
			id: initializedData.id,
			initializedAtBlockNumber: BigInt(initializedData.blockNumber),
			initializedAtTimestamp: initializedData.timestamp,
			initializedAtTxHash: initializedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: initializedData.contractAddress,
			from: initializedData.from.toLowerCase(),
			version: initializedData.version,
		});

		initializeds.push(initialized);
	}

	await ctx.store.save(initializeds);
	await ctx.store.save([...crContracts.values()]);
}

export async function saveCR1155OwnershipTransferStarted(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155OwnershipTransferStartedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
	}

	const ownershipTransferStarteds: CROwnershipTransferStarted[] = [];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const ownershipTransferStartedData of logDatas) {
		const contractAddress = ownershipTransferStartedData.contractAddress;
		const from = ownershipTransferStartedData.from;
		const to = ownershipTransferStartedData.to;

		let crContract = existingCRContracts.get(contractAddress);

		// likely null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: ownershipTransferStartedData.blockNumber },
				contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(contractAddress, CHAIN_ID),
				chainId: BigInt(CHAIN_ID),
				contractAddress: contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(ownershipTransferStartedData.blockNumber),
				createdAtTimestamp: ownershipTransferStartedData.timestamp,
				createdAtTxHash: ownershipTransferStartedData.txHash,
				deployerAddress: from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(contractAddress, crContract);
		}

		const ownershipTransferStarted = new CROwnershipTransferStarted({
			id: ownershipTransferStartedData.id,
			transferStartedAtBlockNumber: BigInt(
				ownershipTransferStartedData.blockNumber,
			),
			transferStartedAtTimestamp: ownershipTransferStartedData.timestamp,
			transferStartedAtTxHash: ownershipTransferStartedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: ownershipTransferStartedData.contractAddress,
			previousOwner: ownershipTransferStartedData.fromAddress.toLowerCase(),
			newOwner: ownershipTransferStartedData.toAddress.toLowerCase(),
		});

		ownershipTransferStarteds.push(ownershipTransferStarted);
	}

	await ctx.store.save(ownershipTransferStarteds);
	await ctx.store.save([...crContracts.values()]);
}

export async function saveCR1155OwnershipTransferred(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155OwnershipTransferredEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
	}

	const ownershipTransferreds: CROwnershipTransferred[] = [];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const ownershipTransferredData of logDatas) {
		const previousOwner = ownershipTransferredData.previousOwner;
		const newOwner = ownershipTransferredData.newOwner;

		let crContract = existingCRContracts.get(
			ownershipTransferredData.contractAddress,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: ownershipTransferredData.blockNumber },
				ownershipTransferredData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					ownershipTransferredData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: ownershipTransferredData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: ownershipTransferredData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(ownershipTransferredData.blockNumber),
				createdAtTimestamp: ownershipTransferredData.timestamp,
				createdAtTxHash: ownershipTransferredData.txHash,
				deployerAddress: ownershipTransferredData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				ownershipTransferredData.contractAddress,
				crContract,
			);
		}

		const ownershipTransferred = new CROwnershipTransferred({
			id: ownershipTransferredData.id,
			ownershipTransferredAtBlockNumber: BigInt(
				ownershipTransferredData.blockNumber,
			),
			ownershipTransferredAtTimestamp: ownershipTransferredData.timestamp,
			ownershipTransferredAtTxHash: ownershipTransferredData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: ownershipTransferredData.contractAddress,
			from: ownershipTransferredData.from.toLowerCase(),
			previousOwner: previousOwner.toLowerCase(),
			newOwner: newOwner.toLowerCase(),
		});

		ownershipTransferreds.push(ownershipTransferred);
	}

	await ctx.store.save(ownershipTransferreds);
	await ctx.store.save([...crContracts.values()]);
}

export async function saveCR1155TokenCreated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TokenCreatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenCreateds: CRTokenCreated[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];
	const crMetadatas: CatalogReleaseMetadata[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenCreatedData of logDatas) {
		let crContract = existingCRContracts.get(tokenCreatedData.contractAddress);
		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenCreatedData.contractAddress}-${tokenCreatedData.tokenId}`,
		);

		if (crContract == null) {
			ctx.log.info(
				"handling case where crContract entity is null in saveCR1155TokenCreated",
			);
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenCreatedData.blockNumber },
				tokenCreatedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenCreatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenCreatedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenCreatedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenCreatedData.blockNumber),
				createdAtTimestamp: tokenCreatedData.timestamp,
				createdAtTxHash: tokenCreatedData.txHash,
				deployerAddress: tokenCreatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(tokenCreatedData.contractAddress, crContract);
		}

		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenCreatedData.blockNumber },
				tokenCreatedData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(tokenCreatedData.tokenId);
			const tokenPrice = await contract.tokenPrice(tokenCreatedData.tokenId);

			let metadataJSON: unknown;
			if (tokenURI) {
				const metadata = await fetchMetadata(ctx, tokenURI);
				metadataJSON = metadata;

				// @note : catalog metadata entity not created here, may be required in the future
			}

			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenCreatedData.tokenId.toString(),
					tokenCreatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenCreatedData.contractAddress,
				tokenId: tokenCreatedData.tokenId.toString(),
				tokenIndex: tokenCreatedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenCreatedData.txHash,
				createdAtBlockNumber: BigInt(tokenCreatedData.blockNumber),
				createdAtTimestamp: tokenCreatedData.timestamp,
				totalMinted: 0n,
				price: tokenPrice,
				metadata: metadataJSON ? metadataJSON : {},
				creator: tokenCreatedData.artist.toLowerCase(),
				artistPayoutAddress: tokenCreatedData.artistPayoutAddress.toLowerCase(),
				totalAmountInSales: 0n,
				totalPurchased: 0n,
				contentHash: tokenCreatedData.contentHash,
				priceControllerContract: priceControllerContract,
				releaseContract: crContract,
			});

			if (crToken.metadata && metadataJSON) {
				// create new metadata entity
				if (isCatalogMetadataSchema(metadataJSON, ctx)) {
					const metadataId = generateCatalogReleaseMetadataEntityId(
						tokenCreatedData.tokenId.toString(),
						tokenCreatedData.contractAddress,
						CHAIN_ID,
					);

					const catalogMetadata = await createCatalogMetadataEntity(
						metadataJSON,
						metadataId,
					);

					crMetadatas.push(catalogMetadata);

					crToken.catalogMetadata = catalogMetadata;
				}
			}

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenCreatedData.contractAddress}-${tokenCreatedData.tokenId}`,
				crToken,
			);

			ctx.log.info(
				`created crToken entity with id ${crToken.id} during tokenCreated`,
			);
		}

		if (crToken && crToken.metadata == null) {
			ctx.log.info(
				"handling case where crToken entity exists in tokenCreated but metadata is null",
			);
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenCreatedData.blockNumber },
				tokenCreatedData.contractAddress,
			);

			const tokenURI = await contract.uri(tokenCreatedData.tokenId);
			const metadata = await fetchMetadata(ctx, tokenURI);

			crToken.metadata = metadata;

			if (crToken.metadata && crToken.catalogMetadata == null) {
				ctx.log.info("handling case where catalogMetadata is null");
				// create new metadata entity

				if (isCatalogMetadataSchema(metadata, ctx)) {
					const metadataId = generateCatalogReleaseMetadataEntityId(
						tokenCreatedData.tokenId.toString(),
						tokenCreatedData.contractAddress,
						CHAIN_ID,
					);

					const catalogMetadata = await createCatalogMetadataEntity(
						metadata,
						metadataId,
					);

					crMetadatas.push(catalogMetadata);
					crToken.catalogMetadata = catalogMetadata;
				}
			}

			crTokens.push(crToken);
		}

		// increment total tokens

		if (crContract) {
			ctx.log.info(
				`incrementing total tokens for contract ${crContract.contractAddress}`,
			);
			crContract.totalTokens = crContract.totalTokens + 1n;
			ctx.log.info(
				`total tokens for contract ${crContract.contractAddress} is now ${crContract.totalTokens}`,
			);
			existingCRContracts.set(tokenCreatedData.contractAddress, crContract);
		}

		const tokenCreated = new CRTokenCreated({
			id: tokenCreatedData.id,
			createdAtBlockNumber: BigInt(tokenCreatedData.blockNumber),
			createdAtTimestamp: tokenCreatedData.timestamp,
			createdAtTxHash: tokenCreatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenCreatedData.contractAddress,
			from: tokenCreatedData.from.toLowerCase(),
			tokenId: tokenCreatedData.tokenId.toString(),
			tokenIndex: tokenCreatedData.tokenId,
			tokenPrice: crToken.price,
			creator: tokenCreatedData.artist.toLowerCase(),
			artistPayoutAddress: tokenCreatedData.artistPayoutAddress.toLowerCase(),
			tokenURI: tokenCreatedData.uri,
			contentHash: tokenCreatedData.contentHash,
			metadata: crToken.metadata,
		});

		tokenCreateds.push(tokenCreated);
	}

	await ctx.store.save(crMetadatas);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
	await ctx.store.save(tokenCreateds);
	await ctx.store.save([...existingCRContracts.values()]);
}

export async function saveCR1155TokenMinted(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TokenMintedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenMinteds: CRTokenMinted[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenMintedData of logDatas) {
		let crContract = existingCRContracts.get(tokenMintedData.contractAddress);
		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenMintedData.contractAddress}-${tokenMintedData.tokenId}`,
		);

		// unlikely null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenMintedData.blockNumber },
				tokenMintedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenMintedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenMintedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenMintedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenMintedData.blockNumber),
				createdAtTimestamp: tokenMintedData.timestamp,
				createdAtTxHash: tokenMintedData.txHash,
				deployerAddress: tokenMintedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(tokenMintedData.contractAddress, crContract);
		}

		// unlikely null here
		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenMintedData.blockNumber },
				tokenMintedData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(tokenMintedData.tokenId);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenMintedData.tokenId.toString(),
					tokenMintedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenMintedData.contractAddress,
				tokenId: tokenMintedData.tokenId.toString(),
				tokenIndex: tokenMintedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenMintedData.txHash,
				createdAtBlockNumber: BigInt(tokenMintedData.blockNumber),
				createdAtTimestamp: tokenMintedData.timestamp,
				totalMinted: tokenMintedData.amount,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenMintedData.contractAddress}-${tokenMintedData.tokenId}`,
				crToken,
			);
		}

		// update total minted count on token entity
		crToken.totalMinted = crToken.totalMinted
			? crToken.totalMinted + tokenMintedData.amount
			: tokenMintedData.amount;

		existingCRTokens.set(
			`${CHAIN_ID}-${tokenMintedData.contractAddress}-${tokenMintedData.tokenId}`,
			crToken,
		);

		const tokenMinted = new CRTokenMinted({
			id: tokenMintedData.id,
			mintedAtBlockNumber: BigInt(tokenMintedData.blockNumber),
			mintedAtTimestamp: tokenMintedData.timestamp,
			mintedAtTxHash: tokenMintedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenMintedData.contractAddress,
			mintedBy: tokenMintedData.from.toLowerCase(),
			recipient: tokenMintedData.recipient.toLowerCase(),
			tokenId: tokenMintedData.tokenId.toString(),
			tokenIndex: tokenMintedData.tokenId,
			amount: tokenMintedData.amount,
		});

		tokenMinteds.push(tokenMinted);
	}

	await ctx.store.save(tokenMinteds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
	await ctx.store.save([...existingCRTokens.values()]);
}

export async function saveCR1155TokenPayoutAddressUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TokenPayoutAddressUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenPayoutAddressUpdateds: CRTokenPayoutAddressUpdated[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenPayoutAddressUpdatedData of logDatas) {
		const payoutAddress = tokenPayoutAddressUpdatedData.payoutAddress;

		let crContract = existingCRContracts.get(
			tokenPayoutAddressUpdatedData.contractAddress,
		);

		// unlikely null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPayoutAddressUpdatedData.blockNumber },
				tokenPayoutAddressUpdatedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenPayoutAddressUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPayoutAddressUpdatedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenPayoutAddressUpdatedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenPayoutAddressUpdatedData.blockNumber),
				createdAtTimestamp: tokenPayoutAddressUpdatedData.timestamp,
				createdAtTxHash: tokenPayoutAddressUpdatedData.txHash,
				deployerAddress: tokenPayoutAddressUpdatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				tokenPayoutAddressUpdatedData.contractAddress,
				crContract,
			);
		}

		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenPayoutAddressUpdatedData.contractAddress}-${tokenPayoutAddressUpdatedData.tokenId}`,
		);

		// unlikely null here
		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPayoutAddressUpdatedData.blockNumber },
				tokenPayoutAddressUpdatedData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(
				tokenPayoutAddressUpdatedData.tokenId,
			);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenPayoutAddressUpdatedData.tokenId.toString(),
					tokenPayoutAddressUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPayoutAddressUpdatedData.contractAddress,
				tokenId: tokenPayoutAddressUpdatedData.tokenId.toString(),
				tokenIndex: tokenPayoutAddressUpdatedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenPayoutAddressUpdatedData.txHash,
				createdAtBlockNumber: BigInt(tokenPayoutAddressUpdatedData.blockNumber),
				createdAtTimestamp: tokenPayoutAddressUpdatedData.timestamp,
				totalMinted: 0n,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenPayoutAddressUpdatedData.contractAddress}-${tokenPayoutAddressUpdatedData.tokenId}`,
				crToken,
			);
		}

		const tokenPayoutAddressUpdated = new CRTokenPayoutAddressUpdated({
			id: tokenPayoutAddressUpdatedData.id,
			payoutAddressUpdatedAtBlockNumber: BigInt(
				tokenPayoutAddressUpdatedData.blockNumber,
			),
			payoutAddressUpdatedAtTimestamp: tokenPayoutAddressUpdatedData.timestamp,
			payoutAddressUpdatedAtTxHash: tokenPayoutAddressUpdatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenPayoutAddressUpdatedData.contractAddress,
			from: tokenPayoutAddressUpdatedData.from.toLowerCase(),
			tokenIndex: tokenPayoutAddressUpdatedData.tokenId,
			payoutAddress: payoutAddress.toLowerCase(),
			tokenId: tokenPayoutAddressUpdatedData.tokenId.toString(),
		});

		tokenPayoutAddressUpdateds.push(tokenPayoutAddressUpdated);
	}

	await ctx.store.save(tokenPayoutAddressUpdateds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
}

export async function saveCR1155TokenPermissionsUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TokenPermissionsUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenPermissionsUpdateds: CRTokenPermissionsUpdated[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenPermissionsUpdatedData of logDatas) {
		const permissionScope = tokenPermissionsUpdatedData.permissionScope;
		const operator = tokenPermissionsUpdatedData.operator;

		let crContract = existingCRContracts.get(
			tokenPermissionsUpdatedData.contractAddress,
		);

		// unlikely null here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPermissionsUpdatedData.blockNumber },
				tokenPermissionsUpdatedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenPermissionsUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPermissionsUpdatedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenPermissionsUpdatedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenPermissionsUpdatedData.blockNumber),
				createdAtTimestamp: tokenPermissionsUpdatedData.timestamp,
				createdAtTxHash: tokenPermissionsUpdatedData.txHash,
				deployerAddress: tokenPermissionsUpdatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				tokenPermissionsUpdatedData.contractAddress,
				crContract,
			);
		}

		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenPermissionsUpdatedData.contractAddress}-${tokenPermissionsUpdatedData.tokenId}`,
		);

		// likely null here
		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPermissionsUpdatedData.blockNumber },
				tokenPermissionsUpdatedData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(tokenPermissionsUpdatedData.tokenId);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenPermissionsUpdatedData.tokenId.toString(),
					tokenPermissionsUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPermissionsUpdatedData.contractAddress,
				tokenId: tokenPermissionsUpdatedData.tokenId.toString(),
				tokenIndex: tokenPermissionsUpdatedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenPermissionsUpdatedData.txHash,
				createdAtBlockNumber: BigInt(tokenPermissionsUpdatedData.blockNumber),
				createdAtTimestamp: tokenPermissionsUpdatedData.timestamp,
				totalMinted: 0n,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenPermissionsUpdatedData.contractAddress}-${tokenPermissionsUpdatedData.tokenId}`,
				crToken,
			);
		}

		const authScopeFormatted = translateAuthScope(permissionScope);

		const tokenPermissionsUpdated = new CRTokenPermissionsUpdated({
			id: tokenPermissionsUpdatedData.id,
			updatedAtBlockNumber: BigInt(tokenPermissionsUpdatedData.blockNumber),
			updatedAtTimestamp: tokenPermissionsUpdatedData.timestamp,
			updatedAtTxHash: tokenPermissionsUpdatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenPermissionsUpdatedData.contractAddress,
			from: tokenPermissionsUpdatedData.from.toLowerCase(),
			permissionScope: permissionScope,
			operator: operator.toLowerCase(),
			authScope: translateAuthScope(
				tokenPermissionsUpdatedData.permissionScope,
			),
			tokenId: tokenPermissionsUpdatedData.tokenId.toString(),
			tokenIndex: tokenPermissionsUpdatedData.tokenId,
			permissionScopeValue: authScopeFormatted,
		});

		tokenPermissionsUpdateds.push(tokenPermissionsUpdated);
	}

	await ctx.store.save(tokenPermissionsUpdateds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
}

export async function saveCR1155TokenPurchased(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TokenPurchasedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenPurchaseds: CRTokenPurchased[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenPurchasedData of logDatas) {
		let crContract = existingCRContracts.get(
			tokenPurchasedData.contractAddress,
		);
		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenPurchasedData.contractAddress}-${tokenPurchasedData.tokenId}`,
		);

		// unlikely to occur here
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPurchasedData.blockNumber },
				tokenPurchasedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenPurchasedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPurchasedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenPurchasedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenPurchasedData.blockNumber),
				createdAtTimestamp: tokenPurchasedData.timestamp,
				createdAtTxHash: tokenPurchasedData.txHash,
				deployerAddress: tokenPurchasedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(tokenPurchasedData.contractAddress, crContract);
		}

		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenPurchasedData.blockNumber },
				tokenPurchasedData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(tokenPurchasedData.tokenId);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenPurchasedData.tokenId.toString(),
					tokenPurchasedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenPurchasedData.contractAddress,
				tokenId: tokenPurchasedData.tokenId.toString(),
				tokenIndex: tokenPurchasedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenPurchasedData.txHash,
				createdAtBlockNumber: BigInt(tokenPurchasedData.blockNumber),
				createdAtTimestamp: tokenPurchasedData.timestamp,
				totalMinted: 0n,
				totalPurchased: tokenPurchasedData.amount,
				totalAmountInSales: tokenPurchasedData.value,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenPurchasedData.contractAddress}-${tokenPurchasedData.tokenId}`,
				crToken,
			);

			ctx.log.info(
				`cr token created with id ${crToken.id} during token purchased handler`,
			);
		} else {
			crToken.totalPurchased =
				crToken.totalPurchased + tokenPurchasedData.amount;
			crToken.totalAmountInSales =
				crToken.totalAmountInSales + tokenPurchasedData.value;
			existingCRTokens.set(
				`${CHAIN_ID}-${tokenPurchasedData.contractAddress}-${tokenPurchasedData.tokenId}`,
				crToken,
			);
		}

		// calculate value received by artist
		const usdcFixedPriceControllerContract =
			new USDCFixedPriceController.Contract(
				ctx,
				{ height: tokenPurchasedData.blockNumber },
				crToken.priceControllerContract,
			);

		const currentProtocolFeePercentage = BigInt(
			await usdcFixedPriceControllerContract.PROTOCOL_FEE_PERCENTAGE(),
		);
		const currentReferralRewardPercentage =
			await usdcFixedPriceControllerContract.REFERRAL_REWARD_BPS();

		ctx.log.info(
			`current protocol fee percentage: ${currentProtocolFeePercentage} current referral reward percentage: ${currentReferralRewardPercentage}`,
		);

		const {
			valueReceivedByArtist,
			valueReceivedByProtocol,
			valueReceivedByReferrer0,
			valueReceivedByReferrer1,
		} = computePurchaseValueDistribution({
			currentProtocolFeePercentage: currentProtocolFeePercentage,
			currentReferralRewardPercentage: currentReferralRewardPercentage,
			ref0: tokenPurchasedData.ref0,
			ref1: tokenPurchasedData.ref1,
			isReferralRewardEnabled: crContract.isReferralRewardEnabled,
			paymentValue: tokenPurchasedData.value,
		});

		ctx.log.info(
			`value received by artist: ${valueReceivedByArtist} value received by platform: ${valueReceivedByProtocol} for token purchased id ${tokenPurchasedData.id}`,
		);

		// update total amounts on CRContract entity
		crContract.totalValueReceivedByArtist =
			crContract.totalValueReceivedByArtist
				? crContract.totalValueReceivedByArtist + valueReceivedByArtist
				: valueReceivedByArtist;

		crContract.totalValueReceivedByPlatform =
			crContract.totalValueReceivedByPlatform
				? crContract.totalValueReceivedByPlatform + valueReceivedByProtocol
				: valueReceivedByProtocol;

		crContract.totalValueReceivedByReferrals =
			crContract.totalValueReceivedByReferrals
				? crContract.totalValueReceivedByReferrals +
					valueReceivedByReferrer0 +
					valueReceivedByReferrer1
				: valueReceivedByReferrer0 + valueReceivedByReferrer1;

		// handle push here to allow for new entities and updating existing ones
		existingCRContracts.set(tokenPurchasedData.contractAddress, crContract);

		// update total amounts on CRToken entity
		crToken.totalValueReceivedByArtist = crToken.totalValueReceivedByArtist
			? crToken.totalValueReceivedByArtist + valueReceivedByArtist
			: valueReceivedByArtist;
		crToken.totalValueReceivedByPlatform = crToken.totalValueReceivedByPlatform
			? crToken.totalValueReceivedByPlatform + valueReceivedByProtocol
			: valueReceivedByProtocol;
		crToken.totalValueReceivedByReferrals =
			crToken.totalValueReceivedByReferrals
				? crToken.totalValueReceivedByReferrals +
					valueReceivedByReferrer0 +
					valueReceivedByReferrer1
				: valueReceivedByReferrer0 + valueReceivedByReferrer1;

		existingCRTokens.set(
			`${CHAIN_ID}-${tokenPurchasedData.contractAddress}-${tokenPurchasedData.tokenId}`,
			crToken,
		);

		const tokenPurchased = new CRTokenPurchased({
			id: tokenPurchasedData.id,
			purchasedAtBlockNumber: BigInt(tokenPurchasedData.blockNumber),
			purchasedAtTimestamp: tokenPurchasedData.timestamp,
			purchasedAtTxHash: tokenPurchasedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenPurchasedData.contractAddress,
			from: tokenPurchasedData.from.toLowerCase(),
			tokenId: tokenPurchasedData.tokenId.toString(),
			tokenIndex: tokenPurchasedData.tokenId,
			amount: tokenPurchasedData.amount,
			value: tokenPurchasedData.value,
			recipient: tokenPurchasedData.buyer.toLowerCase(),
			referral0: tokenPurchasedData.ref0.toLowerCase(),
			referral1: tokenPurchasedData.ref1.toLowerCase(),
			valueReceivedByArtist: valueReceivedByArtist,
			valueReceivedByPlatform: valueReceivedByProtocol,
			valueReceivedByReferral0: valueReceivedByReferrer0,
			valueReceivedByReferral1: valueReceivedByReferrer1,
			crToken: crToken,
		});

		tokenPurchaseds.push(tokenPurchased);
	}

	await ctx.store.save(tokenPurchaseds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
	await ctx.store.save([...existingCRContracts.values()]);
	await ctx.store.save([...existingCRTokens.values()]);
}

export async function saveCR1155CRTokenTransferBatch(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TransferBatchEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		for (const tokenId of data.tokenIds) {
			tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${tokenId}`);
		}
	}

	const tokenTransferBatchs: CRTokenTransferBatch[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenTransferBatchData of logDatas) {
		let crContract = existingCRContracts.get(
			tokenTransferBatchData.contractAddress,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenTransferBatchData.blockNumber },
				tokenTransferBatchData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenTransferBatchData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenTransferBatchData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: tokenTransferBatchData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenTransferBatchData.blockNumber),
				createdAtTimestamp: tokenTransferBatchData.timestamp,
				createdAtTxHash: tokenTransferBatchData.txHash,
				deployerAddress: tokenTransferBatchData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				tokenTransferBatchData.contractAddress,
				crContract,
			);
		}

		for (const tokenId of tokenTransferBatchData.tokenIds) {
			const tokenKey = `${CHAIN_ID}-${tokenTransferBatchData.contractAddress}-${tokenId}`;

			if (!existingCRTokens.has(tokenKey)) {
				const contract = new CR1155.Contract(
					ctx,
					{ height: tokenTransferBatchData.blockNumber },
					tokenTransferBatchData.contractAddress,
				);
				// read contract data here
				const tokenURI = await contract.uri(tokenId);

				const newToken = new CRToken({
					id: generateCRTokenEntityId(
						tokenTransferBatchData.id.toString(),
						tokenTransferBatchData.contractAddress,
						CHAIN_ID,
					),
					chainId: BigInt(CHAIN_ID),
					contractAddress: tokenTransferBatchData.contractAddress,
					tokenId: tokenTransferBatchData.id.toString(),
					tokenIndex: tokenId,
					tokenURI: tokenURI,
					createdAtTxHash: tokenTransferBatchData.txHash,
					createdAtBlockNumber: BigInt(tokenTransferBatchData.blockNumber),
					createdAtTimestamp: tokenTransferBatchData.timestamp,
					totalMinted: 0n,
					creator: "",
					artistPayoutAddress: "",
				});

				crTokens.push(newToken);

				existingCRTokens.set(tokenKey, newToken);
			}
		}

		const tokenTransferBatch = new CRTokenTransferBatch({
			id: tokenTransferBatchData.id,
			transferBatchedAtBlockNumber: BigInt(tokenTransferBatchData.blockNumber),
			transferBatchedAtTimestamp: tokenTransferBatchData.timestamp,
			transferBatchedAtTxHash: tokenTransferBatchData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenTransferBatchData.contractAddress,
			from: tokenTransferBatchData.from.toLowerCase(),
			to: tokenTransferBatchData.toAddress.toLowerCase(),
			tokenIds: tokenTransferBatchData.tokenIds.map((id) => id.toString()),
			tokenIndices: bigIntArrayToNumberArray(tokenTransferBatchData.tokenIds),
			amounts: bigIntArrayToNumberArray(tokenTransferBatchData.amounts),
		});

		tokenTransferBatchs.push(tokenTransferBatch);
	}

	await ctx.store.save(tokenTransferBatchs);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
}

export async function saveCR1155CRTokenTransferSingle(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155TransferSingleEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
	}

	const tokenTransferSingles: CRTokenTransferSingle[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenTransferSingleData of logDatas) {
		let crContract = existingCRContracts.get(
			tokenTransferSingleData.contractAddress,
		);
		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenTransferSingleData.contractAddress}-${tokenTransferSingleData.tokenId}`,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenTransferSingleData.blockNumber },
				tokenTransferSingleData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenTransferSingleData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenTransferSingleData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: "",
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenTransferSingleData.blockNumber),
				createdAtTimestamp: tokenTransferSingleData.timestamp,
				createdAtTxHash: tokenTransferSingleData.txHash,
				deployerAddress: "",
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				tokenTransferSingleData.contractAddress,
				crContract,
			);
		}

		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenTransferSingleData.blockNumber },
				tokenTransferSingleData.contractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(tokenTransferSingleData.tokenId);

			// read payout address
			const mintConfig = await contract.tokenMintConfiguration(
				tokenTransferSingleData.tokenId,
			);
			const tokenInfo = await contract.tokenInfo(
				tokenTransferSingleData.tokenId,
			);

			const payoutAddress = mintConfig.fundsRecipient;
			const creator = tokenInfo.artist;

			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenTransferSingleData.tokenId.toString(),
					tokenTransferSingleData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenTransferSingleData.contractAddress,
				tokenId: tokenTransferSingleData.tokenId.toString(),
				tokenIndex: tokenTransferSingleData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenTransferSingleData.txHash,
				createdAtBlockNumber: BigInt(tokenTransferSingleData.blockNumber),
				createdAtTimestamp: tokenTransferSingleData.timestamp,
				totalMinted: 0n,
				creator: creator ? creator.toLowerCase() : "",
				artistPayoutAddress: payoutAddress.toLowerCase(),
				totalPurchased: 0n,
				totalAmountInSales: 0n,
				totalValueReceivedByArtist: 0n,
				totalValueReceivedByPlatform: 0n,
				totalValueReceivedByReferrals: 0n,
				contentHash: tokenInfo.contentHash,
				price: mintConfig.pricePerToken,
				priceControllerContract: priceControllerContract,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenTransferSingleData.contractAddress}-${tokenTransferSingleData.tokenId}`,
				crToken,
			);
		}

		const tokenTransferSingle = new CRTokenTransferSingle({
			id: tokenTransferSingleData.id,
			transferredAtBlockNumber: BigInt(tokenTransferSingleData.blockNumber),
			transferredAtTimestamp: tokenTransferSingleData.timestamp,
			transferredAtTxHash: tokenTransferSingleData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenTransferSingleData.contractAddress,
			from: tokenTransferSingleData.from.toLowerCase(),
			to: tokenTransferSingleData.toAddress.toLowerCase(),
			tokenId: tokenTransferSingleData.tokenId.toString(),
			tokenIndex: tokenTransferSingleData.tokenId,
			amount: tokenTransferSingleData.amount,
		});

		tokenTransferSingles.push(tokenTransferSingle);
	}

	await ctx.store.save(tokenTransferSingles);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crTokens.values()]);
}

export async function saveCR1155TokenURIUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155URIUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();
	const metadataIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
		tokenIdentifiers.add(`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`);
		metadataIdentifiers.add(
			`${CHAIN_ID}-${data.contractAddress}-${data.tokenId}`,
		);
	}

	// @todo : fix this add tokens
	const tokenURIUpdateds: CRTokenURIUpdated[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];
	const crMetadatas: CatalogReleaseMetadata[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	const existingMetadatas = await ctx.store
		.findBy(CatalogReleaseMetadata, {
			id: In([...metadataIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const tokenURIUpdatedData of logDatas) {
		let crContract = existingCRContracts.get(
			tokenURIUpdatedData.contractAddress,
		);

		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
		);

		// unlikely hit
		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenURIUpdatedData.blockNumber },
				tokenURIUpdatedData.contractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					tokenURIUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenURIUpdatedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: "",
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(tokenURIUpdatedData.blockNumber),
				createdAtTimestamp: tokenURIUpdatedData.timestamp,
				createdAtTxHash: tokenURIUpdatedData.txHash,
				deployerAddress: "",
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(tokenURIUpdatedData.contractAddress, crContract);
		}

		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenURIUpdatedData.blockNumber },
				tokenURIUpdatedData.contractAddress,
			);

			const tokenURI = await contract.uri(tokenURIUpdatedData.tokenId);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					tokenURIUpdatedData.tokenId.toString(),
					tokenURIUpdatedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: tokenURIUpdatedData.contractAddress,
				tokenId: tokenURIUpdatedData.tokenId.toString(),
				tokenIndex: tokenURIUpdatedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: tokenURIUpdatedData.txHash,
				createdAtBlockNumber: BigInt(tokenURIUpdatedData.blockNumber),
				createdAtTimestamp: tokenURIUpdatedData.timestamp,
				totalMinted: 0n,
			});
		}

		if (
			(crToken && crToken.metadata == null) ||
			(crToken && crToken.tokenURI !== tokenURIUpdatedData.uri)
		) {
			ctx.log.info(
				"handling case where crToken entity exists in tokenCreated but metadata is null",
			);
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenURIUpdatedData.blockNumber },
				tokenURIUpdatedData.contractAddress,
			);

			const tokenURI = await contract.uri(tokenURIUpdatedData.tokenId);
			const metadata = await fetchMetadata(ctx, tokenURI);

			crToken.metadata = metadata;
			crToken.tokenURI = tokenURI;

			// check for metadata entity
			const crMetadata = existingMetadatas.get(
				`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
			);

			// if null create new metadata entity
			if (crMetadata == null) {
				if (isCatalogMetadataSchema(metadata, ctx)) {
					const metadataId = generateCatalogReleaseMetadataEntityId(
						tokenURIUpdatedData.tokenId.toString(),
						tokenURIUpdatedData.contractAddress,
						CHAIN_ID,
					);

					const catalogMetadata = await createCatalogMetadataEntity(
						metadata,
						metadataId,
					);

					crMetadatas.push(catalogMetadata);
					crToken.catalogMetadata = catalogMetadata;
				}
			}

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
				crToken,
			);
		} else {
			const contract = new CR1155.Contract(
				ctx,
				{ height: tokenURIUpdatedData.blockNumber },
				tokenURIUpdatedData.contractAddress,
			);

			const tokenURI = await contract.uri(tokenURIUpdatedData.tokenId);

			const metadata = await fetchMetadata(ctx, tokenURI);

			// update crToken entity with new tokenURI
			crToken.tokenURI = tokenURI;
			crToken.metadata = metadata;

			// check for metadata entity
			const crMetadata = existingMetadatas.get(
				`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
			);

			// update the entity
			if (crMetadata) {
				if (isCatalogMetadataSchema(metadata, ctx)) {
					const newCrMetadata = await updateCatalogMetadataEntity(
						metadata,
						crMetadata,
					);

					existingMetadatas.set(
						`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
						newCrMetadata,
					);

					crToken.catalogMetadata = newCrMetadata;
				}
			}

			existingCRTokens.set(
				`${CHAIN_ID}-${tokenURIUpdatedData.contractAddress}-${tokenURIUpdatedData.tokenId}`,
				crToken,
			);
		}

		const tokenURIUpdated = new CRTokenURIUpdated({
			id: tokenURIUpdatedData.id,
			tokenURIUpdatedAtBlockNumber: BigInt(tokenURIUpdatedData.blockNumber),
			tokenURIUpdatedAtTimestamp: tokenURIUpdatedData.timestamp,
			tokenURIUpdatedAtTxHash: tokenURIUpdatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: tokenURIUpdatedData.contractAddress,
			tokenId: tokenURIUpdatedData.tokenId.toString(),
			tokenIndex: tokenURIUpdatedData.tokenId,
			tokenURI: tokenURIUpdatedData.uri,
			from: tokenURIUpdatedData.from.toLowerCase(),
		});

		tokenURIUpdateds.push(tokenURIUpdated);
	}

	await ctx.store.save(tokenURIUpdateds);
	await ctx.store.save(crMetadatas);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...existingMetadatas.values()]);
	await ctx.store.save([...crTokens.values()]);
	await ctx.store.save([...existingCRContracts.values()]);
	await ctx.store.save([...existingCRTokens.values()]);
}

export async function saveCR1155CRContractUpgraded(
	ctx: MainnetContext | SepoliaContext,
	logDatas: CR1155UpgradedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.contractAddress);
	}

	const contractUpgradeds: CRContractUpgraded[] = [];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const contractUpgradedData of logDatas) {
		let crContract = existingCRContracts.get(
			contractUpgradedData.contractAddress,
		);

		const contract = new CR1155.Contract(
			ctx,
			{ height: contractUpgradedData.blockNumber },
			contractUpgradedData.contractAddress,
		);

		if (crContract == null) {
			ctx.log.info(
				`Contract not found during CR1155 Upgrade event loop processing: ${contractUpgradedData.contractAddress}`,
			);
			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					contractUpgradedData.contractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: contractUpgradedData.contractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: contractUpgradedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(contractUpgradedData.blockNumber),
				createdAtTimestamp: contractUpgradedData.timestamp,
				createdAtTxHash: contractUpgradedData.txHash,
				deployerAddress: contractUpgradedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(contractUpgradedData.contractAddress, crContract);
		}

		let previousImplementationAddress: string | null;

		// handle initial non initial upgrade
		if (
			crContract.implementationAddress.toLowerCase() !==
			contractUpgradedData.newImplementation.toLowerCase()
		) {
			const contractPrevious = new CR1155.Contract(
				ctx,
				{ height: contractUpgradedData.blockNumber - 1 },
				contractUpgradedData.contractAddress,
			);
			const newpreviousImplementationAddress =
				await contractPrevious.implementation();
			previousImplementationAddress = newpreviousImplementationAddress;
		} else {
			previousImplementationAddress = null;
		}

		crContract.implementationAddress = contractUpgradedData.newImplementation;
		crContracts.push(crContract);

		ctx.log.info(
			`Contract upgraded: ${contractUpgradedData.contractAddress} from ${previousImplementationAddress} to ${contractUpgradedData.newImplementation}. crContractImplementation: ${crContract.implementationAddress}`,
		);

		const contractUpgraded = new CRContractUpgraded({
			id: contractUpgradedData.id,
			upgradedAtBlockNumber: BigInt(contractUpgradedData.blockNumber),
			upgradedAtTimestamp: contractUpgradedData.timestamp,
			upgradedAtTxHash: contractUpgradedData.txHash,
			chainId: BigInt(CHAIN_ID),
			contractAddress: contractUpgradedData.contractAddress,
			newImplementationAddress: contractUpgradedData.newImplementation,
			previousImplementationAddress: previousImplementationAddress
				? previousImplementationAddress
				: "0x0000000000000000000000000000000000000000",
			from: contractUpgradedData.from.toLowerCase(),
		});

		contractUpgradeds.push(contractUpgraded);
	}

	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save(contractUpgradeds);
}

// USDCFixedPriceController saver functions

export async function saveUSDCFixedPriceControllerAlbumMintConfigUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: USDCFixedPriceControllerAlbumMintConfigurationUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const albumIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.releaseContractAddress);
		albumIdentifiers.add(
			`${CHAIN_ID}-${data.releaseContractAddress}-${data.albumId}`,
		);
	}

	const albumMintConfigUpdateds: USDCFixedPriceControllerAlbumMintConfigUpdated[] =
		[];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];
	const crAlbums: CRAlbum[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRAlbums = await ctx.store
		.findBy(CRAlbum, {
			id: In([...albumIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const albumMintConfigUpdatedData of logDatas) {
		let crContract = existingCRContracts.get(
			albumMintConfigUpdatedData.releaseContractAddress,
		);

		let crAlbum = existingCRAlbums.get(
			`${CHAIN_ID}-${albumMintConfigUpdatedData.releaseContractAddress}-${albumMintConfigUpdatedData.albumId}`,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: albumMintConfigUpdatedData.blockNumber },
				albumMintConfigUpdatedData.releaseContractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					albumMintConfigUpdatedData.releaseContractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: albumMintConfigUpdatedData.releaseContractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: albumMintConfigUpdatedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(albumMintConfigUpdatedData.blockNumber),
				createdAtTimestamp: albumMintConfigUpdatedData.timestamp,
				createdAtTxHash: albumMintConfigUpdatedData.txHash,
				deployerAddress: albumMintConfigUpdatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);

			existingCRContracts.set(
				albumMintConfigUpdatedData.releaseContractAddress,
				crContract,
			);
		}

		if (crAlbum == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: albumMintConfigUpdatedData.blockNumber },
				albumMintConfigUpdatedData.releaseContractAddress,
			);

			// read contract data here
			const albumConfig = await contract.albumMintConfiguration(
				albumMintConfigUpdatedData.albumId,
			);

			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crAlbum = new CRAlbum({
				id: generateCRAlbumEntityId(
					albumMintConfigUpdatedData.albumId,
					albumMintConfigUpdatedData.releaseContractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: albumMintConfigUpdatedData.releaseContractAddress,
				albumId: albumMintConfigUpdatedData.albumId.toString(),
				albumIndex: albumMintConfigUpdatedData.albumId,
				releaseContract: crContract,
				albumPayoutAddress: albumMintConfigUpdatedData.albumFundsRecipient,
				albumPrice: albumMintConfigUpdatedData.albumPrice,
				priceControllerContract: priceControllerContract,
				tokenIds: bigIntArrayToNumberArray(albumConfig.tokenIds),
				tokens: bigIntArrayToNumberArray(albumConfig.tokenIds),
				totalAmountInSales: 0n,
				totalPurchased: 0n,
				createdAtTxHash: albumMintConfigUpdatedData.txHash,
				createdAtBlockNumber: BigInt(albumMintConfigUpdatedData.blockNumber),
				createdAtTimestamp: albumMintConfigUpdatedData.timestamp,
				creator: crContract.creator.toLowerCase(),
			});

			crAlbums.push(crAlbum);

			existingCRAlbums.set(
				`${CHAIN_ID}-${albumMintConfigUpdatedData.releaseContractAddress}-${albumMintConfigUpdatedData.albumId}`,
				crAlbum,
			);
		}

		crAlbum.albumPrice = albumMintConfigUpdatedData.albumPrice;
		crAlbum.albumPayoutAddress =
			albumMintConfigUpdatedData.albumFundsRecipient.toLowerCase();

		const albumMintConfigUpdated =
			new USDCFixedPriceControllerAlbumMintConfigUpdated({
				id: albumMintConfigUpdatedData.id,
				updatedAtBlockNumber: BigInt(albumMintConfigUpdatedData.blockNumber),
				updatedAtTimestamp: albumMintConfigUpdatedData.timestamp,
				updatedAtTxHash: albumMintConfigUpdatedData.txHash,
				chainId: BigInt(CHAIN_ID),
				releaseContractAddress:
					albumMintConfigUpdatedData.releaseContractAddress,
				albumId: albumMintConfigUpdatedData.albumId.toString(),
				albumIndex: albumMintConfigUpdatedData.albumId,
				albumPrice: albumMintConfigUpdatedData.albumPrice,
				albumPayoutAddress:
					albumMintConfigUpdatedData.albumFundsRecipient.toLowerCase(),
				contractAddress: albumMintConfigUpdatedData.contractAddress,
				releaseContract: crContract,
				from: albumMintConfigUpdatedData.from.toLowerCase(),
				albumTokenIds: bigIntArrayToNumberArray(
					albumMintConfigUpdatedData.tokenIds,
				).map((id) => id.toString()),
				albumTokenIndices: bigIntArrayToNumberArray(
					albumMintConfigUpdatedData.tokenIds,
				),
			});

		albumMintConfigUpdateds.push(albumMintConfigUpdated);
	}

	await ctx.store.save(albumMintConfigUpdateds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...crAlbums.values()]);
}

export async function saveUSDCFixedPriceControllerMintConfigUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: USDCFixedPriceControllerMintConfigurationUpdatedEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();
	const tokenIdentifiers: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.releaseContractAddress);
		tokenIdentifiers.add(
			`${CHAIN_ID}-${data.releaseContractAddress}-${data.tokenId}`,
		);
	}

	const mintConfigUpdateds: USDCFixedPriceControllerMintConfigUpdated[] = [];
	const crContracts: CRContract[] = [];
	const crTokens: CRToken[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	const existingCRTokens = await ctx.store
		.findBy(CRToken, {
			id: In([...tokenIdentifiers]),
		})
		.then((q) => new Map(q.map((i) => [i.id, i])));

	for (const mintConfigUpdatedData of logDatas) {
		let crContract = existingCRContracts.get(
			mintConfigUpdatedData.releaseContractAddress,
		);

		let crToken = existingCRTokens.get(
			`${CHAIN_ID}-${mintConfigUpdatedData.releaseContractAddress}-${mintConfigUpdatedData.tokenId}`,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: mintConfigUpdatedData.blockNumber },
				mintConfigUpdatedData.releaseContractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			// @todo : add contract metadata json
			crContract = new CRContract({
				id: generateCRContractEntityId(
					mintConfigUpdatedData.releaseContractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: mintConfigUpdatedData.releaseContractAddress,
				contractURI: contractURI,
				contractName: contractName,
				creator: mintConfigUpdatedData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(mintConfigUpdatedData.blockNumber),
				createdAtTimestamp: mintConfigUpdatedData.timestamp,
				createdAtTxHash: mintConfigUpdatedData.txHash,
				deployerAddress: mintConfigUpdatedData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);
		}

		if (crToken == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: mintConfigUpdatedData.blockNumber },
				mintConfigUpdatedData.releaseContractAddress,
			);

			// read contract data here
			const tokenURI = await contract.uri(mintConfigUpdatedData.tokenId);
			const tokenData = await contract.tokenInfo(mintConfigUpdatedData.tokenId);

			crToken = new CRToken({
				id: generateCRTokenEntityId(
					mintConfigUpdatedData.tokenId.toString(),
					mintConfigUpdatedData.releaseContractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: mintConfigUpdatedData.releaseContractAddress,
				tokenId: mintConfigUpdatedData.tokenId.toString(),
				tokenIndex: mintConfigUpdatedData.tokenId,
				tokenURI: tokenURI,
				createdAtTxHash: mintConfigUpdatedData.txHash,
				createdAtBlockNumber: BigInt(mintConfigUpdatedData.blockNumber),
				createdAtTimestamp: mintConfigUpdatedData.timestamp,
				totalMinted: 0n,
				creator: tokenData.artist.toLowerCase(),
				artistPayoutAddress: mintConfigUpdatedData.fundsRecipient.toLowerCase(),
				totalPurchased: 0n,
				totalAmountInSales: 0n,
				contentHash: tokenData.contentHash,
				priceControllerContract: mintConfigUpdatedData.contractAddress,
			});

			crTokens.push(crToken);

			existingCRTokens.set(
				`${CHAIN_ID}-${mintConfigUpdatedData.releaseContractAddress}-${mintConfigUpdatedData.tokenId}`,
				crToken,
			);

			ctx.log.info(
				`token entity created during mint config update: ${crToken.id}`,
			);
		}

		const prevPrice = crToken.price;
		crToken.price = mintConfigUpdatedData.price;
		crToken.previousPrice = prevPrice;

		const mintConfigUpdated = new USDCFixedPriceControllerMintConfigUpdated({
			id: mintConfigUpdatedData.id,
			updatedAtBlockNumber: BigInt(mintConfigUpdatedData.blockNumber),
			updatedAtTimestamp: mintConfigUpdatedData.timestamp,
			updatedAtTxHash: mintConfigUpdatedData.txHash,
			chainId: BigInt(CHAIN_ID),
			releaseContractAddress: mintConfigUpdatedData.releaseContractAddress,
			tokenId: mintConfigUpdatedData.tokenId.toString(),
			tokenIndex: mintConfigUpdatedData.tokenId,
			tokenPrice: mintConfigUpdatedData.price,
			tokenPayoutAddress: mintConfigUpdatedData.fundsRecipient.toLowerCase(),
			contractAddress: mintConfigUpdatedData.contractAddress,
			from: mintConfigUpdatedData.from.toLowerCase(),
			token: crToken,
			releaseContract: crContract,
		});

		mintConfigUpdateds.push(mintConfigUpdated);
	}
	await ctx.store.save([...crTokens.values()]);
	await ctx.store.save(mintConfigUpdateds);
	await ctx.store.save([...crContracts.values()]);
}

export async function saveUSDCFixedPriceControllerProtocolFeeBPSUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: USDCFixedPriceControllerProtocolFeeBPSUpdatedEvent[],
	CHAIN_ID: number,
) {
	const protocolFeeBPSUpdateds: USDCFixedPriceControllerProtocolFeeBPSUpdated[] =
		[];

	for (const protocolFeeBPSUpdatedData of logDatas) {
		const protocolFeeBPSUpdated =
			new USDCFixedPriceControllerProtocolFeeBPSUpdated({
				id: protocolFeeBPSUpdatedData.id,
				updatedAtBlockNumber: BigInt(protocolFeeBPSUpdatedData.blockNumber),
				updatedAtTimestamp: protocolFeeBPSUpdatedData.timestamp,
				updatedAtTxHash: protocolFeeBPSUpdatedData.txHash,
				chainId: BigInt(CHAIN_ID),
				protocolFeeBPS: protocolFeeBPSUpdatedData.protocolFeeBPS,
				contractAddress: protocolFeeBPSUpdatedData.contractAddress,
				from: protocolFeeBPSUpdatedData.from.toLowerCase(),
			});

		protocolFeeBPSUpdateds.push(protocolFeeBPSUpdated);
	}

	await ctx.store.save(protocolFeeBPSUpdateds);
}

export async function saveUSDCFixedPriceControllerReferralRewardBPSUpdated(
	ctx: MainnetContext | SepoliaContext,
	logDatas: USDCFixedPriceControllerReferralRewardBPSUpdatedEvent[],
	CHAIN_ID: number,
) {
	const referralRewardBPSUpdateds: USDCFixedPriceControllerReferralRewardBPSUpdated[] =
		[];

	for (const referralRewardBPSUpdatedData of logDatas) {
		const referralRewardBPSUpdated =
			new USDCFixedPriceControllerReferralRewardBPSUpdated({
				id: referralRewardBPSUpdatedData.id,
				updatedAtBlockNumber: BigInt(referralRewardBPSUpdatedData.blockNumber),
				updatedAtTimestamp: referralRewardBPSUpdatedData.timestamp,
				updatedAtTxHash: referralRewardBPSUpdatedData.txHash,
				chainId: BigInt(CHAIN_ID),
				referralRewardBPS: referralRewardBPSUpdatedData.referralRewardBPS,
				contractAddress: referralRewardBPSUpdatedData.contractAddress,
				from: referralRewardBPSUpdatedData.from.toLowerCase(),
			});

		referralRewardBPSUpdateds.push(referralRewardBPSUpdated);
	}

	await ctx.store.save(referralRewardBPSUpdateds);
}

export async function saveUSDCFixedPriceControllerReferralRewardToggled(
	ctx: MainnetContext | SepoliaContext,
	logDatas: USDCFixedPriceControllerReferralRewardToggledEvent[],
	CHAIN_ID: number,
) {
	const contractAddresses: Set<string> = new Set();

	for (const data of logDatas) {
		contractAddresses.add(data.releaseContractAddress);
	}

	const referralRewardToggleds: USDCFixedPriceControllerReferralRewardToggled[] =
		[];
	const crContracts: CRContract[] = [];

	const existingCRContracts = await ctx.store
		.findBy(CRContract, {
			contractAddress: In([...contractAddresses]),
			chainId: BigInt(CHAIN_ID),
		})
		.then((q) => new Map(q.map((i) => [i.contractAddress, i])));

	for (const referralRewardToggledData of logDatas) {
		let crContract = existingCRContracts.get(
			referralRewardToggledData.releaseContractAddress,
		);

		if (crContract == null) {
			const contract = new CR1155.Contract(
				ctx,
				{ height: referralRewardToggledData.blockNumber },
				referralRewardToggledData.releaseContractAddress,
			);

			// read contract data here
			const contractURI = await contract.contractURI();
			const contractName = await contract.name();
			const isReferralRewardEnabled = await contract.referralReward();
			const totalTokens = await contract.tokenCount();
			const implementationAddress = await contract.implementation();
			const priceControllerContract = await contract.MINT_CONTROLLER_CONTRACT();

			crContract = new CRContract({
				id: generateCRContractEntityId(
					referralRewardToggledData.releaseContractAddress,
					CHAIN_ID,
				),
				chainId: BigInt(CHAIN_ID),
				contractAddress: referralRewardToggledData.releaseContractAddress,
				contractURI: contractURI,
				contractName: contractName,
				// @todo : fix, shouldn't use from here
				creator: referralRewardToggledData.from.toLowerCase(),
				isReferralRewardEnabled: isReferralRewardEnabled,
				totalTokens: totalTokens,
				implementationAddress: implementationAddress,
				createdAtBlockNumber: BigInt(referralRewardToggledData.blockNumber),
				createdAtTimestamp: referralRewardToggledData.timestamp,
				createdAtTxHash: referralRewardToggledData.txHash,
				deployerAddress: referralRewardToggledData.from.toLowerCase(),
				attributedCreatorAddress: "",
				priceControllerContract: priceControllerContract,
			});

			crContracts.push(crContract);
		}

		// update existing CRContract entity
		crContract.isReferralRewardEnabled = referralRewardToggledData.enabled;
		existingCRContracts.set(
			referralRewardToggledData.releaseContractAddress,
			crContract,
		);

		const referralRewardToggled =
			new USDCFixedPriceControllerReferralRewardToggled({
				id: referralRewardToggledData.id,
				updatedAtBlockNumber: BigInt(referralRewardToggledData.blockNumber),
				updatedAtTimestamp: referralRewardToggledData.timestamp,
				updatedAtTxHash: referralRewardToggledData.txHash,
				chainId: BigInt(CHAIN_ID),
				isReferralRewardEnabled: referralRewardToggledData.enabled,
				releaseContractAddress:
					referralRewardToggledData.releaseContractAddress,
				contractAddress: referralRewardToggledData.contractAddress,
				from: referralRewardToggledData.from.toLowerCase(),
				releaseContract: crContract,
			});

		referralRewardToggleds.push(referralRewardToggled);
	}

	await ctx.store.save(referralRewardToggleds);
	await ctx.store.save([...crContracts.values()]);
	await ctx.store.save([...existingCRContracts.values()]);
}
