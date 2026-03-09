import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import {CNFT} from "./cnft.model"

@Entity_()
export class ContentUpdatedEvent {
    constructor(props?: Partial<ContentUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <tokenId>-<transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash for the content update
     */
    @Index_()
    @Column_("text", {nullable: false})
    transactionHash!: string

    /**
     * Previous contentURI of the token
     */
    @Column_("text", {nullable: true})
    from!: string | undefined | null

    /**
     * New contentURI of the token
     */
    @Column_("text", {nullable: true})
    to!: string | undefined | null

    /**
     * SHA256 Content hash of the new content (formatted as a hex string)
     */
    @Column_("text", {nullable: true})
    contentHash!: string | undefined | null

    /**
     * CNFT token being updated
     */
    @Index_()
    @ManyToOne_(() => CNFT, {nullable: true})
    cnft!: CNFT

    /**
     * Owner of the token
     */
    @Column_("text", {nullable: true})
    owner!: string | undefined | null

    /**
     * msg.sender of the transaction
     */
    @Column_("text", {nullable: true})
    updater!: string | undefined | null

    /**
     * Timestamp of which this content update was made
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * Block number at which this content update was made
     */
    @Index_()
    @Column_("int4", {nullable: false})
    createdAtBlockNumber!: number
}
