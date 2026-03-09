import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_, OneToMany as OneToMany_} from "typeorm"
import * as marshal from "./marshal"
import {V2StatusType} from "./_v2StatusType"
import {V2Bid} from "./v2Bid.model"

@Entity_()
export class V2Auction {
    constructor(props?: Partial<V2Auction>) {
        Object.assign(this, props)
    }

    /**
     * Auction identifier id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * auction id
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    auctionId!: bigint

    /**
     * Token ID
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenId!: bigint

    /**
     * Token ID index
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    /**
     * Token Contract
     */
    @Index_()
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * Approval state
     */
    @Index_()
    @Column_("bool", {nullable: true})
    approved!: boolean | undefined | null

    /**
     * the current bid amount (aka amount)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    currentBidAmount!: bigint | undefined | null

    /**
     * Duration
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    duration!: bigint | undefined | null

    /**
     * First bid time
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    firstBidTimestamp!: Date | undefined | null

    /**
     * Auction reserve price
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    reservePrice!: bigint | undefined | null

    /**
     * curator fee bps
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    curatorFeePercentage!: bigint | undefined | null

    /**
     * the owner of the token (aka owner)
     */
    @Index_()
    @Column_("text", {nullable: true})
    seller!: string | undefined | null

    /**
     * current bidder on the auction (aka bidder)
     */
    @Index_()
    @Column_("text", {nullable: true})
    currentBidder!: string | undefined | null

    /**
     * curator of the auction
     */
    @Index_()
    @Column_("text", {nullable: true})
    curator!: string | undefined | null

    /**
     * currency used for auction (aka auctioncurrency)
     */
    @Index_()
    @Column_("text", {nullable: true})
    currencyAddress!: string | undefined | null

    /**
     * timestamp at which auction was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    createdAtTimestamp!: Date | undefined | null

    /**
     * block number at which auction was created
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which auction was created
     */
    @Index_()
    @Column_("text", {nullable: true})
    createdAtTxHash!: string | undefined | null

    /**
     * auction status
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: false})
    status!: V2StatusType

    /**
     * current bid
     */
    @Index_()
    @ManyToOne_(() => V2Bid, {nullable: true})
    currentBid!: V2Bid | undefined | null

    /**
     * previous bids
     */
    @OneToMany_(() => V2Bid, e => e.auction)
    previousBids!: V2Bid[]

    /**
     * time when auction was ended
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * block number when auction was ended
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash when auction was finalized
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * expected end time
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    expectedEndTimestamp!: Date | undefined | null

    /**
     * approved at timestamp
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    approvedAtTimestamp!: Date | undefined | null

    /**
     * approved at block number
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    approvedAtBlockNumber!: bigint | undefined | null

    /**
     * approved at transaction hash
     */
    @Index_()
    @Column_("text", {nullable: true})
    approvedAtTxHash!: string | undefined | null

    /**
     * cancelled at timestamp
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * cancelled at block number
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * cancelled at transaction hash
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    /**
     * auction winner
     */
    @Index_()
    @Column_("text", {nullable: true})
    winner!: string | undefined | null
}
