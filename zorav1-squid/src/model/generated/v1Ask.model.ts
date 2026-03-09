import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {Media} from "./media.model"
import {V1StatusType} from "./_v1StatusType"

@Entity_()
export class V1Ask {
    constructor(props?: Partial<V1Ask>) {
        Object.assign(this, props)
    }

    /**
     * <tokenId>-<ownerAddress>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * The Media associated with the Ask
     */
    @Index_()
    @ManyToOne_(() => Media, {nullable: true})
    media!: Media | undefined | null

    /**
     * Transaction hash the ask was created at
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * The currency token address of the Ask
     */
    @Column_("text", {nullable: true})
    currencyAddress!: string | undefined | null

    /**
     * The amount of Currency of the Ask
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    amount!: bigint | undefined | null

    /**
     * The owner of the Ask
     */
    @Index_()
    @Column_("text", {nullable: true})
    seller!: string | undefined | null

    /**
     * The timestamp of the block the Ask was created in
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * The number of the block the Ask created in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * The status of the Ask
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: true})
    status!: V1StatusType | undefined | null

    /**
     * the buyer address of the Ask
     */
    @Index_()
    @Column_("text", {nullable: true})
    buyer!: string | undefined | null

    /**
     * The block number the ask was finalized in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the ask was finalized in
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * The timestamp the ask was finalized at
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * The block number the ask was removed in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the ask was removed in
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    /**
     * The timestamp the ask was removed at
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * Token contract address of the Ask
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenContract!: string | undefined | null

    /**
     * Token ID of the Ask
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenId!: string | undefined | null

    /**
     * token index of the Ask
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null
}
