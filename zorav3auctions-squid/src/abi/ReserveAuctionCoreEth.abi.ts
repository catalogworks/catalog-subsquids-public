export const ABI_JSON = [
    {
        "type": "constructor",
        "stateMutability": "undefined",
        "payable": false,
        "inputs": [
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
                "name": "_weth"
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionBid",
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
                "type": "bool",
                "name": "firstBid",
                "indexed": false
            },
            {
                "type": "bool",
                "name": "extended",
                "indexed": false
            },
            {
                "type": "tuple",
                "name": "auction",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "uint96",
                        "name": "reservePrice"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "uint96",
                        "name": "highestBid"
                    },
                    {
                        "type": "address",
                        "name": "highestBidder"
                    },
                    {
                        "type": "uint32",
                        "name": "duration"
                    },
                    {
                        "type": "uint32",
                        "name": "startTime"
                    },
                    {
                        "type": "uint32",
                        "name": "firstBidTime"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionCanceled",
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
                "name": "auction",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "uint96",
                        "name": "reservePrice"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "uint96",
                        "name": "highestBid"
                    },
                    {
                        "type": "address",
                        "name": "highestBidder"
                    },
                    {
                        "type": "uint32",
                        "name": "duration"
                    },
                    {
                        "type": "uint32",
                        "name": "startTime"
                    },
                    {
                        "type": "uint32",
                        "name": "firstBidTime"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionCreated",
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
                "name": "auction",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "uint96",
                        "name": "reservePrice"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "uint96",
                        "name": "highestBid"
                    },
                    {
                        "type": "address",
                        "name": "highestBidder"
                    },
                    {
                        "type": "uint32",
                        "name": "duration"
                    },
                    {
                        "type": "uint32",
                        "name": "startTime"
                    },
                    {
                        "type": "uint32",
                        "name": "firstBidTime"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionEnded",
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
                "name": "auction",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "uint96",
                        "name": "reservePrice"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "uint96",
                        "name": "highestBid"
                    },
                    {
                        "type": "address",
                        "name": "highestBidder"
                    },
                    {
                        "type": "uint32",
                        "name": "duration"
                    },
                    {
                        "type": "uint32",
                        "name": "startTime"
                    },
                    {
                        "type": "uint32",
                        "name": "firstBidTime"
                    }
                ]
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionReservePriceUpdated",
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
                "name": "auction",
                "indexed": false,
                "components": [
                    {
                        "type": "address",
                        "name": "seller"
                    },
                    {
                        "type": "uint96",
                        "name": "reservePrice"
                    },
                    {
                        "type": "address",
                        "name": "sellerFundsRecipient"
                    },
                    {
                        "type": "uint96",
                        "name": "highestBid"
                    },
                    {
                        "type": "address",
                        "name": "highestBidder"
                    },
                    {
                        "type": "uint32",
                        "name": "duration"
                    },
                    {
                        "type": "uint32",
                        "name": "startTime"
                    },
                    {
                        "type": "uint32",
                        "name": "firstBidTime"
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
                "indexed": false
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
        "name": "auctionForNFT",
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
                "type": "uint96",
                "name": "reservePrice"
            },
            {
                "type": "address",
                "name": "sellerFundsRecipient"
            },
            {
                "type": "uint96",
                "name": "highestBid"
            },
            {
                "type": "address",
                "name": "highestBidder"
            },
            {
                "type": "uint32",
                "name": "duration"
            },
            {
                "type": "uint32",
                "name": "startTime"
            },
            {
                "type": "uint32",
                "name": "firstBidTime"
            }
        ]
    },
    {
        "type": "function",
        "name": "cancelAuction",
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
        "name": "createAuction",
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
                "name": "_duration"
            },
            {
                "type": "uint256",
                "name": "_reservePrice"
            },
            {
                "type": "address",
                "name": "_sellerFundsRecipient"
            },
            {
                "type": "uint256",
                "name": "_startTime"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "createBid",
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
            }
        ],
        "outputs": []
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
        "name": "setAuctionReservePrice",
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
                "name": "_reservePrice"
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
    },
    {
        "type": "function",
        "name": "settleAuction",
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
        "name": "supportsInterface",
        "constant": true,
        "stateMutability": "pure",
        "payable": false,
        "inputs": [
            {
                "type": "bytes4",
                "name": "_interfaceId"
            }
        ],
        "outputs": [
            {
                "type": "bool"
            }
        ]
    }
]
