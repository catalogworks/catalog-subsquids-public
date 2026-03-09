import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {Media} from "./media.model"
import {V1StatusType} from "./_v1StatusType"

@Entity_()
export class V1Offer {
    constructor(props?: Partial<V1Offer>) {
        Object.assign(this, props)
    }

    /**
     * <token-id>-<bidderAddress>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash the bid was created at
     */
    @Index_()
    @Column_("text", {nullable: false})
    createdAtTxHash!: string

    /**
     * The Media associated with the Bid
     */
    @Index_()
    @ManyToOne_(() => Media, {nullable: true})
    media!: Media | undefined | null

    /**
     * The currency address of the Bid
     */
    @Index_()
    @Column_("text", {nullable: true})
    currencyAddress!: string | undefined | null

    /**
     * The amount of Currency of the Bid
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    amount!: bigint | undefined | null

    /**
     * The slice of the Bid (aka sellOnShare)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    slice!: bigint | undefined | null

    /**
     * The bidder of the Bid (aka bidder)
     */
    @Index_()
    @Column_("text", {nullable: true})
    offerer!: string | undefined | null

    /**
     * The recipient of Media if the Bid is accepted
     */
    @Index_()
    @Column_("text", {nullable: true})
    recipient!: string | undefined | null

    /**
     * The timestamp of the block the Bid was created in
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * The number of the block the Bid was created in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint

    /**
     * The block number the offer was finalized in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    finalizedAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the offer was finalized in
     */
    @Index_()
    @Column_("text", {nullable: true})
    finalizedAtTxHash!: string | undefined | null

    /**
     * The timestamp the offer was finalized at
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    finalizedAtTimestamp!: Date | undefined | null

    /**
     * The block number the offer was removed in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    canceledAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the offer was removed in
     */
    @Index_()
    @Column_("text", {nullable: true})
    canceledAtTxHash!: string | undefined | null

    /**
     * The timestamp the offer was removed at
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    canceledAtTimestamp!: Date | undefined | null

    /**
     * The status of the Bid
     */
    @Index_()
    @Column_("varchar", {length: 9, nullable: true})
    status!: V1StatusType | undefined | null

    /**
     * Token contract address of the Offer
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenContract!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    tokenId!: string | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    /**
     * The owner of the Media at the time the offer was created
     */
    @Index_()
    @Column_("text", {nullable: true})
    seller!: string | undefined | null
}
