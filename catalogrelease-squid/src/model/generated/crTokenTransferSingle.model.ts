import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRTokenTransferSingle {
    constructor(props?: Partial<CRTokenTransferSingle>) {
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

    @Index_()
    @StringColumn_({nullable: false})
    tokenId!: string

    @Index_()
    @BigIntColumn_({nullable: true})
    tokenIndex!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    transferredAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    transferredAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    transferredAtBlockNumber!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    amount!: bigint
}
