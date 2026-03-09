import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, IntColumn as IntColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRTokenTransferBatch {
    constructor(props?: Partial<CRTokenTransferBatch>) {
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
    @StringColumn_({nullable: false})
    to!: string

    @StringColumn_({array: true, nullable: false})
    tokenIds!: (string)[]

    @IntColumn_({array: true, nullable: false})
    tokenIndices!: (number)[]

    @Index_()
    @StringColumn_({nullable: true})
    transferBatchedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    transferBatchedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    transferBatchedAtBlockNumber!: bigint | undefined | null

    @IntColumn_({array: true, nullable: false})
    amounts!: (number)[]
}
