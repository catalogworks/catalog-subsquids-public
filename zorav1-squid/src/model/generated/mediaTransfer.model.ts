import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_, ManyToOne as ManyToOne_} from "typeorm"
import {Media} from "./media.model"

@Entity_()
export class MediaTransfer {
    constructor(props?: Partial<MediaTransfer>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @Column_("text", {nullable: false})
    transactionHash!: string

    @Index_()
    @ManyToOne_(() => Media, {nullable: true})
    media!: Media

    @Column_("text", {nullable: true})
    from!: string | undefined | null

    @Column_("text", {nullable: true})
    to!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: false})
    createdAtTimestamp!: Date

    @Index_()
    @Column_("int4", {nullable: false})
    createdAtBlockNumber!: number
}
