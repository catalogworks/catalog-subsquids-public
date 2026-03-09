import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, OneToMany as OneToMany_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {V1Ask} from "./v1Ask.model"
import {V1Offer} from "./v1Offer.model"
import {MediaTransfer} from "./mediaTransfer.model"
import {MediaMetadata} from "./mediaMetadata.model"

@Entity_()
export class Media {
    constructor(props?: Partial<Media>) {
        Object.assign(this, props)
    }

    /**
     * The entity ID for the Media
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Explicit tokenId on the Zora Media Contract
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenId!: string | undefined | null

    /**
     * BigInt version of the tokenId, used for indexing
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    tokenIndex!: bigint | undefined | null

    /**
     * Explicity tokenContract on the Zora Media token
     */
    @Index_()
    @Column_("text", {nullable: true})
    tokenContract!: string | undefined | null

    /**
     * The transaction hash the media was created at
     */
    @Index_()
    @Column_("text", {nullable: true})
    transactionHash!: string | undefined | null

    /**
     * The current owner of the Media
     */
    @Index_()
    @Column_("text", {nullable: true})
    owner!: string | undefined | null

    /**
     * The creator of the Media
     */
    @Index_()
    @Column_("text", {nullable: true})
    creator!: string | undefined | null

    /**
     * The previous owner of the Zora Media's Market
     */
    @Index_()
    @Column_("text", {nullable: true})
    prevOwner!: string | undefined | null

    /**
     * The approved user of the Media
     */
    @Index_()
    @Column_("text", {nullable: true})
    approved!: string | undefined | null

    /**
     * The sha256 hash of the media's content
     */
    @Index_()
    @Column_("text", {nullable: true})
    contentHash!: string | undefined | null

    /**
     * The sha256 hash of the media's metadata
     */
    @Index_()
    @Column_("text", {nullable: true})
    metadataHash!: string | undefined | null

    /**
     * The uri of the content
     */
    @Column_("text", {nullable: true})
    contentURI!: string | undefined | null

    /**
     * The uri of the metadata
     */
    @Column_("text", {nullable: true})
    metadataURI!: string | undefined | null

    /**
     * The bid slice for the current owner of the Media (aka ownerBidShare)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    ownerSlice!: bigint | undefined | null

    /**
     * The bid slice for the creator of the Media (aka creatorBidShare)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    royaltyBPS!: bigint | undefined | null

    /**
     * The bid slice for the previous owner of the Media's market (aka prevOwnerBidShare)
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    prevOwnerSlice!: bigint | undefined | null

    /**
     * The timestamp of the block the Media was minted in
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    createdAtTimestamp!: Date | undefined | null

    /**
     * The number of the block the Media was minted in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the Media was created in
     */
    @Index_()
    @Column_("text", {nullable: true})
    createdAtTxHash!: string | undefined | null

    /**
     * The timestamp of the block the Media was burned in
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    burnedAtTimestamp!: Date | undefined | null

    /**
     * The number of the block the Media was burned in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    burnedAtBlockNumber!: bigint | undefined | null

    /**
     * The transaction hash the Media was burned in
     */
    @Index_()
    @Column_("text", {nullable: true})
    burnedAtTxHash!: string | undefined | null

    /**
     * The current V1 Ask of the Media
     */
    @OneToMany_(() => V1Ask, e => e.media)
    currentV1Asks!: V1Ask[]

    /**
     * The current V1 offers on the Media (aka currentBids)
     */
    @OneToMany_(() => V1Offer, e => e.media)
    currentV1Offers!: V1Offer[]

    /**
     * The transfers of the Media
     */
    @OneToMany_(() => MediaTransfer, e => e.media)
    transfers!: MediaTransfer[]

    /**
     * The Media's Catalog Metadata
     */
    @Index_()
    @ManyToOne_(() => MediaMetadata, {nullable: true})
    catalogMetadata!: MediaMetadata | undefined | null

    @Column_("jsonb", {nullable: true})
    metadata!: unknown | undefined | null
}
