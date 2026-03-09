import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3Auction} from "./v3Auction.model"

@Entity_()
export class V3AuctionPriceUpdatedEvent {
    constructor(props?: Partial<V3AuctionPriceUpdatedEvent>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @ManyToOne_(() => V3Auction, {nullable: true})
    auction!: V3Auction

    @Index_()
    @Column_("text", {nullable: false})
    tokenId!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenIndex!: bigint

    @Index_()
    @Column_("text", {nullable: false})
    tokenContract!: string

    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    @Column_("timestamp with time zone", {nullable: false})
    timestamp!: Date

    @Column_("text", {nullable: false})
    transactionHash!: string

    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    reservePrice!: bigint

    @Column_("text", {nullable: false})
    sender!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    prevAmount!: bigint
}
