import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {CosignToken} from "./cosignToken.model"

@Entity_()
export class CosignTokenPurchased {
    constructor(props?: Partial<CosignTokenPurchased>) {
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

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    cosignTokenIndex!: bigint | undefined | null

    @Index_()
    @Column_("text", {nullable: false})
    from!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    value!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint

    @Index_()
    @Column_("text", {nullable: false})
    buyer!: string

    @Index_()
    @Column_("text", {nullable: true})
    recipient!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    purchasedAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    purchasedAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    purchasedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    referral0!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    referral1!: string | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    referralRewardPercentage!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    valueReceivedByArtist!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    valueReceivedByReferral0!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    valueReceivedByReferral1!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    valueReceivedByPlatform!: bigint
}
