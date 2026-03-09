import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3Offer} from "./v3Offer.model"

@Entity_()
export class V3OfferUpdatedEvent {
    constructor(props?: Partial<V3OfferUpdatedEvent>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    /**
     * tokenContract
     */
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * tokenId
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenId!: bigint

    /**
     * offer object
     */
    @Index_()
    @ManyToOne_(() => V3Offer, {nullable: true})
    offer!: V3Offer

    /**
     * block timestamp at which offer was updated
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    timestamp!: Date

    /**
     * block number at which offer was updated
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    /**
     * transaction hash
     */
    @Index_()
    @Column_("text", {nullable: false})
    transactionHash!: string

    /**
     * amount updated to
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    /**
     * amount updated from
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    prevAmount!: bigint
}
