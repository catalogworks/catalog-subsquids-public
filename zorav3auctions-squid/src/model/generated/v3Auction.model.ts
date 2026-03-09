import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_, OneToMany as OneToMany_} from "typeorm"
import * as marshal from "./marshal"
import {V3AuctionBid} from "./v3AuctionBid.model"
import {V3AuctionStatus} from "./_v3AuctionStatus"
import {V3AuctionCreatedEvent} from "./v3AuctionCreatedEvent.model"
import {V3AuctionCanceledEvent} from "./v3AuctionCanceledEvent.model"
import {V3AuctionEndedEvent} from "./v3AuctionEndedEvent.model"
import {V3AuctionPriceUpdatedEvent} from "./v3AuctionPriceUpdatedEvent.model"
import {V3AuctionBidEvent} from "./v3AuctionBidEvent.model"

@Entity_()
export class V3Auction {
    constructor(props?: Partial<V3Auction>) {
        Object.assign(this, props)
    }

    /**
     * Auction identifier ID
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Auction contract address
     */
    @Index_()
    @Column_("text", {nullable: false})
    moduleAddress!: string

    /**
     * Auction currency contract address
     */
    @Index_()
    @Column_("text", {nullable: false})
    currencyAddress!: string

    /**
     * Duration of the auction (epoch time)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    duration!: bigint

    /**
     * Auction finder address
     */
    @Column_("text", {nullable: true})
    finder!: string | undefined | null

    /**
     * Auction finders fee in basis points
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    findersFeeBps!: bigint | undefined | null

    /**
     * current bid
     */
    @Index_()
    @ManyToOne_(() => V3AuctionBid, {nullable: true})
    currentBid!: V3AuctionBid | undefined | null

    /**
     * Highest bidder address
     */
    @Index_()
    @Column_("text", {nullable: true})
    currentBidder!: string | undefined | null

    /**
     * listing fee in basis points
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    listingFeeBPS!: bigint | undefined | null

    /**
     * listing fee recipient address
     */
    @Column_("text", {nullable: true})
    listingFeeRecipient!: string | undefined | null

    /**
     * Auction reserve price
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    reservePrice!: bigint

    /**
     * Auction seller address
     */
    @Index_()
    @Column_("text", {nullable: false})
    seller!: string

    /**
     * Auction seller funds recipient address
     */
    @Index_()
    @Column_("text", {nullable: false})
    sellerFundsRecipient!: string

    /**
     * Auction start time (epoch time)
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    startTimestamp!: Date

    /**
     * Auction status
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: false})
    status!: V3AuctionStatus

    /**
     * Auction token contract address
     */
    @Index_()
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * Auction token ID
     */
    @Index_()
    @Column_("text", {nullable: false})
    tokenId!: string

    /**
     * Auction token ID (BigInt)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenIndex!: bigint

    /**
     * address of the auction winner
     */
    @Index_()
    @Column_("text", {nullable: true})
    winner!: string | undefined | null

    /**
     * transaction hash of the auction creation
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * Auction bids
     */
    @OneToMany_(() => V3AuctionBid, e => e.auction)
    bids!: V3AuctionBid[]

    /**
     * timestamp of the auction creation
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * block number of the auction creation
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * blocknumber of the auction finalization
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * timestamp of the auction finalization
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * transaction hash of the auction finalization
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * blocknumber of the auction cancellation
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * timestamp of the auction cancellation
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * transaction hash of the auction cancellation
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    /**
     * Auction creation event
     */
    @Index_()
    @ManyToOne_(() => V3AuctionCreatedEvent, {nullable: true})
    createdAtEvent!: V3AuctionCreatedEvent | undefined | null

    /**
     * Auction cancellation event
     */
    @Index_()
    @ManyToOne_(() => V3AuctionCanceledEvent, {nullable: true})
    canceledAtEvent!: V3AuctionCanceledEvent | undefined | null

    /**
     * Auction end event
     */
    @Index_()
    @ManyToOne_(() => V3AuctionEndedEvent, {nullable: true})
    finalizedAtEvent!: V3AuctionEndedEvent | undefined | null

    /**
     * Auction reserve price updated events
     */
    @OneToMany_(() => V3AuctionPriceUpdatedEvent, e => e.auction)
    priceUpdatedEvents!: V3AuctionPriceUpdatedEvent[]

    /**
     * auction bid events
     */
    @OneToMany_(() => V3AuctionBidEvent, e => e.auction)
    bidEvents!: V3AuctionBidEvent[]

    /**
     * current bid amount of the auction
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    currentBidAmount!: bigint | undefined | null

    /**
     * expected end time of the auction (epoch time)
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    expectedEndTimestamp!: Date | undefined | null

    /**
     * time of the first bid (epoch time)
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    firstBidTimestamp!: Date | undefined | null
}
