import Image from "next/image";
import DateTime from "./DateTime";

export const Footer = () => {
	return (
		<>
			<div className="flex-grow" />
			<div className="fixed bottom-0 left-0 w-full max-h-24 bg-gradient-to-t from-secondary dark:from-black">
				<div className="flex items-center justify-between text-sm font-mono px-4 lg:px-4 h-full">
					<DateTime />
					<a
						className="flex items-center gap-2 pointer-events-none lg:pointer-events-auto font-mono text-xs mb-4"
						href="https://catalog.works"
						// biome-ignore lint/a11y/noBlankTarget: allowed for catalog domains
						target="_blank"
						rel="noopener"
					>
						<Image
							src="/logo.svg"
							alt="Catalog logo"
							className="dark"
							width={50}
							height={12}
							priority
						/>
					</a>
				</div>
			</div>
		</>
	);
};
