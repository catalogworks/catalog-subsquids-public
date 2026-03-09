export const catalogReleaseFactoryContractViemABI = [
	{
		type: "constructor",
		inputs: [
			{
				name: "_cr155Implementation",
				type: "address",
				internalType: "address",
			},
			{
				name: "_usdFixedPriceController",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "UPGRADE_INTERFACE_VERSION",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "string",
				internalType: "string",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "cr1155Implementation",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "deployReleaseContractWithCalls",
		inputs: [
			{
				name: "_artist",
				type: "address",
				internalType: "address",
			},
			{
				name: "_operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "_contractURI",
				type: "string",
				internalType: "string",
			},
			{
				name: "_name",
				type: "string",
				internalType: "string",
			},
			{
				name: "_calls",
				type: "bytes[]",
				internalType: "bytes[]",
			},
		],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "deployReleaseContractWithCallsDeterministic",
		inputs: [
			{
				name: "_artist",
				type: "address",
				internalType: "address",
			},
			{
				name: "_operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "_contractURI",
				type: "string",
				internalType: "string",
			},
			{
				name: "_name",
				type: "string",
				internalType: "string",
			},
			{
				name: "_data",
				type: "bytes",
				internalType: "bytes",
			},
			{
				name: "_signature",
				type: "bytes",
				internalType: "bytes",
			},
			{
				name: "_calls",
				type: "bytes[]",
				internalType: "bytes[]",
			},
		],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "deployReleaseContractWithCallsDeterministic",
		inputs: [
			{
				name: "_artist",
				type: "address",
				internalType: "address",
			},
			{
				name: "_operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "_contractURI",
				type: "string",
				internalType: "string",
			},
			{
				name: "_name",
				type: "string",
				internalType: "string",
			},
			{
				name: "_calls",
				type: "bytes[]",
				internalType: "bytes[]",
			},
		],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "getDeterministicCRAddress",
		inputs: [
			{
				name: "_sender",
				type: "address",
				internalType: "address",
			},
			{
				name: "_creator",
				type: "address",
				internalType: "address",
			},
			{
				name: "_operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "_contractURI",
				type: "string",
				internalType: "string",
			},
			{
				name: "_name",
				type: "string",
				internalType: "string",
			},
		],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "initialize",
		inputs: [
			{
				name: "_owner",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "owner",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "proxiableUUID",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "renounceOwnership",
		inputs: [],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "transferOwnership",
		inputs: [
			{
				name: "newOwner",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "upgradeToAndCall",
		inputs: [
			{
				name: "newImplementation",
				type: "address",
				internalType: "address",
			},
			{
				name: "data",
				type: "bytes",
				internalType: "bytes",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "usdcFixedPriceController",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "view",
	},
	{
		type: "event",
		name: "CRContractCreated",
		inputs: [
			{
				name: "_contractAddress",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "_creator",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "Initialized",
		inputs: [
			{
				name: "version",
				type: "uint64",
				indexed: false,
				internalType: "uint64",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "OwnershipTransferred",
		inputs: [
			{
				name: "previousOwner",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "newOwner",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "Upgraded",
		inputs: [
			{
				name: "implementation",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "error",
		name: "AddressEmptyCode",
		inputs: [
			{
				name: "target",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1967InvalidImplementation",
		inputs: [
			{
				name: "implementation",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1967NonPayable",
		inputs: [],
	},
	{
		type: "error",
		name: "FailedInnerCall",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidInitialization",
		inputs: [],
	},
	{
		type: "error",
		name: "NotInitializing",
		inputs: [],
	},
	{
		type: "error",
		name: "OwnableInvalidOwner",
		inputs: [
			{
				name: "owner",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "OwnableUnauthorizedAccount",
		inputs: [
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "UUPSUnauthorizedCallContext",
		inputs: [],
	},
	{
		type: "error",
		name: "UUPSUnsupportedProxiableUUID",
		inputs: [
			{
				name: "slot",
				type: "bytes32",
				internalType: "bytes32",
			},
		],
	},
] as const;
