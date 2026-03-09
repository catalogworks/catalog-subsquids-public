import { useQuery } from "@tanstack/react-query";

export interface BlockStatus {
	height: number;
}

export interface HotBlock extends BlockStatus {
	hash: string;
}

export interface ReturnData {
	zorav1_status: BlockStatus[];
	zorav1_hot_block: HotBlock[];
	zorav2_status: BlockStatus[];
	zorav2_hot_block: HotBlock[];
	zorav3_status: BlockStatus[];
	zorav3_hot_block: HotBlock[];
	zorav3auctions_status: BlockStatus[];
	zorav3auctions_hot_block: HotBlock[];
	catalog_status: BlockStatus[];
	catalog_hot_block: HotBlock[];
	tokens_status: BlockStatus[];
	tokens_hot_block: HotBlock[];
	basemainnet_cosigns_hot_block: HotBlock[];
	basemainnet_cosigns_status: BlockStatus[];
	basesepolia_cosigns_hot_block: HotBlock[];
	basesepolia_cosigns_status: BlockStatus[];
	basemainnet_catalogrelease_hot_block: HotBlock[];
	basemainnet_catalogrelease_status: BlockStatus[];
	basesepolia_catalogrelease_hot_block: HotBlock[];
	basesepolia_catalogrelease_status: BlockStatus[];
}

export interface IndexerItem {
	name: string;
	data: BlockStatus[];
	hot: HotBlock[];
	id: number;
	chainId: number;
}

const fetchStatusFromAPI = async (): Promise<IndexerItem[]> => {
	const response = await fetch("/api/hasuraQuery", {
		cache: "no-store",
		next: { revalidate: 0 },
	});
	if (!response.ok) {
		throw new Error("Failed to fetch from API");
	}
	const responseJson = await response.json();
	return responseJson as IndexerItem[];
};

export default function useSquidProcessorStatus() {
	return useQuery<IndexerItem[]>(["getstatuses"], fetchStatusFromAPI, {
		refetchInterval: 20000,
	});
}
