import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V2Auction} from "./v2Auction.model"
import {V2StatusType} from "./_v2StatusType"

@Entity_()
export class V2Bid {
    constructor(props?: Partial<V2Bid>) {
        Object.assign(this, props)
    }

    /**
     * <auctionId>-<txHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Auction associated with this bid
     */
    @Index_()
    @ManyToOne_(() => V2Auction, {nullable: true})
    auction!: V2Auction

    /**
     * amount of bid
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    /**
     * bidder
     */
    @Index_()
    @Column_("text", {nullable: false})
    bidder!: string

    /**
     * timestamp at which bid was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * block number at which bid was created
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * created at transaction hash
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * bid status
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: true})
    status!: V2StatusType | undefined | null

    /**
     * first bid?
     */
    @Index_()
    @Column_("bool", {nullable: false})
    firstBid!: boolean

    /**
     * extended?
     */
    @Index_()
    @Column_("bool", {nullable: false})
    extended!: boolean

    /**
     * timestamp at which the bid was canceled
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * block number at which the bid was canceled
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which the bid was canceled
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null
}
