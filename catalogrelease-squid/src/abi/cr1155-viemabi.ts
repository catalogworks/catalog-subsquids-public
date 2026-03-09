export const catalogReleaseContractViemABI = [
	{
		type: "constructor",
		inputs: [
			{
				name: "_mintController",
				type: "address",
				internalType: "address",
			},
			{
				name: "_upgradeController",
				type: "address",
				internalType: "address",
			},
			{
				name: "_catalogAdmin",
				type: "address",
				internalType: "address",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "AUTH_SCOPE_ARTIST",
		inputs: [],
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
		name: "AUTH_SCOPE_MANAGER",
		inputs: [],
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
		name: "AUTH_SCOPE_OWNER",
		inputs: [],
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
		name: "CONTRACT_BASE_ID",
		inputs: [],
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
		name: "MINT_CONTROLLER_CONTRACT",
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
		name: "acceptOwnership",
		inputs: [],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "albumMintConfiguration",
		inputs: [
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
		name: "albumPrice",
		inputs: [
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
		name: "balanceOf",
		inputs: [
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
			{
				name: "id",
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
		name: "balanceOfBatch",
		inputs: [
			{
				name: "accounts",
				type: "address[]",
				internalType: "address[]",
			},
			{
				name: "ids",
				type: "uint256[]",
				internalType: "uint256[]",
			},
		],
		outputs: [
			{
				name: "",
				type: "uint256[]",
				internalType: "uint256[]",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "contractMetadata",
		inputs: [],
		outputs: [
			{
				name: "name",
				type: "string",
				internalType: "string",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "contractPermissions",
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
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "contractURI",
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
		name: "eip712Domain",
		inputs: [],
		outputs: [
			{
				name: "fields",
				type: "bytes1",
				internalType: "bytes1",
			},
			{
				name: "name",
				type: "string",
				internalType: "string",
			},
			{
				name: "version",
				type: "string",
				internalType: "string",
			},
			{
				name: "chainId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "verifyingContract",
				type: "address",
				internalType: "address",
			},
			{
				name: "salt",
				type: "bytes32",
				internalType: "bytes32",
			},
			{
				name: "extensions",
				type: "uint256[]",
				internalType: "uint256[]",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "getDomainSeparator",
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
		name: "hasContractAuthScope",
		inputs: [
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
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
		name: "hasTokenAuthScope",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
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
		name: "implementation",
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
		name: "initialize",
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
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "initialize",
		inputs: [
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
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "isApprovedForAll",
		inputs: [
			{
				name: "account",
				type: "address",
				internalType: "address",
			},
			{
				name: "operator",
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
		name: "lzPurchaseTokenWithValue",
		inputs: [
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
				name: "_recipient",
				type: "address",
				internalType: "address",
			},
			{
				name: "_amount",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_value",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_ref0",
				type: "address",
				internalType: "address",
			},
			{
				name: "_ref1",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "mintTokenAdmin",
		inputs: [
			{
				name: "_to",
				type: "address",
				internalType: "address",
			},
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_amount",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_data",
				type: "bytes",
				internalType: "bytes",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "mintTokenAdmin",
		inputs: [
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
				name: "_signer",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "multicall",
		inputs: [
			{
				name: "data",
				type: "bytes[]",
				internalType: "bytes[]",
			},
		],
		outputs: [
			{
				name: "results",
				type: "bytes[]",
				internalType: "bytes[]",
			},
		],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "name",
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
		name: "purchaseAlbumWithValue",
		inputs: [
			{
				name: "_to",
				type: "address",
				internalType: "address",
			},
			{
				name: "_albumId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_value",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_ref0",
				type: "address",
				internalType: "address",
			},
			{
				name: "_ref1",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "purchaseTokenWithValue",
		inputs: [
			{
				name: "_to",
				type: "address",
				internalType: "address",
			},
			{
				name: "_tokenid",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_amount",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_value",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_ref0",
				type: "address",
				internalType: "address",
			},
			{
				name: "_ref1",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "referralReward",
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
		name: "removeContractAuthScope",
		inputs: [
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "removeSingleContractAuthScope",
		inputs: [
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "removeSingleTokenAuthScope",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "removeTokenAuthScope",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_user",
				type: "address",
				internalType: "address",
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
		name: "royaltyInfo",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_salePrice",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [
			{
				name: "receiver",
				type: "address",
				internalType: "address",
			},
			{
				name: "royaltyAmount",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "safeBatchTransferFrom",
		inputs: [
			{
				name: "from",
				type: "address",
				internalType: "address",
			},
			{
				name: "to",
				type: "address",
				internalType: "address",
			},
			{
				name: "ids",
				type: "uint256[]",
				internalType: "uint256[]",
			},
			{
				name: "values",
				type: "uint256[]",
				internalType: "uint256[]",
			},
			{
				name: "data",
				type: "bytes",
				internalType: "bytes",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "safeTransferFrom",
		inputs: [
			{
				name: "from",
				type: "address",
				internalType: "address",
			},
			{
				name: "to",
				type: "address",
				internalType: "address",
			},
			{
				name: "id",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "value",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "data",
				type: "bytes",
				internalType: "bytes",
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
				name: "_signer",
				type: "address",
				internalType: "address",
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
		name: "setAlbumMintConfiguration",
		inputs: [
			{
				name: "_config",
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
		name: "setApprovalForAll",
		inputs: [
			{
				name: "operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "approved",
				type: "bool",
				internalType: "bool",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setContractAuthScope",
		inputs: [
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setReferralReward",
		inputs: [
			{
				name: "_enabled",
				type: "bool",
				internalType: "bool",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setReferralReward",
		inputs: [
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
				name: "_signer",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setTokenAuthScope",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
			{
				name: "_authScope",
				type: "uint256",
				internalType: "uint256",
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
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_config",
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
		name: "setTokenMintConfiguration",
		inputs: [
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
				name: "_signer",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "setupToken",
		inputs: [
			{
				name: "_input",
				type: "tuple",
				internalType: "struct ICR1155Types.InputTokenConfig",
				components: [
					{
						name: "artist",
						type: "address",
						internalType: "address",
					},
					{
						name: "artistPayoutAddress",
						type: "address",
						internalType: "address",
					},
					{
						name: "contentHash",
						type: "bytes32",
						internalType: "bytes32",
					},
					{
						name: "uri",
						type: "string",
						internalType: "string",
					},
					{
						name: "tokenPrice",
						type: "uint256",
						internalType: "uint256",
					},
				],
			},
		],
		outputs: [
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
		stateMutability: "payable",
	},
	{
		type: "function",
		name: "supportsInterface",
		inputs: [
			{
				name: "interfaceId",
				type: "bytes4",
				internalType: "bytes4",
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
		name: "tokenCount",
		inputs: [],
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
		name: "tokenInfo",
		inputs: [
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
				internalType: "struct ICR1155Types.TokenData",
				components: [
					{
						name: "artist",
						type: "address",
						internalType: "address",
					},
					{
						name: "contentHash",
						type: "bytes32",
						internalType: "bytes32",
					},
					{
						name: "uri",
						type: "tuple",
						internalType: "struct URILib.URI",
						components: [
							{
								name: "arweaveURI",
								type: "bytes32",
								internalType: "bytes32",
							},
							{
								name: "normal",
								type: "string",
								internalType: "string",
							},
						],
					},
				],
			},
		],
		stateMutability: "view",
	},
	{
		type: "function",
		name: "tokenMintConfiguration",
		inputs: [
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
		name: "tokenPermissions",
		inputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "",
				type: "address",
				internalType: "address",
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
		name: "tokenPrice",
		inputs: [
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
		name: "updateContractURI",
		inputs: [
			{
				name: "_uri",
				type: "string",
				internalType: "string",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "updatePayoutAddressForTokenOrAlbum",
		inputs: [
			{
				name: "_id",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_newPayoutAddress",
				type: "address",
				internalType: "address",
			},
			{
				name: "_isAlbum",
				type: "bool",
				internalType: "bool",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "updatePayoutAddressForTokenOrAlbum",
		inputs: [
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
				name: "_signer",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "updateTokenURI",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "_uri",
				type: "string",
				internalType: "string",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "function",
		name: "updateTokenURI",
		inputs: [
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
				name: "_signer",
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
		name: "uri",
		inputs: [
			{
				name: "_id",
				type: "uint256",
				internalType: "uint256",
			},
		],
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
		name: "withdraw",
		inputs: [
			{
				name: "_token",
				type: "address",
				internalType: "address",
			},
			{
				name: "_recipient",
				type: "address",
				internalType: "address",
			},
		],
		outputs: [],
		stateMutability: "nonpayable",
	},
	{
		type: "event",
		name: "AlbumPurchased",
		inputs: [
			{
				name: "albumId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "buyer",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "referrer0",
				type: "address",
				indexed: false,
				internalType: "address",
			},
			{
				name: "referrer1",
				type: "address",
				indexed: false,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "ApprovalForAll",
		inputs: [
			{
				name: "account",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "operator",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "approved",
				type: "bool",
				indexed: false,
				internalType: "bool",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "ContractPermissionsUpdated",
		inputs: [
			{
				name: "user",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "authScope",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "CreatorAttribution",
		inputs: [
			{
				name: "structHash",
				type: "bytes32",
				indexed: false,
				internalType: "bytes32",
			},
			{
				name: "domainName",
				type: "string",
				indexed: false,
				internalType: "string",
			},
			{
				name: "version",
				type: "string",
				indexed: false,
				internalType: "string",
			},
			{
				name: "creator",
				type: "address",
				indexed: false,
				internalType: "address",
			},
			{
				name: "signature",
				type: "bytes",
				indexed: false,
				internalType: "bytes",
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
		name: "TokenCreated",
		inputs: [
			{
				name: "_tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "_contract",
				type: "address",
				indexed: false,
				internalType: "address",
			},
			{
				name: "_artist",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "_uri",
				type: "string",
				indexed: false,
				internalType: "string",
			},
			{
				name: "_contentHash",
				type: "bytes32",
				indexed: true,
				internalType: "bytes32",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TokenMinted",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "artist",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "amount",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TokenPayoutAddressUpdated",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "payoutAddress",
				type: "address",
				indexed: true,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TokenPermissionsUpdated",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "user",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "authScope",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TokenPurchased",
		inputs: [
			{
				name: "tokenId",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "amount",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
			},
			{
				name: "buyer",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "referrer0",
				type: "address",
				indexed: false,
				internalType: "address",
			},
			{
				name: "referrer1",
				type: "address",
				indexed: false,
				internalType: "address",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TransferBatch",
		inputs: [
			{
				name: "operator",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "from",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "to",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "ids",
				type: "uint256[]",
				indexed: false,
				internalType: "uint256[]",
			},
			{
				name: "values",
				type: "uint256[]",
				indexed: false,
				internalType: "uint256[]",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "TransferSingle",
		inputs: [
			{
				name: "operator",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "from",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "to",
				type: "address",
				indexed: true,
				internalType: "address",
			},
			{
				name: "id",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
			{
				name: "value",
				type: "uint256",
				indexed: false,
				internalType: "uint256",
			},
		],
		anonymous: false,
	},
	{
		type: "event",
		name: "URI",
		inputs: [
			{
				name: "value",
				type: "string",
				indexed: false,
				internalType: "string",
			},
			{
				name: "id",
				type: "uint256",
				indexed: true,
				internalType: "uint256",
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
		name: "ERC1155InsufficientBalance",
		inputs: [
			{
				name: "sender",
				type: "address",
				internalType: "address",
			},
			{
				name: "balance",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "needed",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "tokenId",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155InvalidApprover",
		inputs: [
			{
				name: "approver",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155InvalidArrayLength",
		inputs: [
			{
				name: "idsLength",
				type: "uint256",
				internalType: "uint256",
			},
			{
				name: "valuesLength",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155InvalidOperator",
		inputs: [
			{
				name: "operator",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155InvalidReceiver",
		inputs: [
			{
				name: "receiver",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155InvalidSender",
		inputs: [
			{
				name: "sender",
				type: "address",
				internalType: "address",
			},
		],
	},
	{
		type: "error",
		name: "ERC1155MissingApprovalForAll",
		inputs: [
			{
				name: "operator",
				type: "address",
				internalType: "address",
			},
			{
				name: "owner",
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
		name: "InvalidAddress",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidAlbumLength",
		inputs: [
			{
				name: "",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "InvalidInitialization",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidNonce",
		inputs: [
			{
				name: "nonce",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "InvalidScope",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidSignature",
		inputs: [],
	},
	{
		type: "error",
		name: "InvalidTokenId",
		inputs: [],
	},
	{
		type: "error",
		name: "NonPermitted",
		inputs: [
			{
				name: "_user",
				type: "address",
				internalType: "address",
			},
		],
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
		name: "PaymentFailed",
		inputs: [
			{
				name: "recipient",
				type: "address",
				internalType: "address",
			},
			{
				name: "amount",
				type: "uint256",
				internalType: "uint256",
			},
		],
	},
	{
		type: "error",
		name: "ReentrancyGuardReentrantCall",
		inputs: [],
	},
	{
		type: "error",
		name: "TokenAlreadyExists",
		inputs: [],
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
