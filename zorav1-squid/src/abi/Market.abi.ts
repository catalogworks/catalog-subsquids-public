export const ABI_JSON = [
    {
        "type": "constructor",
        "stateMutability": "undefined",
        "payable": false,
        "inputs": []
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AskCreated",
        "inputs": [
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
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AskRemoved",
        "inputs": [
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
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "BidCreated",
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "bid",
                "indexed": false,
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "BidFinalized",
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "bid",
                "indexed": false,
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "BidRemoved",
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "bid",
                "indexed": false,
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "BidShareUpdated",
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "tuple",
                "name": "bidShares",
                "indexed": false,
                "components": [
                    {
                        "type": "tuple",
                        "name": "prevOwner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "creator",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "owner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "function",
        "name": "acceptBid",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "tuple",
                "name": "expectedBid",
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "bidForTokenBidder",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "address",
                "name": "bidder"
            }
        ],
        "outputs": [
            {
                "type": "tuple",
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "function",
        "name": "bidSharesForToken",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            }
        ],
        "outputs": [
            {
                "type": "tuple",
                "components": [
                    {
                        "type": "tuple",
                        "name": "prevOwner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "creator",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "owner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "type": "function",
        "name": "configure",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "mediaContractAddress"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "currentAskForToken",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            }
        ],
        "outputs": [
            {
                "type": "tuple",
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    }
                ]
            }
        ]
    },
    {
        "type": "function",
        "name": "isValidBid",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "uint256",
                "name": "bidAmount"
            }
        ],
        "outputs": [
            {
                "type": "bool"
            }
        ]
    },
    {
        "type": "function",
        "name": "isValidBidShares",
        "constant": true,
        "stateMutability": "pure",
        "payable": false,
        "inputs": [
            {
                "type": "tuple",
                "name": "bidShares",
                "components": [
                    {
                        "type": "tuple",
                        "name": "prevOwner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "creator",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "owner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": [
            {
                "type": "bool"
            }
        ]
    },
    {
        "type": "function",
        "name": "mediaContract",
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
        "name": "removeAsk",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "removeBid",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "address",
                "name": "bidder"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setAsk",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "tuple",
                "name": "ask",
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    }
                ]
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setBid",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "tuple",
                "name": "bid",
                "components": [
                    {
                        "type": "uint256",
                        "name": "amount"
                    },
                    {
                        "type": "address",
                        "name": "currency"
                    },
                    {
                        "type": "address",
                        "name": "bidder"
                    },
                    {
                        "type": "address",
                        "name": "recipient"
                    },
                    {
                        "type": "tuple",
                        "name": "sellOnShare",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            },
            {
                "type": "address",
                "name": "spender"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setBidShares",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "tuple",
                "name": "bidShares",
                "components": [
                    {
                        "type": "tuple",
                        "name": "prevOwner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "creator",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    },
                    {
                        "type": "tuple",
                        "name": "owner",
                        "components": [
                            {
                                "type": "uint256",
                                "name": "value"
                            }
                        ]
                    }
                ]
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "splitShare",
        "constant": true,
        "stateMutability": "pure",
        "payable": false,
        "inputs": [
            {
                "type": "tuple",
                "name": "sharePercentage",
                "components": [
                    {
                        "type": "uint256",
                        "name": "value"
                    }
                ]
            },
            {
                "type": "uint256",
                "name": "amount"
            }
        ],
        "outputs": [
            {
                "type": "uint256"
            }
        ]
    }
]
