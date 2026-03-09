import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_, OneToMany as OneToMany_} from "typeorm"
import * as marshal from "./marshal"
import {TokenTransferEvent} from "./tokenTransferEvent.model"

@Entity_()
export class Token {
    constructor(props?: Partial<Token>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @ManyToOne_(() => TokenTransferEvent, {nullable: true})
    createdAtTransferEvent!: TokenTransferEvent | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    createdAtBlockTimestamp!: Date | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    createdAtTxHash!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    creator!: string | undefined | null

    @Column_("text", {nullable: true})
    name!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    owner!: string | undefined | null

    @Column_("text", {nullable: true})
    symbol!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    tokenContract!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    tokenId!: string | undefined | null

    @Column_("text", {nullable: true})
    tokenURI!: string | undefined | null

    @OneToMany_(() => TokenTransferEvent, e => e.token)
    transferEvents!: TokenTransferEvent[]

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null
}
