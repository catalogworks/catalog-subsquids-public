import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionDurationExtendedEvent {
    constructor(props?: Partial<V2AuctionDurationExtendedEvent>) {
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
     * auction duration
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    duration!: bigint

    /**
     * block timestamp at which duration was extended
     */
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which duration was extended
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
