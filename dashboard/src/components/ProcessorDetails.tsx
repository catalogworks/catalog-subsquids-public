import React from "react";
import Link from "next/link";
import { compactHash } from "@/utils/statusUtils";

interface Processor {
	name: string;
	hot: { height: number; hash: string }[];
	data: { height: number }[];
	chainId: number;
}

interface IndexerProps {
	indexer: Processor;
	isBehind: boolean;
	refetching: boolean;
	chainId: number;
}

interface DetailProps {
	label: string;
	value: number;
	isBehind: boolean;
	colorOnBehind: string;
	colorOtherwise: string;
	labelColor?: string;
	refetching: boolean;
}

interface HashProps {
	hash: string;
	chainId?: number;
}

const ProcessorDetail = ({
	label,
	value,
	isBehind,
	colorOnBehind,
	colorOtherwise,
	labelColor,
	refetching,
}: DetailProps) => (
	<span className="flex items-center ml-4">
		<span
			className={`text-xs ${
				labelColor ? labelColor : "text-gray-500"
			} font-mono`}
		>
			{label}:
		</span>
		<span
			className={`${
				isBehind ? colorOnBehind : colorOtherwise
			} text-sm font-mono ml-2`}
		>
			{refetching ? "refetching" : value}
		</span>
	</span>
);

const ProcessorHashDetail = ({ hash, chainId }: HashProps) => (
	<span className="flex items-center ml-4">
		<span className="text-xs text-gray-500 font-mono">hash:</span>
		<span className="text-xs ml-2 font-mono text-gray-500 underline">
			{hash && (
				<Link
					href={
						chainId === 8453
							? `https://basescan.org/block/${hash}`
							: chainId === 84532
								? `https://sepolia.basescan.org/block/${hash}`
								: `https://etherscan.io/block/${hash}`
					}
					rel="noopener noreferrer"
					target="_blank"
				>
					{compactHash(hash)}
				</Link>
			)}
		</span>
	</span>
);

const Processor = ({ indexer, isBehind, refetching }: IndexerProps) => (
	<div
		key={indexer.name}
		className="indexer-status border border-secondary p-2 space-y-2 md:space-y-0 md:flex md:justify-between md:items-center md:flex-wrap"
	>
		<span className="text-m font-semibold text-secondar font-title">
			{indexer.name}
		</span>
		<div className="md:flex md:space-x-4 flex-col">
			{indexer.hot && indexer.hot.length > 0 ? (
				<>
					<ProcessorDetail
						label="hot block"
						value={indexer.hot[0].height}
						isBehind={isBehind}
						colorOnBehind="text-red-600"
						colorOtherwise="text-green-200"
						labelColor="text-orange-100"
						refetching={refetching}
					/>

					<ProcessorHashDetail
						hash={indexer.hot[0].hash}
						chainId={indexer.chainId}
					/>
				</>
			) : (
				<>
					<ProcessorDetail
						label="hot block"
						value={0}
						isBehind={true}
						colorOnBehind="text-red-600"
						colorOtherwise="text-green-200"
						labelColor="text-orange-100"
						refetching={refetching}
					/>

					<ProcessorHashDetail hash={"0xUh0h"} chainId={indexer.chainId} />
				</>
			)}

			{indexer.data && indexer.data.length > 0 && (
				<ProcessorDetail
					label="block height"
					value={indexer.data[0].height}
					isBehind={isBehind}
					colorOnBehind="text-red-600"
					colorOtherwise="text-gray-500"
					refetching={refetching}
				/>
			)}
		</div>
	</div>
);

export default Processor;
