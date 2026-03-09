import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3Auction} from "./v3Auction.model"

@Entity_()
export class V3AuctionBid {
    constructor(props?: Partial<V3AuctionBid>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @ManyToOne_(() => V3Auction, {nullable: true})
    auction!: V3Auction

    @Index_()
    @Column_("text", {nullable: false})
    bidder!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    @Index_()
    @Column_("bool", {nullable: false})
    firstBid!: boolean

    @Index_()
    @Column_("bool", {nullable: false})
    extended!: boolean

    @Index_()
    @Column_("text", {nullable: false})
    tokenId!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenIndex!: bigint

    @Index_()
    @Column_("text", {nullable: false})
    tokenContract!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string
}
