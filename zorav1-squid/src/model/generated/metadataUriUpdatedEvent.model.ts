import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import * as marshal from "./marshal"
import {Media} from "./media.model"

@Entity_()
export class MetadataURIUpdatedEvent {
    constructor(props?: Partial<MetadataURIUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <tokenId>-<transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * The transaction has the uri update happened at
     */
    @Index_()
    @Column_("text", {nullable: false})
    transactionHash!: string

    /**
     * The previous uri
     */
    @Column_("text", {nullable: true})
    from!: string | undefined | null

    /**
     * The new uri
     */
    @Column_("text", {nullable: true})
    to!: string | undefined | null

    /**
     * The Media associated with the URIUpdate
     */
    @Index_()
    @ManyToOne_(() => Media, {nullable: true})
    media!: Media | undefined | null

    /**
     * The owner of the Media
     */
    @Column_("text", {nullable: true})
    owner!: string | undefined | null

    /**
     * The updater of the Media's URI
     */
    @Column_("text", {nullable: true})
    updater!: string | undefined | null

    /**
     * The timestamp of the block the URIUpdate was created in
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * The number of the block the URIUpdate was created in
     */
    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint
}
