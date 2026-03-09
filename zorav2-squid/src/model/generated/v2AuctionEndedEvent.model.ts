import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionEndedEvent {
    constructor(props?: Partial<V2AuctionEndedEvent>) {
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
     * token owner
     */
    @Column_("text", {nullable: false})
    tokenOwner!: string

    /**
     * curator
     */
    @Column_("text", {nullable: false})
    curator!: string

    /**
     * winner
     */
    @Column_("text", {nullable: false})
    winner!: string

    /**
     * amount
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    /**
     * curator fee
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    curatorFee!: bigint

    /**
     * auction currency
     */
    @Column_("text", {nullable: false})
    auctionCurrency!: string

    /**
     * block timestamp at which auction was ended
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which auction was ended
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    /**
     * transaction hash
     */
    @Index_()
    @Column_("text", {nullable: false})
    txHash!: string

    /**
     * auction ID
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    auctionId!: bigint
}
