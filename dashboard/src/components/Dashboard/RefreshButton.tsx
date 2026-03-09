"use client";
import useIndexerProcessors from "@/hooks/useSquidProcessorStatus";

export const RefreshButton = () => {
	const { refetch } = useIndexerProcessors();
	return (
		<div className="indexer-processors flex justify-end mr-4 pb-8">
			<button
				className="hover:bg-secondary hover:text-background text-secondary border-secondary hover:border-background border text-sm py-2 px-2 mt-4  font-title"
				onClick={() => refetch()}
				type="button"
			>
				refresh
			</button>
		</div>
	);
};
