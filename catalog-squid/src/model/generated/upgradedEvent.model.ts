import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class UpgradedEvent {
    constructor(props?: Partial<UpgradedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash for the upgrade
     */
    @Column_("text", {nullable: false})
    transactionHash!: string

    /**
     * Previous contract implementation address
     */
    @Column_("text", {nullable: false})
    from!: string

    /**
     * New upgraded contract implementation address
     */
    @Column_("text", {nullable: false})
    to!: string

    /**
     * msg.sender of the transaction
     */
    @Column_("text", {nullable: false})
    updater!: string

    /**
     * Timestamp of which this upgrade was made
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtTimestamp!: bigint

    /**
     * Block number at which this upgrade was made
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint
}
