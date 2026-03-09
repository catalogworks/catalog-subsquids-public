import { createPublicClient, http } from "viem";
import { mainnet, baseSepolia, base } from "viem/chains";

export const viemClientEthMainnet = createPublicClient({
	chain: mainnet,
	transport: http(),
});

export const viemClientBaseSepolia = createPublicClient({
	chain: baseSepolia,
	transport: http(),
});

export const viemClientBaseMainnet = createPublicClient({
	chain: base,
	transport: http(),
});
