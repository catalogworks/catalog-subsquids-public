"use client";

import React, { useEffect } from "react";
import { getBlockNumbers, type LatestBlocks } from "@/utils/getBlockNumbers";

const BlockStatus = () => {
	const [blockStatus, setBlockStatus] = React.useState<string | LatestBlocks>(
		"loading...",
	);

	// biome-ignore lint/correctness/useExhaustiveDependencies: getBlockNumbers is a function that doesn't change/mutate UI
	useEffect(() => {
		getBlockNumbers()
			.then((blockNumbers) => {
				if (blockNumbers) {
					setBlockStatus(blockNumbers);
				} else {
					setBlockStatus("error fetching latest block");
				}
			})
			.catch((error) => {
				console.error(error);
				setBlockStatus("error fetching latest block");
			});
	}, []);

	const renderBlockStatus = () => {
		if (typeof blockStatus === "string") {
			return <span>{blockStatus}</span>;
		}
		return (
			<div className="flex flex-col sm:flex-row gap-2">
				<span className="text-neutral-200 border border-secondary ">
					1::{blockStatus.eth}
				</span>
				<span className="text-blue-200 border border-secondary">
					8453::{blockStatus.baseMainnet}
				</span>
				<span className="text-indigo-50 border border-secondary">
					84532::{blockStatus.baseSepolia}
				</span>
			</div>
		);
	};

	return (
		<div>
			<span className={"text-xs font-mono text-gray-500"}>latest block:</span>
			<span className={"font-semibold text-xs ml-4 font-mono"}>
				{renderBlockStatus()}
			</span>
		</div>
	);
};

export default BlockStatus;
