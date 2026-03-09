import type { Context as MainnetContext } from "./base-mainnet/processor";
import type { Context as SepoliaContext } from "./base-sepolia/processor";

// converted from JSON schema type used in cdk-viem to pure TS
export type CatalogSchema = {
	version: "catalog-20220222";
	title: string;
	artist: string;
	description?: string;
	duration: number;
	mimeType:
		| "audio/x-aiff"
		| "audio/aiff"
		| "audio/wav"
		| "audio/x-wav"
		| "audio/flac";
	trackNumber?: number;
	project?: {
		title: string;
		artwork?: {
			uri: string;
			mimeType: string;
			nft?: string;
		};
		description?: string;
		type?: string;
		originalReleaseDate?: Date;
		recordLabel?: string;
		publisher?: string;
		upc?: string;
	};
	artwork: {
		uri: string;
		mimeType: string;
		nft?: string;
	};
	visualizer?: {
		uri: string;
		mimeType: string;
		nft?: string;
	};
	genre?: string;
	tags?: string[];
	lyrics?: {
		text: string;
		nft?: string;
	};
	bpm?: number;
	key?: string;
	license?: string;
	isrc?: string;
	locationCreated?: string;
	originalReleaseDate?: Date;
	recordLabel?: string;
	publisher?: string;
	credits?: Array<{
		name: string;
		collaboratorType: string;
	}>;
	losslessAudio: string;
	image: string;
	name: string;
	external_url: string;
	animation_url: string;
	attributes: {
		artist: string;
		project?: string;
		bpm?: number;
		key?: string;
		genre?: string;
		recordLabel?: string;
		license?: string;
	};
};

// 0 dep type check for catalog metadata schema (catalog-20220222)
export const isCatalogMetadataSchema = (
	data: unknown,
	ctx: MainnetContext | SepoliaContext,
): data is CatalogSchema => {
	if (typeof data !== "object" || data === null) return false;

	const schema = data as Partial<CatalogSchema>;

	// check required fields
	if (
		schema.version !== "catalog-20220222" ||
		typeof schema.title !== "string" ||
		typeof schema.artist !== "string" ||
		typeof schema.duration !== "number" ||
		![
			"audio/x-aiff",
			"audio/aiff",
			"audio/wav",
			"audio/x-wav",
			"audio/flac",
		].includes(schema.mimeType as string) ||
		typeof schema.losslessAudio !== "string" ||
		typeof schema.image !== "string" ||
		typeof schema.name !== "string" ||
		typeof schema.external_url !== "string" ||
		typeof schema.animation_url !== "string"
	) {
		ctx.log.warn("Invalid catalog metadata schema, missing required fields");
		return false;
	}

	// check optional fields
	if (
		schema.description !== undefined &&
		typeof schema.description !== "string"
	) {
		ctx.log.warn(
			"Invalid catalog metadata schema, description is not a string",
		);
		return false;
	}
	if (
		schema.trackNumber !== undefined &&
		(typeof schema.trackNumber !== "number" || schema.trackNumber < 1)
	) {
		ctx.log.warn(
			"Invalid catalog metadata schema, trackNumber is not a number",
		);
		return false;
	}
	if (schema.project !== undefined && !isProject(schema.project)) {
		ctx.log.warn("Invalid catalog metadata schema, project is not valid");
		return false;
	}
	if (schema.visualizer !== undefined && !isVisualizer(schema.visualizer)) {
		ctx.log.warn("Invalid catalog metadata schema, visualizer is not valid");
		return false;
	}
	if (
		schema.genre !== undefined &&
		(typeof schema.genre !== "string" || schema.genre.length > 50)
	) {
		ctx.log.warn("Invalid catalog metadata schema, genre is not valid");
		return false;
	}
	if (schema.tags !== undefined && !Array.isArray(schema.tags)) {
		ctx.log.warn("Invalid catalog metadata schema, tags is not an array");
		return false;
	}
	if (schema.lyrics !== undefined && !isLyrics(schema.lyrics)) {
		ctx.log.warn("Invalid catalog metadata schema, lyrics is not valid");
		return false;
	}
	if (
		schema.bpm !== undefined &&
		(typeof schema.bpm !== "number" || schema.bpm < 0)
	) {
		ctx.log.warn("Invalid catalog metadata schema, bpm is not valid");
		return false;
	}
	if (schema.key !== undefined && typeof schema.key !== "string") {
		ctx.log.warn("Invalid catalog metadata schema, key is not valid");
		return false;
	}
	if (schema.license !== undefined && typeof schema.license !== "string") {
		ctx.log.warn("Invalid catalog metadata schema, license is not valid");
		return false;
	}
	if (schema.isrc !== undefined && typeof schema.isrc !== "string") {
		ctx.log.warn("Invalid catalog metadata schema, isrc is not valid");
		return false;
	}
	if (
		schema.locationCreated !== undefined &&
		typeof schema.locationCreated !== "string"
	) {
		ctx.log.warn(
			"Invalid catalog metadata schema, locationCreated is not valid",
		);
		return false;
	}
	if (
		schema.originalReleaseDate !== undefined &&
		!isValidDateTimeString(schema.originalReleaseDate.toString())
	) {
		ctx.log.warn(
			"Invalid catalog metadata schema, originalReleaseDate is not valid",
		);
		return false;
	}
	if (
		schema.recordLabel !== undefined &&
		typeof schema.recordLabel !== "string"
	) {
		ctx.log.warn("Invalid catalog metadata schema, recordLabel is not valid");
		return false;
	}
	if (schema.publisher !== undefined && typeof schema.publisher !== "string") {
		ctx.log.warn("Invalid catalog metadata schema, publisher is not valid");
		return false;
	}
	if (schema.credits !== undefined && !isCreditsArray(schema.credits)) {
		ctx.log.warn("Invalid catalog metadata schema, credits is not valid");
		return false;
	}

	ctx.log.info("Catalog metadata schema is valid");
	return true;
};

