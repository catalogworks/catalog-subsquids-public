import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRContractUpgraded {
    constructor(props?: Partial<CRContractUpgraded>) {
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
    upgradedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    upgradedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    upgradedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    newImplementationAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    previousImplementationAddress!: string
}
