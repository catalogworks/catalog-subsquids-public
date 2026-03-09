import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, OneToMany as OneToMany_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {Transfer} from "./transfer.model"
import {CatalogMetadata} from "./catalogMetadata.model"

@Entity_()
export class CNFT {
    constructor(props?: Partial<CNFT>) {
        Object.assign(this, props)
    }

    /**
     * TokenId on the Catalog Shared Creator Contract
     */
    @PrimaryColumn_()
    id!: string

    /**
     * TokenId on the Catalog Shared Creator Contract
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    /**
     * Explicit tokenID for the CNFT
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenId!: string | undefined | null

    /**
     * Explicit tokenContract for the CNFT
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenContract!: string | undefined | null

    /**
     * Transaction hash the token was created at
     */
    @Index_()
    @Column_("text", {nullable: true})
    createdAtTxHash!: string | undefined | null

    /**
     * Current owner of the token
     */
    @Column_("text", {nullable: true})
    owner!: string | undefined | null

    /**
     * Creator address of the token
     */
    @Index_()
    @Column_("text", {nullable: true})
    creator!: string | undefined | null

    /**
     * URI of the tokens content
     */
    @Column_("text", {nullable: true})
    contentURI!: string | undefined | null

    /**
     * SHA256 hash of the media content (formatted as a hex string
     */
    @Index_()
    @Column_("text", {nullable: true})
    contentHash!: string | undefined | null

    /**
     * URI of the tokens metadata
     */
    @Column_("text", {nullable: true})
    metadataURI!: string | undefined | null

    /**
     * Tokens royalty payout address
     */
    @Index_()
    @Column_("text", {nullable: true})
    royaltyPayoutAddress!: string | undefined | null

    /**
     * Tokens royalty basis points (percentage)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    royaltyBPS!: bigint | undefined | null

    /**
     * Timestamp at which the token was created
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    createdAtTimestamp!: Date | undefined | null

    /**
     * Block number at which the token was created
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    /**
     * Timestamp at which the token was burned
     */
    @Column_("timestamp with time zone", {nullable: true})
    burnedAtTimestamp!: Date | undefined | null

    /**
     * Block number at which the token was burned
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    burnedAtBlockNumber!: bigint | undefined | null

    /**
     * transaction hash at which the token was burned
     */
    @Column_("text", {nullable: true})
    burnedAtTxHash!: string | undefined | null

    /**
     * List of transfers for this token
     */
    @OneToMany_(() => Transfer, e => e.cnft)
    transfers!: Transfer[]

    /**
     * JSON metadata
     */
    @Column_("jsonb", {nullable: true})
    metadata!: unknown | undefined | null

    @Index_()
    @ManyToOne_(() => CatalogMetadata, {nullable: true})
    catalogMetadata!: CatalogMetadata | undefined | null
}
