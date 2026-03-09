import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, OneToMany as OneToMany_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {Cosigner} from "./_cosigner"
import {ArtistOrAdminMint} from "./artistOrAdminMint.model"
import {CatalogMetadata} from "./catalogMetadata.model"
import {CosignTokenPurchased} from "./cosignTokenPurchased.model"

@Entity_()
export class CosignToken {
    constructor(props?: Partial<CosignToken>) {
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
    @Column_("text", {nullable: false})
    tokenId!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    l1TokenId!: string | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    l1TokenIndex!: bigint | undefined | null

    @Index_()
    @Column_("text", {nullable: true})
    l1TokenAddress!: string | undefined | null

    @Index_()
    @Column_("text", {nullable: false})
    artist!: string

    @Index_()
    @Column_("text", {nullable: false})
    artistPayoutAddress!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    totalMinted!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    totalPurchased!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    totalAmountInSales!: bigint

    @Index_()
    @Column_("text", {nullable: true})
    createdAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    createdAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    @Column_("jsonb", {nullable: true})
    metadata!: unknown | undefined | null

    @Index_()
    @Column_("text", {nullable: false})
    tokenURI!: string

    @Index_()
    @Column_("text", {nullable: false})
    contentHash!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    referralRewardPercentage!: bigint

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.map((val: any) => val == null ? undefined : val.toJSON()), from: obj => obj == null ? undefined : marshal.fromList(obj, val => val == null ? undefined : new Cosigner(undefined, val))}, nullable: true})
    cosigners!: (Cosigner | undefined | null)[] | undefined | null

    @OneToMany_(() => ArtistOrAdminMint, e => e.cosignToken)
    artistOrAdminMint!: ArtistOrAdminMint[]

    @Index_()
    @ManyToOne_(() => CatalogMetadata, {nullable: true})
    catalogMetadata!: CatalogMetadata | undefined | null

    @OneToMany_(() => CosignTokenPurchased, e => e.cosignToken)
    cosigns!: CosignTokenPurchased[]
}
