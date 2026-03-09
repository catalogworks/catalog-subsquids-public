import https from "node:https";
import type { DataHandlerContext } from "@subsquid/evm-processor";
import type { Store } from "@subsquid/typeorm-store";
import Axios from "axios";
import type { AxiosResponse } from "axios";
import type { Fields as MainnetFields } from "./base-mainnet/processor";
import type { Fields as SepoliaFields } from "./base-sepolia/processor";
import { generateCatalogReleaseMetadataEntityId } from "./global-main";
import type { CatalogSchema } from "./metadataSchemaCheck";
import {
	Artwork,
	Attributes,
	CatalogReleaseMetadata,
	Credit,
	Lyrics,
	Project,
	Visualizer,
} from "./model";

export const BASE_URL = "https://gateway.irys.xyz";
export const BACKUP_BASE_URL = "https://arweave.net";
export const MUTABLE_GATEWAY = "https://gateway.irys.xyz/mutable/";

const MAX_JSON_PARSE_SIZE = 10 * 1024 * 1024; // 10MB in bytes

export const api = Axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: false,
	timeout: 5000,
	httpsAgent: new https.Agent({ keepAlive: true }),
	maxRedirects: 5, // allow for up to 5 redirects
});

const isJSONresponse = (response: AxiosResponse): boolean => {
	const contentType = response.headers["content-type"];
	return contentType?.includes("application/json");
};

const isResponseSizeWithinLimits = (response: AxiosResponse): boolean => {
	const contentLength = Number.parseInt(
		response.headers["content-length"] || "0",
		10,
	);
	return contentLength === 0 || contentLength <= MAX_JSON_PARSE_SIZE;
};

// biome-ignore lint/suspicious/noExplicitAny: ALLOWED!
const tryParseJson = (data: any): any => {
	if (typeof data === "string") {
		try {
			return JSON.parse(data);
		} catch (e) {
			return null;
		}
	}
	return data;
};

// response interceptor for content type
api.interceptors.response.use(
	(response: AxiosResponse) => {
		// check if it's JSON based on content type
		if (isJSONresponse(response)) {
			return response;
		}

		// check the response size
		if (!isResponseSizeWithinLimits(response)) {
			return Promise.reject(new Error("Response too large to parse as JSON"));
		}

		// If content-type is not JSON and size is acceptable, try to parse the response data
		try {
			const parsedData = tryParseJson(response.data);
			if (!parsedData) {
				return Promise.reject(
					new Error(
						`Response not in JSON format, failed in tryParseJSON: ${response.data}`,
					),
				);
			}
			// If parsing succeeds, it's JSON. Modify the response object
			console.log("parsedData", parsedData);
			response.data = parsedData;
			return response;
		} catch (error) {
			const err = error as Error;
			// if parsing fails, it's not JSON
			return Promise.reject(
				new Error(`Response not in JSON format: ${err.message.toString()}`),
			);
		}
	},
	(error) => {
		// check if the error has response data
		if (error.response) {
			// apply the same logic to error responses
			const errorResponse = error.response;
			if (
				!isJSONresponse(errorResponse) &&
				isResponseSizeWithinLimits(errorResponse)
			) {
				try {
					const parsedData = tryParseJson(errorResponse.data);
					if (parsedData !== null) {
						errorResponse.data = parsedData;
					}
				} catch {
					// if parsing fails, leave the original error
				}
			}
		}
		return Promise.reject(error);
	},
);

export const fetchMetadata = async (
	ctx: DataHandlerContext<Store, MainnetFields | SepoliaFields>,
	uri: string | `ar://${string}`,
	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
): Promise<any | null> => {
	try {
		let url: string;

		if (uri.startsWith(MUTABLE_GATEWAY)) {
			// If the URI is already in the mutable gateway format, use it directly
			url = uri;
		} else if (uri.startsWith("ar://")) {
			// If it's an Arweave URI, convert it to the gateway URL format
			const arweaveId = uri.replace("ar://", "");
			url = `${BASE_URL}/${arweaveId}`;
		} else {
			// For other cases, assume it's a regular CID and use the base URL
			url = `${BASE_URL}/${uri}`;
		}

		const response = await api.get(url);
		ctx.log.info(`[ARWEAVE] ${response.status} URL: ${url}`);
		// No need to check content type here, interceptor handles it
		return response.data;
	} catch (e) {
		ctx.log.warn(`[ARWEAVE] ERROR URI: ${uri} TRY ${(e as Error).message}`);
	}
	return null;
};

interface ComputePurchaseValueDistributionInput {
	currentProtocolFeePercentage: bigint;
	currentReferralRewardPercentage: bigint;
	ref0: string | `0x${string}`;
	ref1: string | `0x${string}`;
	isReferralRewardEnabled: boolean;
	paymentValue: bigint;
}

interface ComputePurchaseValueDistributionOutput {
	valueReceivedByArtist: bigint;
	valueReceivedByProtocol: bigint;
	valueReceivedByReferrer0: bigint;
	valueReceivedByReferrer1: bigint;
}

const zeroAddress = "0x0000000000000000000000000000000000000000";

