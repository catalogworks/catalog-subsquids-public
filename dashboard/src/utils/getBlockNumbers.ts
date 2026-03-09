import {
	viemClientEthMainnet,
	viemClientBaseMainnet,
	viemClientBaseSepolia,
} from "@/utils/viemClient";

export interface LatestBlocks {
	eth: number;
	baseMainnet: number;
	baseSepolia: number;
}
export const getBlockNumbers = async (): Promise<LatestBlocks | null> => {
	try {
		const latestBlockEth = await viemClientEthMainnet.getBlockNumber();
		const latestBlockBaseMainnet = await viemClientBaseMainnet.getBlockNumber();
		const latestBlockBaseSepolia = await viemClientBaseSepolia.getBlockNumber();

		return {
			eth: Number(latestBlockEth),
			baseMainnet: Number(latestBlockBaseMainnet),
			baseSepolia: Number(latestBlockBaseSepolia),
		};
	} catch (error) {
		console.error("Error fetching latest block:", error);
		return null;
	}
};
