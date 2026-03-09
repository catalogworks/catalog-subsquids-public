import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, BooleanColumn as BooleanColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRApprovalForAll {
    constructor(props?: Partial<CRApprovalForAll>) {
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
    operator!: string

    @Index_()
    @BooleanColumn_({nullable: false})
    approved!: boolean

    @Index_()
    @StringColumn_({nullable: true})
    approvedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    approvedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    approvedAtBlockNumber!: bigint | undefined | null
}