const isArtwork = (artwork: unknown): artwork is CatalogSchema["artwork"] => {
	if (typeof artwork !== "object" || artwork === null) return false;
	const { uri, mimeType, nft } = artwork as CatalogSchema["artwork"];
	return (
		typeof uri === "string" &&
		typeof mimeType === "string" &&
		(nft === undefined || typeof nft === "string")
	);
};

const isProject = (
	project: unknown,
): project is NonNullable<CatalogSchema["project"]> => {
	if (typeof project !== "object" || project === null) return false;
	const p = project as Record<string, unknown>;

	if (typeof p.title !== "string") return false;
	if (p.artwork !== undefined && !isArtwork(p.artwork)) return false;
	if (p.description !== undefined && typeof p.description !== "string")
		return false;
	if (p.type !== undefined && typeof p.type !== "string") return false;
	if (
		p.originalReleaseDate !== undefined &&
		!isValidDateTimeString(p.originalReleaseDate as string)
	)
		return false;
	if (p.recordLabel !== undefined && typeof p.recordLabel !== "string")
		return false;
	if (p.publisher !== undefined && typeof p.publisher !== "string")
		return false;
	if (p.upc !== undefined && typeof p.upc !== "string") return false;

	return true;
};

const isVisualizer = (
	visualizer: unknown,
): visualizer is NonNullable<CatalogSchema["visualizer"]> => {
	if (typeof visualizer !== "object" || visualizer === null) return false;
	const v = visualizer as Record<string, unknown>;
	return (
		typeof v.uri === "string" &&
		typeof v.mimeType === "string" &&
		(v.nft === undefined || typeof v.nft === "string")
	);
};

const isLyrics = (
	lyrics: unknown,
): lyrics is NonNullable<CatalogSchema["lyrics"]> => {
	if (typeof lyrics !== "object" || lyrics === null) return false;
	const l = lyrics as Record<string, unknown>;
	return (
		typeof l.text === "string" &&
		(l.nft === undefined || typeof l.nft === "string")
	);
};

const isCreditsArray = (
	credits: unknown,
): credits is NonNullable<CatalogSchema["credits"]> => {
	return (
		Array.isArray(credits) &&
		credits.every(
			(credit) =>
				typeof credit === "object" &&
				credit !== null &&
				typeof (credit as { name: string }).name === "string" &&
				typeof (credit as { collaboratorType: string }).collaboratorType ===
					"string",
		)
	);
};

const isAttributes = (
	attributes: unknown,
): attributes is CatalogSchema["attributes"] => {
	if (typeof attributes !== "object" || attributes === null) return false;
	const { artist, project, bpm, key, genre, recordLabel, license } =
		attributes as CatalogSchema["attributes"];

	if (typeof artist !== "string") return false;
	if (project !== undefined && typeof project !== "string") return false;
	if (bpm !== undefined && (typeof bpm !== "number" || bpm < 0)) return false;
	if (key !== undefined && typeof key !== "string") return false;
	if (genre !== undefined && typeof genre !== "string") return false;
	if (recordLabel !== undefined && typeof recordLabel !== "string")
		return false;
	if (license !== undefined && typeof license !== "string") return false;

	return true;
};

const isValidDateTimeString = (dateString: string): boolean => {
	return !Number.isNaN(Date.parse(dateString));
};
