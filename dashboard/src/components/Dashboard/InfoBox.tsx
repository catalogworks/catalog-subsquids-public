"use client";
import Marquee from "react-fast-marquee";
import useSquidProcessorStatus from "@/hooks/useSquidProcessorStatus";

const InfoBox = () => {
	const { data, isLoading, error } = useSquidProcessorStatus();

	return (
		<>
			<Marquee speed={50}>
				<div className="flex flex-row px-4">
					<p className="text-xs font-mono text-gray-500">system status:</p>
					<p className="text-xs ml-4 font-mono">
						{error ? "ERROR! ٩(´•⌢•｀ )۶⁼³₌₃" : "OPERATIONAL ヽ(•‿•)ノ"}
					</p>
				</div>
				<div className="flex flex-row">
					{data?.map((indexer, i) => {
						return (
							<div key={indexer.name}>
								<p className="text-xs font-mono text-gray-500">
									{i > 0 && i === data.length / 2 && "༼ つ ⚈⚬⚈ ༽つ"}[
									{indexer.name}:
									{indexer.hot.length > 0 ? indexer.hot[0].height : "N/A"}]
								</p>
							</div>
						);
					})}
				</div>
			</Marquee>
		</>
	);
};

export default InfoBox;
