import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {CosignToken} from "./cosignToken.model"

@Entity_()
export class CosignTokenURIUpdated {
    constructor(props?: Partial<CosignTokenURIUpdated>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    chainId!: bigint

    @Index_()
    @Column_("text", {nullable: false})
    cosignContractAddress!: string

    @Index_()
    @ManyToOne_(() => CosignToken, {nullable: true})
    cosignToken!: CosignToken

    @Column_("text", {nullable: false})
    cosignTokenId!: string

    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    cosignTokenIndex!: bigint | undefined | null

    @Index_()
    @Column_("text", {nullable: false})
    from!: string

    @Index_()
    @Column_("text", {nullable: false})
    previousTokenURI!: string

    @Index_()
    @Column_("text", {nullable: false})
    newTokenURI!: string

    @Index_()
    @Column_("text", {nullable: true})
    cosignTokenURIUpdatedAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    cosignTokenURIUpdatedAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    cosignTokenURIUpdatedAtBlockNumber!: bigint | undefined | null
}
