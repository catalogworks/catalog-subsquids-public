import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import {CNFT} from "./cnft.model"

@Entity_()
export class MetadataUpdatedEvent {
    constructor(props?: Partial<MetadataUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <tokenId>-<transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash for the metadata update
     */
    @Index_()
    @Column_("text", {nullable: true})
    updatedAtTxHash!: string | undefined | null

    /**
     * Previous metadataURI of the token
     */
    @Column_("text", {nullable: true})
    from!: string | undefined | null

    /**
     * New metadataURI of the token
     */
    @Column_("text", {nullable: true})
    to!: string | undefined | null

    /**
     * CNFT token being updated
     */
    @Index_()
    @ManyToOne_(() => CNFT, {nullable: true})
    cnft!: CNFT | undefined | null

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
     * Timestamp of which this update was made
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    updatedAtTimestamp!: Date

    /**
     * Block number at which this update was made
     */
    @Index_()
    @Column_("int4", {nullable: false})
    updatedAtBlockNumber!: number
}
