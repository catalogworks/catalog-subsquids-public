import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3OfferStatus} from "./_v3OfferStatus"

@Entity_()
export class V3Offer {
    constructor(props?: Partial<V3Offer>) {
        Object.assign(this, props)
    }

    /**
     * offer id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * offer currency address
     */
    @Index_()
    @Column_("text", {nullable: false})
    currencyAddress!: string

    /**
     * offer price
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    /**
     * offerer address
     */
    @Index_()
    @Column_("text", {nullable: false})
    offerer!: string

    /**
     * finders fee in BPS
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    findersFeeBPS!: bigint | undefined | null

    /**
     * token contract
     */
    @Index_()
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * token id
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenId!: bigint

    /**
     * timestamp at which offer was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * block number at which offer was created
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * transaction hash at which offer was created
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * timestamp at which offer was finalized
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * block number at which offer was finalized
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which offer was finalized
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * timestamp at which offer was canceled
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * block number at which offer was canceled
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which offer was canceled
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    @Index_()
    @Column_("varchar", {length: 9, nullable: false})
    status!: V3OfferStatus
}
