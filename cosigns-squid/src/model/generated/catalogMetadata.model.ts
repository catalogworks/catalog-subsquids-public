import {BigDecimal} from "@subsquid/big-decimal"
import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class CatalogMetadata {
    constructor(props?: Partial<CatalogMetadata>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    /**
     * Metadata schema version (e.g catalog-20220222)
     */
    @Column_("text", {nullable: true})
    version!: string | undefined | null

    /**
     * Metadata field for title
     */
    @Index_()
    @Column_("text", {nullable: true})
    title!: string | undefined | null

    /**
     * Metadata field for artis
     */
    @Index_()
    @Column_("text", {nullable: true})
    artist!: string | undefined | null

    /**
     * Metadata field for description
     */
    @Column_("text", {nullable: true})
    description!: string | undefined | null

    /**
     * Metadata field for duration
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigdecimalTransformer, nullable: true})
    duration!: BigDecimal | undefined | null

    /**
     * Metadata field for MIME type
     */
    @Column_("text", {nullable: true})
    mimeType!: string | undefined | null

    /**
     * Metadata field for lossless audio
     */
    @Column_("text", {nullable: true})
    losslessAudio!: string | undefined | null

    /**
     * Metadata field for image
     */
    @Column_("text", {nullable: true})
    image!: string | undefined | null

    /**
     * Metadata field for name
     */
    @Index_()
    @Column_("text", {nullable: true})
    name!: string | undefined | null

    /**
     * Metadata field for external_url
     */
    @Index_()
    @Column_("text", {nullable: true})
    externalURL!: string | undefined | null

    /**
     * Metadat field for animation_url
     */
    @Column_("text", {nullable: true})
    animationURL!: string | undefined | null
}
