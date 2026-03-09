import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionBidEvent {
    constructor(props?: Partial<V2AuctionBidEvent>) {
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
     * sender address
     */
    @Column_("text", {nullable: false})
    sender!: string

    /**
     * msg value
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    value!: bigint

    /**
     * first bid?
     */
    @Column_("bool", {nullable: false})
    firstBid!: boolean

    /**
     * extended?
     */
    @Column_("bool", {nullable: false})
    extended!: boolean

    /**
     * block timestamp at which bid was made
     */
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which bid was made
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