export const computePurchaseValueDistribution = (
	input: ComputePurchaseValueDistributionInput,
): ComputePurchaseValueDistributionOutput => {
	let currentArtistPercentage: bigint;

	if (
		input.isReferralRewardEnabled &&
		((input.ref0 && input.ref0 !== zeroAddress) ||
			(input.ref1 && input.ref1 !== zeroAddress))
	) {
		currentArtistPercentage =
			100n -
			input.currentProtocolFeePercentage -
			input.currentReferralRewardPercentage;
	} else {
		currentArtistPercentage = 100n - input.currentProtocolFeePercentage;
	}

	const valueReceivedByArtist =
		(input.paymentValue * currentArtistPercentage) / 100n;
	const valueReceivedByProtocol =
		(input.paymentValue * input.currentProtocolFeePercentage) / 100n;

	let valueReceivedByReferrer0 = 0n;
	let valueReceivedByReferrer1 = 0n;

	if (
		input.ref0 &&
		input.ref0 !== zeroAddress &&
		input.isReferralRewardEnabled
	) {
		if (input.ref1 && input.ref1 !== zeroAddress) {
			valueReceivedByReferrer0 =
				(input.paymentValue * input.currentReferralRewardPercentage) /
				100n /
				2n;
		} else {
			valueReceivedByReferrer0 =
				(input.paymentValue * input.currentReferralRewardPercentage) / 100n;
		}
	} else {
		valueReceivedByReferrer0 = 0n;
	}

	if (
		input.ref1 &&
		input.ref1 !== zeroAddress &&
		input.isReferralRewardEnabled
	) {
		if (input.ref0 && input.ref0 !== zeroAddress) {
			valueReceivedByReferrer1 =
				(input.paymentValue * input.currentReferralRewardPercentage) /
				100n /
				2n;
		} else {
			valueReceivedByReferrer1 =
				(input.paymentValue * input.currentReferralRewardPercentage) / 100n;
		}
	} else {
		valueReceivedByReferrer1 = 0n;
	}

	return {
		valueReceivedByArtist,
		valueReceivedByProtocol,
		valueReceivedByReferrer0,
		valueReceivedByReferrer1,
	};
};

export enum AudioMimeType {
	AUDIO_X_AIFF = "AUDIO_X_AIFF",
	AUDIO_AIFF = "AUDIO_AIFF",
	AUDIO_WAV = "AUDIO_WAV",
	AUDIO_X_WAV = "AUDIO_X_WAV",
	AUDIO_FLAC = "AUDIO_FLAC",
	AUDIO_X_FLAC = "AUDIO_X_FLAC",
}

export function resolveAudioMimeType(mimeType: string): AudioMimeType | null {
	const normalizedMimeType = mimeType.toLowerCase().replace("/", "_");

	switch (normalizedMimeType) {
		case "audio_x-aiff":
			return AudioMimeType.AUDIO_X_AIFF;
		case "audio_aiff":
			return AudioMimeType.AUDIO_AIFF;
		case "audio_wav":
			return AudioMimeType.AUDIO_WAV;
		case "audio_x-wav":
			return AudioMimeType.AUDIO_X_WAV;
		case "audio_flac":
			return AudioMimeType.AUDIO_FLAC;
		case "audio_x-flac":
			return AudioMimeType.AUDIO_X_FLAC;
		case "audio_x-aif":
			return AudioMimeType.AUDIO_X_AIFF;
		case "audio_aif":
			return AudioMimeType.AUDIO_AIFF;
		default:
			return null;
	}
}

export const createCatalogMetadataEntity = async (
	metadataJSON: CatalogSchema,
	id: string,
): Promise<CatalogReleaseMetadata> => {
	const audioMimeType = resolveAudioMimeType(metadataJSON.mimeType);

	const metadata = new CatalogReleaseMetadata({
		id: id,
		version: metadataJSON.version,
		title: metadataJSON.title,
		artist: metadataJSON.artist,
		description: metadataJSON.description,
		duration: metadataJSON.duration,
		mimeType: audioMimeType ? audioMimeType : AudioMimeType.AUDIO_AIFF,
		trackNumber: metadataJSON.trackNumber,
		project: metadataJSON.project
			? new Project({
					title: metadataJSON.project.title,
					artwork: metadataJSON.project.artwork
						? new Artwork({
								uri: metadataJSON.project.artwork.uri,
								mimeType: metadataJSON.project.artwork.mimeType,
								nft: metadataJSON.project.artwork.nft,
							})
						: undefined,
					description: metadataJSON.project.description,
					type: metadataJSON.project.type,
					originalReleaseDate: metadataJSON.project.originalReleaseDate,
					publisher: metadataJSON.project.publisher,
					upc: metadataJSON.project.upc,
				})
			: undefined,
		artwork: metadataJSON.artwork
			? new Artwork({
					uri: metadataJSON.artwork.uri,
					mimeType: metadataJSON.artwork.mimeType,
					nft: metadataJSON.artwork.nft,
				})
			: undefined,
		visualizer: metadataJSON.visualizer
			? new Visualizer({
					uri: metadataJSON.visualizer.uri,
					mimeType: metadataJSON.visualizer.mimeType,
					nft: metadataJSON.visualizer.nft,
				})
			: undefined,
		genre: metadataJSON.genre,
		tags: metadataJSON.tags,
		lyrics: metadataJSON.lyrics
			? new Lyrics({
					text: metadataJSON.lyrics.text,
					nft: metadataJSON.lyrics.nft,
				})
			: undefined,
		bpm: metadataJSON.bpm,
		key: metadataJSON.key,
		license: metadataJSON.license,
		isrc: metadataJSON.isrc,
		locationCreated: metadataJSON.locationCreated,
		originalReleaseDate: metadataJSON.originalReleaseDate,
		recordLabel: metadataJSON.recordLabel,
		publisher: metadataJSON.publisher,
		credits: metadataJSON.credits
			? metadataJSON.credits.map(
					(credit: { name: string; collaboratorType: string }) => {
						return new Credit({
							name: credit.name,
							collaboratorType: credit.collaboratorType,
						});
					},
				)
			: [],
		losslessAudio: metadataJSON.losslessAudio,
		image: metadataJSON.image,
		name: metadataJSON.name,
		externalURL: metadataJSON.external_url,
		animationURL: metadataJSON.animation_url,
		attributes: metadataJSON.attributes
			? new Attributes({
					artist: metadataJSON.attributes.artist,
					project: metadataJSON.attributes.project,
					bpm: metadataJSON.attributes.bpm,
					key: metadataJSON.attributes.key,
					genre: metadataJSON.attributes.genre,
					recordLabel: metadataJSON.attributes.recordLabel,
					license: metadataJSON.attributes.license,
				})
			: undefined,
	});

	return metadata;
};

