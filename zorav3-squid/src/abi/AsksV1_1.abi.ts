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
        "name": "AskCanceled",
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
                "type": "tuple",
                "name": "ask",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "address",
                        "name": "askCurrency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "askPrice"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AskCreated",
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
                "type": "tuple",
                "name": "ask",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "address",
                        "name": "askCurrency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "askPrice"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AskFilled",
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
                "name": "buyer",
                "indexed": true
            },
            {
                "type": "address",
                "name": "finder",
                "indexed": false
            },
            {
                "type": "tuple",
                "name": "ask",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "address",
                        "name": "askCurrency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "askPrice"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AskPriceUpdated",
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
                "type": "tuple",
                "name": "ask",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "address",
                        "name": "askCurrency"
                    },
                    {
                        "type": "uint16",
                        "name": "findersFeeBps"
                    },
                    {
                        "type": "uint256",
                        "name": "askPrice"
                    }
                ]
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
        "name": "askForNFT",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "address"
            },
            {
                "type": "uint256"
            }
        ],
        "outputs": [
            {
                "type": "address",
                "name": "seller"
            },
            {
                "type": "address",
                "name": "sellerFundsRecipient"
            },
            {
                "type": "address",
                "name": "askCurrency"
            },
            {
                "type": "uint16",
                "name": "findersFeeBps"
            },
            {
                "type": "uint256",
                "name": "askPrice"
            }
        ]
    },
    {
        "type": "function",
        "name": "cancelAsk",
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
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "createAsk",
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
                "name": "_askPrice"
            },
            {
                "type": "address",
                "name": "_askCurrency"
            },
            {
                "type": "address",
                "name": "_sellerFundsRecipient"
            },
            {
                "type": "uint16",
                "name": "_findersFeeBps"
            }
        ],
        "outputs": []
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
        "name": "fillAsk",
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
                "name": "_fillCurrency"
            },
            {
                "type": "uint256",
                "name": "_fillAmount"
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
        "name": "setAskPrice",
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
                "name": "_askPrice"
            },
            {
                "type": "address",
                "name": "_askCurrency"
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
