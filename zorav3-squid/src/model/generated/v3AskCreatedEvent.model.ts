import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {V3Ask} from "./v3Ask.model"

@Entity_()
export class V3AskCreatedEvent {
    constructor(props?: Partial<V3AskCreatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * event id
     */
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
     * ask object
     */
    @Index_()
    @ManyToOne_(() => V3Ask, {nullable: true})
    ask!: V3Ask

    /**
     * block timestamp at which ask was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    timestamp!: Date

    /**
     * block number at which ask was created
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
}
