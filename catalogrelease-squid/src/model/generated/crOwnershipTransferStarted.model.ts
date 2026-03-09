import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CROwnershipTransferStarted {
    constructor(props?: Partial<CROwnershipTransferStarted>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    chainId!: bigint

    @Index_()
    @StringColumn_({nullable: false})
    contractAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    from!: string

    @Index_()
    @StringColumn_({nullable: true})
    transferStartedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    transferStartedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    transferStartedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    previousOwner!: string

    @Index_()
    @StringColumn_({nullable: false})
    newOwner!: string
}
