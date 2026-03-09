import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionCreatedEvent {
    constructor(props?: Partial<V2AuctionCreatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * auction id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * auction id
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    auctionId!: bigint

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
     * auction duration
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    duration!: bigint

    /**
     * auction reserve price
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    reservePrice!: bigint

    /**
     * token owner
     */
    @Column_("text", {nullable: false})
    tokenOwner!: string

    /**
     * curator address
     */
    @Column_("text", {nullable: false})
    curator!: string

    /**
     * curator fee percentage
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    curatorFeePercentage!: bigint

    /**
     * auction currency
     */
    @Column_("text", {nullable: false})
    auctionCurrency!: string

    /**
     * block timestamp at which auction was created
     */
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which auction was created
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    /**
     * transaction hash
     */
    @Column_("text", {nullable: false})
    txHash!: string
}
