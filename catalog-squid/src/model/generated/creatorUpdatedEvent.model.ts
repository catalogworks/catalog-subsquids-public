import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import {CNFT} from "./cnft.model"

@Entity_()
export class CreatorUpdatedEvent {
    constructor(props?: Partial<CreatorUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash for the creator update
     */
    @Index_()
    @Column_("text", {nullable: true})
    transactionHash!: string | undefined | null

    /**
     * Previous creator address
     */
    @Column_("text", {nullable: true})
    from!: string | undefined | null

    /**
     * New creator address
     */
    @Column_("text", {nullable: true})
    to!: string | undefined | null

    /**
     * msg.sender of the transaction
     */
    @Column_("text", {nullable: true})
    updater!: string | undefined | null

    /**
     * Timestamp of which this creator update was made
     */
    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    /**
     * Block number at which this creator update was made
     */
    @Index_()
    @Column_("int4", {nullable: false})
    createdAtBlockNumber!: number

    @Index_()
    @ManyToOne_(() => CNFT, {nullable: true})
    cnft!: CNFT | undefined | null
}
