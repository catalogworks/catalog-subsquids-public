import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionReservePriceUpdatedEvent {
    constructor(props?: Partial<V2AuctionReservePriceUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * auction id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * token id
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenId!: bigint

    /**
     * token contract
     */
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * reserve price
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    reservePrice!: bigint

    /**
     * block timestamp at which reserve price was updated
     */
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which reserve price was updated
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    /**
     * transaction hash
     */
    @Column_("text", {nullable: false})
    txHash!: string

    /**
     * auction ID
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    auctionId!: bigint
}