export const updateCatalogMetadataEntity = async (
	metadataJSON: CatalogSchema,
	metadata: CatalogReleaseMetadata,
): Promise<CatalogReleaseMetadata> => {
	const audioMimeType = resolveAudioMimeType(metadataJSON.mimeType);

	metadata.version = metadataJSON.version;
	metadata.title = metadataJSON.title;
	metadata.artist = metadataJSON.artist;
	metadata.description = metadataJSON.description;
	metadata.duration = metadataJSON.duration;
	metadata.mimeType = audioMimeType ? audioMimeType : AudioMimeType.AUDIO_AIFF;
	metadata.trackNumber = metadataJSON.trackNumber;
	metadata.project = metadataJSON.project
		? new Project({
				title: metadataJSON.project.title,
				artwork: metadataJSON.project.artwork
					? new Artwork({
							uri: metadataJSON.project.artwork.uri,
							mimeType: metadataJSON.project.artwork.mimeType,
							nft: metadataJSON.project.artwork.nft,
						})
					: undefined,
				description: metadataJSON.project.description,
				type: metadataJSON.project.type,
				originalReleaseDate: metadataJSON.project.originalReleaseDate,
				publisher: metadataJSON.project.publisher,
				upc: metadataJSON.project.upc,
			})
		: undefined;
	metadata.artwork = new Artwork({
		uri: metadataJSON.artwork.uri,
		mimeType: metadataJSON.artwork.mimeType,
		nft: metadataJSON.artwork.nft,
	});

	metadata.visualizer = metadataJSON.visualizer
		? new Visualizer({
				uri: metadataJSON.visualizer.uri,
				mimeType: metadataJSON.visualizer.mimeType,
				nft: metadataJSON.visualizer.nft,
			})
		: undefined;
	metadata.genre = metadataJSON.genre;
	metadata.tags = metadataJSON.tags;
	metadata.lyrics = metadataJSON.lyrics
		? new Lyrics({
				text: metadataJSON.lyrics.text,
				nft: metadataJSON.lyrics.nft,
			})
		: undefined;
	metadata.bpm = metadataJSON.bpm;
	metadata.key = metadataJSON.key;
	metadata.license = metadataJSON.license;
	metadata.isrc = metadataJSON.isrc;
	metadata.locationCreated = metadataJSON.locationCreated;
	metadata.originalReleaseDate = metadataJSON.originalReleaseDate;
	metadata.recordLabel = metadataJSON.recordLabel;
	metadata.publisher = metadataJSON.publisher;
	metadata.credits = metadataJSON.credits
		? metadataJSON.credits.map(
				(credit: { name: string; collaboratorType: string }) => {
					return new Credit({
						name: credit.name,
						collaboratorType: credit.collaboratorType,
					});
				},
			)
		: [];
	metadata.losslessAudio = metadataJSON.losslessAudio;
	metadata.image = metadataJSON.image;
	metadata.name = metadataJSON.name;
	metadata.externalURL = metadataJSON.external_url;
	metadata.animationURL = metadataJSON.animation_url;
	metadata.attributes = metadataJSON.attributes
		? new Attributes({
				artist: metadataJSON.attributes.artist,
				project: metadataJSON.attributes.project,
				bpm: metadataJSON.attributes.bpm,
				key: metadataJSON.attributes.key,
				genre: metadataJSON.attributes.genre,
				recordLabel: metadataJSON.attributes.recordLabel,
				license: metadataJSON.attributes.license,
			})
		: undefined;

	return metadata;
};
