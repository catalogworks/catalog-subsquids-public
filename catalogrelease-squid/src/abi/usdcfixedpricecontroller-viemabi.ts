export const USDCFixedPriceControllerContractViemABI = [
	{
		type: "constructor",
		inputs: [
			{
				name: "protocolFeeRecipient",
				type: "address",
				internalType: "address",
			},
			{
				name: "usdcAddress",
				type: "address",
				internalType: "address",
			},
			{
				name: "_owner",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "PROTOCOL_FEE_PERCENTAGE",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint16",
				internalType: "uint16",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "REFERRAL_REWARD_BPS",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "uint96",
				internalType: "uint96",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "acceptOwnership",
		inputs: [],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "approveContract",
		inputs: [
			{
				name: "contractAddress",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "approvedContracts",
		inputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "enableReferralRewards",
		inputs: [
			{
				name: "enabled",
				type: "bool",
				internalType: "bool",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "factoryContract",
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
		name: "getAlbumMintConfiguration",
		inputs: [
			{
				name: "_contract",
				type: "address",
				internalType: "address",
			},
			{
				name: "_albumId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [
			{
				name: "",
				type: "tuple",
				internalType: "struct ICRMintController.AlbumMintConfiguration",
				components: [
					{
						name: "albumPrice",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
					{
						name: "tokenIds",
						type: "uint256[]",
						internalType: "uint256[]",
					},
				],
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "getAlbumMintPrice",
		inputs: [
			{
				name: "_contract",
				type: "address",
				internalType: "address",
			},
			{
				name: "_albumId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "getMintCurrency",
		inputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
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
		name: "getTokenMintConfiguration",
		inputs: [
			{
				name: "_contract",
				type: "address",
				internalType: "address",
			},
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [
			{
				name: "",
				type: "tuple",
				internalType: "struct ICRMintController.MintConfiguration",
				components: [
					{
						name: "pricePerToken",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
				],
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "getTokenMintPrice",
		inputs: [
			{
				name: "_contract",
				type: "address",
				internalType: "address",
			},
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "handleAlbumPurchase",
		inputs: [
			{
				name: "buyer",
				type: "address",
				internalType: "address",
			},
			{
				name: "recipient",
				type: "address",
				internalType: "address",
			},
			{
				name: "ref0",
				type: "address",
				internalType: "address",
			},
			{
				name: "ref1",
				type: "address",
				internalType: "address",
			},
			{
				name: "albumId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "value",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "handlePurchase",
		inputs: [
			{
				name: "buyer",
				type: "address",
				internalType: "address",
			},
			{
				name: "recipient",
				type: "address",
				internalType: "address",
			},
			{
				name: "ref0",
				type: "address",
				internalType: "address",
			},
			{
				name: "ref1",
				type: "address",
				internalType: "address",
			},
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "amount",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "value",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "isReferralRewardEnabled",
		inputs: [
			{
				name: "_contract",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "isReferralRewardEnabled",
		inputs: [],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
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
		name: "pendingOwner",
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
		name: "referralRewardEnabled",
		inputs: [
			{
				name: "",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [
			{
				name: "",
				type: "bool",
				internalType: "bool",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "removeAlbumMintConfiguration",
		inputs: [
			{
				name: "albumId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "removeTokenMintConfiguration",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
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
		name: "revokeContract",
		inputs: [
			{
				name: "contractAddress",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setAlbumFundsRecipient",
		inputs: [
			{
				name: "albumId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "fundsRecipient",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setAlbumMintConfiguration",
		inputs: [
			{
				name: "configuration",
				type: "tuple",
				internalType: "struct ICRMintController.AlbumMintConfiguration",
				components: [
					{
						name: "albumPrice",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
					{
						name: "tokenIds",
						type: "uint256[]",
						internalType: "uint256[]",
					},
				],
			},
		],
		outputs: [
			{
				name: "albumId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setFactoryContract",
		inputs: [
			{
				name: "_factoryContract",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setProtocolFeePercentage",
		inputs: [
			{
				name: "_protocolFeePercentage",
				type: "uint16",
				internalType: "uint16",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setReferralRewardBPS",
		inputs: [
			{
				name: "referralRewardBPS",
				type: "uint96",
				internalType: "uint96",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setTokenFundsRecipient",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "fundsRecipient",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setTokenMintConfiguration",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "configuration",
				type: "tuple",
				internalType: "struct ICRMintController.MintConfiguration",
				components: [
					{
						name: "pricePerToken",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
				],
			},
		],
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
		type: "event",
		name: "AlbumMintConfigurationUpdated",
		inputs: [
			{
				name: "releaseContract",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "albumId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "configuration",
				type: "tuple",
				indexed: false,
				internalType: "struct ICRMintController.AlbumMintConfiguration",
				components: [
					{
						name: "albumPrice",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
					{
						name: "tokenIds",
						type: "uint256[]",
						internalType: "uint256[]",
					},
				],
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "MintConfigurationUpdated",
		inputs: [
			{
				name: "releaseContract",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "configuration",
				type: "tuple",
				indexed: false,
				internalType: "struct ICRMintController.MintConfiguration",
				components: [
					{
						name: "pricePerToken",
						type: "uint96",
						internalType: "uint96",
					},
					{
						name: "fundsRecipient",
						type: "address",
						internalType: "address",
					},
				],
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "OwnershipTransferStarted",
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
		name: "ProtocolFeePercentageUpdated",
		inputs: [
			{
				name: "protocolFeePercentage",
				type: "uint96",
				indexed: true,
				internalType: "uint96",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "ReferralRewardBPSUpdated",
		inputs: [
			{
				name: "referralRewardBPS",
				type: "uint96",
				indexed: true,
				internalType: "uint96",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "ReferralRewardToggled",
		inputs: [
			{
				name: "releaseContract",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "enabled",
				type: "bool",
				indexed: false,
				internalType: "bool",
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
		name: "AddressInsufficientBalance",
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
		name: "AlbumDoesNotExist",
		inputs: [
			{
				name: "albumId",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "FailedInnerCall",
		inputs: [],
	},
	{
		type: "error",
		name: "InsufficientFunds",
		inputs: [
			{
				name: "value",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "InvalidFundsRecipient",
		inputs: [
			{
				name: "recipient",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "InvalidPercentage",
		inputs: [
			{
				name: "percentage",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "InvalidRecipient",
		inputs: [
			{
				name: "recipient",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "InvalidReferralRecipient",
		inputs: [
			{
				name: "ref",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "NonApprovedContract",
		inputs: [
			{
				name: "contractAddress",
				type: "address",
				internalType: "address",
			},
		],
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
		name: "SafeERC20FailedOperation",
		inputs: [
			{
				name: "token",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "TokenDoesNotExist",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
] as const;
