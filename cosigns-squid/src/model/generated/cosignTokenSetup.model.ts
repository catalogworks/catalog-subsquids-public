import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {CosignToken} from "./cosignToken.model"

@Entity_()
export class CosignTokenSetup {
    constructor(props?: Partial<CosignTokenSetup>) {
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
    @Column_("text", {nullable: true})
    setupAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    setupAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    setupAtBlockNumber!: bigint | undefined | null

    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    referralRewardPercentage!: bigint
}
