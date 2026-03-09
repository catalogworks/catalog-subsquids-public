export const ABI_JSON = [
    {
        "type": "constructor",
        "stateMutability": "undefined",
        "payable": false,
        "inputs": [
            {
                "type": "address",
                "name": "_zora"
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
        "name": "AuctionApprovalUpdated",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "bool",
                "name": "approved",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionBid",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "address",
                "name": "sender",
                "indexed": false
            },
            {
                "type": "uint256",
                "name": "value",
                "indexed": false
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
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionCanceled",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenOwner",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionCreated",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "duration",
                "indexed": false
            },
            {
                "type": "uint256",
                "name": "reservePrice",
                "indexed": false
            },
            {
                "type": "address",
                "name": "tokenOwner",
                "indexed": false
            },
            {
                "type": "address",
                "name": "curator",
                "indexed": false
            },
            {
                "type": "uint8",
                "name": "curatorFeePercentage",
                "indexed": false
            },
            {
                "type": "address",
                "name": "auctionCurrency",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionDurationExtended",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "duration",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionEnded",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenOwner",
                "indexed": false
            },
            {
                "type": "address",
                "name": "curator",
                "indexed": false
            },
            {
                "type": "address",
                "name": "winner",
                "indexed": false
            },
            {
                "type": "uint256",
                "name": "amount",
                "indexed": false
            },
            {
                "type": "uint256",
                "name": "curatorFee",
                "indexed": false
            },
            {
                "type": "address",
                "name": "auctionCurrency",
                "indexed": false
            }
        ]
    },
    {
        "type": "event",
        "anonymous": false,
        "name": "AuctionReservePriceUpdated",
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "tokenId",
                "indexed": true
            },
            {
                "type": "address",
                "name": "tokenContract",
                "indexed": true
            },
            {
                "type": "uint256",
                "name": "reservePrice",
                "indexed": false
            }
        ]
    },
    {
        "type": "fallback",
        "stateMutability": "payable"
    },
    {
        "type": "function",
        "name": "auctions",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [
            {
                "type": "uint256"
            }
        ],
        "outputs": [
            {
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "address",
                "name": "tokenContract"
            },
            {
                "type": "bool",
                "name": "approved"
            },
            {
                "type": "uint256",
                "name": "amount"
            },
            {
                "type": "uint256",
                "name": "duration"
            },
            {
                "type": "uint256",
                "name": "firstBidTime"
            },
            {
                "type": "uint256",
                "name": "reservePrice"
            },
            {
                "type": "uint8",
                "name": "curatorFeePercentage"
            },
            {
                "type": "address",
                "name": "tokenOwner"
            },
            {
                "type": "address",
                "name": "bidder"
            },
            {
                "type": "address",
                "name": "curator"
            },
            {
                "type": "address",
                "name": "auctionCurrency"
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
                "type": "uint256",
                "name": "auctionId"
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
                "type": "uint256",
                "name": "tokenId"
            },
            {
                "type": "address",
                "name": "tokenContract"
            },
            {
                "type": "uint256",
                "name": "duration"
            },
            {
                "type": "uint256",
                "name": "reservePrice"
            },
            {
                "type": "address",
                "name": "curator"
            },
            {
                "type": "uint8",
                "name": "curatorFeePercentage"
            },
            {
                "type": "address",
                "name": "auctionCurrency"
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
        "name": "createBid",
        "constant": false,
        "stateMutability": "payable",
        "payable": true,
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId"
            },
            {
                "type": "uint256",
                "name": "amount"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "endAuction",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "minBidIncrementPercentage",
        "constant": true,
        "stateMutability": "view",
        "payable": false,
        "inputs": [],
        "outputs": [
            {
                "type": "uint8"
            }
        ]
    },
    {
        "type": "function",
        "name": "setAuctionApproval",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId"
            },
            {
                "type": "bool",
                "name": "approved"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "setAuctionReservePrice",
        "constant": false,
        "payable": false,
        "inputs": [
            {
                "type": "uint256",
                "name": "auctionId"
            },
            {
                "type": "uint256",
                "name": "reservePrice"
            }
        ],
        "outputs": []
    },
    {
        "type": "function",
        "name": "timeBuffer",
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
        "name": "wethAddress",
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
        "name": "zora",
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
        "type": "receive",
        "stateMutability": "payable"
    }
]
