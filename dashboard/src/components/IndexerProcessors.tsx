"use client";

import React, { useEffect, useState } from "react";
import useSquidProcessorStatus from "@/hooks/useSquidProcessorStatus";
import { StatusBox } from "./Dashboard/StatusBox";
import ProcessorDetails from "./ProcessorDetails";
import { getBlockNumbers } from "@/utils/getBlockNumbers";

const IndexerProcessors = () => {
	const { data, isLoading, isError, refetch, isRefetching } =
		useSquidProcessorStatus();
	const [status, setStatus] = useState("OK!");
	const [latestBlocks, setLatestBlocks] = useState({
		eth: 0,
		baseMainnet: 0,
		baseSepolia: 0,
	});

	useEffect(() => {
		// Fetch latest block numbers
		getBlockNumbers().then((blocks) => {
			if (blocks) {
				setLatestBlocks(blocks);
			}
		});
	}, []);

	useEffect(() => {
		if (data && latestBlocks) {
			const isAnyIndexerBehind = data.some((indexer) => {
				// Determine the latest block height for the indexer's blockchain
				const latestBlockHeight = getLatestBlockHeightForChainId(
					indexer.chainId,
					latestBlocks,
				);

				// Check if indexer's 'data' and 'hot' heights are behind the latest block height
				const isDataBehind =
					indexer.data.length > 0 &&
					indexer.data[0].height < latestBlockHeight - 100;
				const isHotBehind =
					indexer.hot.length > 0 &&
					indexer.hot[0].height < latestBlockHeight - 10;

				return isDataBehind || isHotBehind;
			});

			setStatus(isAnyIndexerBehind ? "NOT OK" : "OK!");
		}
	}, [data, latestBlocks]);

	// Helper function to get the latest block height based on chainId
	function getLatestBlockHeightForChainId(
		chainId: number,
		latestBlocks: { eth: number; baseMainnet: number; baseSepolia: number },
	) {
		switch (chainId) {
			case 84532:
				return latestBlocks.baseSepolia;
			case 8453:
				return latestBlocks.baseMainnet;
			default:
				return latestBlocks.eth; // Default to Ethereum
		}
	}

	if (isLoading) return <p className="font-mono">loading...</p>;
	if (isError) return <p className="font-mono">error fetching data</p>;

	return (
		<div className="border-secondary box border-b flex flex-col md:flex-row">
			<StatusBox status={status} />

			<div className="indexer-processors grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full p-4">
				{data.map((indexer) => {
					const latestBlockHeight = getLatestBlockHeightForChainId(
						indexer.chainId,
						latestBlocks,
					);
					const isBehind =
						(indexer.data.length > 0 &&
							indexer.data[0].height < latestBlockHeight - 100) ||
						(indexer.hot.length > 0 &&
							indexer.hot[0].height < latestBlockHeight - 10);
					return (
						<ProcessorDetails
							key={indexer.name}
							indexer={indexer}
							isBehind={isBehind}
							refetching={isRefetching}
							chainId={indexer.chainId}
						/>
					);
				})}
			</div>
		</div>
	);
};

export default IndexerProcessors;
