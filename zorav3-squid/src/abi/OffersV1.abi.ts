export const ABI_JSON = [
    {
        "type": "constructor",
        "stateMutability": "undefined",
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "_erc20TransferHelper"
            },
            {
                "type": "address",
                "name": "_erc721TransferHelper"
            },
            {
                "type": "address",
                "name": "_royaltyEngine"
            },
            {
                "type": "address",
                "name": "_protocolFeeSettings"
            },
            {
                "type": "address",
                "name": "_wethAddress"
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "ExchangeExecuted",
        "inputs": [
            {
                "type": "address",
                "name": "userA",
                "indexed": true
            },
            {
                "type": "address",
                "name": "userB",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "a",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "tokenContract"
                    },
                    {
                        "type": "uint256",
                        "name": "tokenId"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            },
            {
                "type": "tuple",
                "name": "b",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "tokenContract"
                    },
                    {
                        "type": "uint256",
                        "name": "tokenId"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "OfferCanceled",
        "inputs": [
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "id",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "offer",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "maker"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "OfferCreated",
        "inputs": [
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "id",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "offer",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "maker"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "OfferFilled",
        "inputs": [
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "id",
                "indexed": true
            },
            {
                "type": "address",
                "name": "taker",
                "indexed": false
            },
            {
                "type": "address",
                "name": "finder",
                "indexed": false
            },
            {
                "type": "tuple",
                "name": "offer",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "maker"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "OfferUpdated",
        "inputs": [
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "id",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "offer",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "maker"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "amount"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "RoyaltyPayout",
        "inputs": [
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "recipient",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "amount",
                "indexed": false
            }
        ]
    },
    {
        "type": "function",
        "name": "_handleRoyaltyEnginePayout",
        "constant": false,
        "stateMutability": "payable",
        "payable": true,
        "inputs": [
            {
                "type": "address",
                "name": "_tokenContract"
            },
            {
                "type": "uint256",
                "name": "_tokenId"
            },
            {
                "type": "uint256",
                "name": "_amount"
            },
            {
                "type": "address",
                "name": "_payoutCurrency"
            }
        ],
        "outputs": [
            {
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "cancelOffer",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "_tokenContract"
            },
            {
                "type": "uint256",
                "name": "_tokenId"
            },
            {
                "type": "uint256",
                "name": "_offerId"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "createOffer",
        "constant": false,
        "stateMutability": "payable",
        "payable": true,
        "inputs": [
            {
                "type": "address",
                "name": "_tokenContract"
            },
            {
                "type": "uint256",
                "name": "_tokenId"
            },
            {
                "type": "address",
                "name": "_currency"
            },
            {
                "type": "uint256",
                "name": "_amount"
            },
            {
                "type": "uint16",
                "name": "_findersFeeBps"
            }
        ],
        "outputs": [
            {
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "erc20TransferHelper",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "address"
            }
        ]
    },
    {
        "type": "function",
        "name": "erc721TransferHelper",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "address"
            }
        ]
    },
    {
        "type": "function",
        "name": "fillOffer",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "_tokenContract"
            },
            {
                "type": "uint256",
                "name": "_tokenId"
            },
            {
                "type": "uint256",
                "name": "_offerId"
            },
            {
                "type": "address",
                "name": "_currency"
            },
            {
                "type": "uint256",
                "name": "_amount"
            },
            {
                "type": "address",
                "name": "_finder"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "name",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "string"
            }
        ]
    },
    {
        "type": "function",
        "name": "offerCount",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "offers",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "address"
            },
            {
                "type": "uint256"
            },
            {
                "type": "uint256"
            }
        ],
        "outputs": [
            {
                "type": "address",
                "name": "maker"
            },
            {
                "type": "address",
                "name": "currency"
            },
            {
                "type": "uint16",
                "name": "findersFeeBps"
            },
            {
                "type": "uint256",
                "name": "amount"
            }
        ]
    },
    {
        "type": "function",
        "name": "offersForNFT",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "address"
            },
            {
                "type": "uint256"
            },
            {
                "type": "uint256"
            }
        ],
        "outputs": [
            {
                "type": "uint256"
            }
        ]
    },
    {
        "type": "function",
        "name": "registrar",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "address"
            }
        ]
    },
    {
        "type": "function",
        "name": "setOfferAmount",
        "constant": false,
        "stateMutability": "payable",
        "payable": true,
        "inputs": [
            {
                "type": "address",
                "name": "_tokenContract"
            },
            {
                "type": "uint256",
                "name": "_tokenId"
            },
            {
                "type": "uint256",
                "name": "_offerId"
            },
            {
                "type": "address",
                "name": "_currency"
            },
            {
                "type": "uint256",
                "name": "_amount"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setRoyaltyEngineAddress",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "_royaltyEngine"
            }
        ],
        "outputs": []
    }
]
