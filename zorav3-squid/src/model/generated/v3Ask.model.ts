import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3AskStatus} from "./_v3AskStatus"

@Entity_()
export class V3Ask {
    constructor(props?: Partial<V3Ask>) {
        Object.assign(this, props)
    }

    /**
     * Ask id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * ask currency address
     */
    @Index_()
    @Column_("text", {nullable: false})
    currencyAddress!: string

    /**
     * ask price
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    /**
     * buyer address
     */
    @Index_()
    @Column_("text", {nullable: true})
    buyer!: string | undefined | null

    /**
     * finder address
     */
    @Index_()
    @Column_("text", {nullable: true})
    finder!: string | undefined | null

    /**
     * finder fee in BPS
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    findersFeeBps!: bigint | undefined | null

    /**
     * seller address
     */
    @Index_()
    @Column_("text", {nullable: false})
    seller!: string

    /**
     * seller funds recipient
     */
    @Index_()
    @Column_("text", {nullable: false})
    sellerFundsRecipient!: string

    /**
     * ask status
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: false})
    status!: V3AskStatus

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
     * timestamp at which ask was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * block number at which ask was created
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * transaction hash at which ask was created
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * timestamp at which ask was finalize
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * block number at which ask was finalized
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which ask was finalized
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * timestamp at which ask was canceled
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * block number at which ask was canceled
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which ask was canceled
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null
}
