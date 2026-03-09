import type { ReturnData } from "@/hooks/useSquidProcessorStatus";
import { gql } from "graphql-request";
import { apiClient } from "@/utils/hasuraGraphQLClient";

const INDEXER_PROCESSORS_QUERY = gql`
  query GetStatuses {
    zorav1_status {
      height
    }
    zorav1_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    zorav2_status {
      height
    }
    zorav2_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    zorav3_status {
      height
    }
    zorav3_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    zorav3auctions_status {
      height
    }
    zorav3auctions_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    catalog_status {
      height
    }
    catalog_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    tokens_status {
      height
    }
    tokens_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    basemainnet_cosigns_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    basemainnet_cosigns_status {
      height
    }
    basesepolia_cosigns_hot_block(order_by: { height: desc }, limit: 1) {
      height
      hash
    }
    basesepolia_cosigns_status {
      height
    }
	basemainnet_catalogrelease_hot_block(order_by: { height: desc }, limit: 1) {
		height
		hash
	}
	basemainnet_catalogrelease_status {
		height
	}
	basesepolia_catalogrelease_hot_block(order_by: { height: desc }, limit: 1) {
		height
		hash
	}
	basesepolia_catalogrelease_status {
		height
	}

  }
`;

async function fetchIndexerProcessors() {
	const data: ReturnData = await apiClient.request(INDEXER_PROCESSORS_QUERY);
	return [
		{
			name: "zorav1",
			data: data.zorav1_status,
			hot: data.zorav1_hot_block,
			id: 0,
			chainId: 1,
		},
		{
			name: "zorav2",
			data: data.zorav2_status,
			hot: data.zorav2_hot_block,
			id: 1,
			chainId: 1,
		},
		{
			name: "zorav3",
			data: data.zorav3_status,
			hot: data.zorav3_hot_block,
			id: 2,
			chainId: 1,
		},
		{
			name: "zorav3auctions",
			data: data.zorav3auctions_status,
			hot: data.zorav3auctions_hot_block,
			id: 3,
			chainId: 1,
		},
		{
			name: "catalog",
			data: data.catalog_status,
			hot: data.catalog_hot_block,
			id: 4,
			chainId: 1,
		},
		{
			name: "tokens",
			data: data.tokens_status,
			hot: data.tokens_hot_block,
			id: 5,
			chainId: 1,
		},
		{
			name: "cosigns-base-mainnet",
			data: data.basemainnet_cosigns_status,
			hot: data.basemainnet_cosigns_hot_block,
			id: 6,
			chainId: 8453,
		},
		{
			name: "cosigns-base-sepolia",
			data: data.basesepolia_cosigns_status,
			hot: data.basesepolia_cosigns_hot_block,
			id: 7,
			chainId: 84532,
		},
		{
			name: "catalogrelease-base-mainnet",
			data: data.basemainnet_catalogrelease_status,
			hot: data.basemainnet_catalogrelease_hot_block,
			id: 8,
			chainId: 8453,
		},
		{
			name: "catalogrelease-base-sepolia",
			data: data.basesepolia_catalogrelease_status,
			hot: data.basesepolia_catalogrelease_hot_block,
			id: 9,
			chainId: 84532,
		},
	];
}

export const revalidate = 0;

export async function GET(request: Request) {
	try {
		const data = await fetchIndexerProcessors();
		const body = JSON.stringify(data);
		return new Response(body, {
			status: 200,
		});
	} catch (error) {
		return new Response("failed to fetch data", {
			status: 500,
		});
	}
}
