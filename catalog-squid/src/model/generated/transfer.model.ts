import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import {CNFT} from "./cnft.model"

@Entity_()
export class Transfer {
    constructor(props?: Partial<Transfer>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @Column_("text", {nullable: false})
    transferredAtTxHash!: string

    @Index_()
    @ManyToOne_(() => CNFT, {nullable: true})
    cnft!: CNFT

    @Column_("text", {nullable: true})
    from!: string | undefined | null

    @Column_("text", {nullable: true})
    to!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    transferredAtTimestamp!: Date

    @Index_()
    @Column_("int4", {nullable: false})
    transferredAtBlockNumber!: number
}
