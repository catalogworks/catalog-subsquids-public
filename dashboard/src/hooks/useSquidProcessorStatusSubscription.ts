import { useEffect, useState } from "react";
import wsClient from "@/utils/hasuraGraphQLWSClient";
import type {
	Client,
	SubscribePayload,
	OperationResult,
	ExecutionResult,
} from "graphql-ws";

interface ReturnDataSubscription {
	zorav1_status: {
		height: number;
	}[];
	zorav2_status: {
		height: number;
	}[];
	zorav3_status: {
		height: number;
	}[];
	zorav3auctions_status: {
		height: number;
	}[];
	catalog_status: {
		height: number;
	}[];
	tokens_status: {
		height: number;
	}[];
}
interface ProcessorData {
	name: string;
	data: { height: number }[];
	id: number;
}
const INDEXER_PROCESSORS_SUBSCRIPTION = `
    subscription GetStatuses {
        zorav1_status{
            height
        }
        zorav2_status{
            height
        }
        zorav3_status{
            height
        }
        zorav3auctions_status{
            height
        }
        catalog_status{
            height
        }
        tokens_status{
            height
        }
    }
`;

function subscribeToProcessors(
	client: Client,
	payload: SubscribePayload,
	onNext: (result: ExecutionResult<ReturnDataSubscription>) => void,
	onError: (error: unknown) => void,
) {
	return client.subscribe(payload, {
		next: (result: OperationResult) => {
			// @ts-ignore
			if (result.type === "data") {
				// @ts-ignore
				onNext(result.payload);
			}
		},
		error: onError,
		complete: () => {
			console.log("Subscription completed");
		},
	});
}

function useIndexerProcessorsSubscription() {
	const [data, setData] = useState<ProcessorData[]>([]);

	useEffect(() => {
		const subscribePayload: SubscribePayload = {
			query: INDEXER_PROCESSORS_SUBSCRIPTION,
			variables: {},
		};

		const onNext = (result: ExecutionResult<ReturnDataSubscription>) => {
			if (result.data) {
				const formattedData: ProcessorData[] = [
					{ name: "zorav1", data: result.data.zorav1_status, id: 0 },
					{ name: "zorav2", data: result.data.zorav2_status, id: 1 },
					{ name: "zorav3asks", data: result.data.zorav3_status, id: 2 },
					{
						name: "zorav3auctions",
						data: result.data.zorav3auctions_status,
						id: 3,
					},
					{ name: "catalog", data: result.data.catalog_status, id: 4 },
					{ name: "tokens", data: result.data.tokens_status, id: 5 },
				];
				setData(formattedData);
			}
		};

		const onError = (error: unknown) => {
			console.error("Error in GraphQL subscription:", error);
		};

		const unsubscribe = subscribeToProcessors(
			wsClient,
			subscribePayload,
			onNext,
			onError,
		);

		return () => {
			unsubscribe();
		};
	}, []);

	return data;
}
