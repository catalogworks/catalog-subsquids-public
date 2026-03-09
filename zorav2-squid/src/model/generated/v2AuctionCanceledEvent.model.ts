import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class V2AuctionCanceledEvent {
    constructor(props?: Partial<V2AuctionCanceledEvent>) {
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
    @Column_("text", {nullable: true})
    tokenOwner!: string | undefined | null

    /**
     * block timestamp at which auction was canceled
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    blockTimestamp!: Date

    /**
     * block number at which auction was canceled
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
