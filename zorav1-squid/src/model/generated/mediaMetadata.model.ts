import {BigDecimal} from "@subsquid/big-decimal"
import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {SignatureOrigin} from "./signatureOrigin.model"

@Entity_()
export class MediaMetadata {
    constructor(props?: Partial<MediaMetadata>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    /**
     * Metadata schema version
     */
    @Column_("text", {nullable: true})
    version!: string | undefined | null

    /**
     * The title of the record
     */
    @Index_()
    @Column_("text", {nullable: true})
    title!: string | undefined | null

    /**
     * The artist of the record
     */
    @Index_()
    @Column_("text", {nullable: true})
    artist!: string | undefined | null

    /**
     * The description/notes of the record
     */
    @Column_("text", {nullable: true})
    notes!: string | undefined | null

    /**
     * The duration of the record
     */
    @Column_("numeric", {transformer: marshal.bigdecimalTransformer, nullable: true})
    duration!: BigDecimal | undefined | null

    /**
     * The MIME type of the audio file
     */
    @Index_()
    @Column_("text", {nullable: true})
    mimeType!: string | undefined | null

    /**
     * Place which the track appears in its project
     */
    @Index_()
    @Column_("int4", {nullable: true})
    trackNumber!: number | undefined | null

    /**
     * track artwork URI
     */
    @Column_("text", {nullable: true})
    artworkURI!: string | undefined | null

    /**
     * track artwork MIME type
     */
    @Column_("text", {nullable: true})
    artworkMimeType!: string | undefined | null

    /**
     * signature origin
     */
    @Index_()
    @ManyToOne_(() => SignatureOrigin, {nullable: true})
    signatureOrigin!: SignatureOrigin | undefined | null
}
