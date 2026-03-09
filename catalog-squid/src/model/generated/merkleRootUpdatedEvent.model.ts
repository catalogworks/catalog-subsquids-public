import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class MerkleRootUpdatedEvent {
    constructor(props?: Partial<MerkleRootUpdatedEvent>) {
        Object.assign(this, props)
    }

    /**
     * <transactionHash>-<logIndex>
     */
    @PrimaryColumn_()
    id!: string

    /**
     * Transaction hash for the merkle root update
     */
    @Column_("text", {nullable: false})
    transactionHash!: string

    /**
     * Previous merkle root set on the contract
     */
    @Column_("text", {nullable: false})
    from!: string

    /**
     * New merkle root set on the contract
     */
    @Column_("text", {nullable: false})
    to!: string

    /**
     * msg.sender of the transaction
     */
    @Column_("text", {nullable: false})
    updater!: string

    /**
     * Timestamp of which this merkle root update was made
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtTimestamp!: bigint

    /**
     * Block number at which this merkle root update was made
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    createdAtBlockNumber!: bigint
}
