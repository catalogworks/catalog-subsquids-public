import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

/**
 * END METADATA
 */
@Entity_()
export class CRFactory {
    constructor(props?: Partial<CRFactory>) {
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
    ownerAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    implementationAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    usdcFixedPriceControllerAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    catalogReleaseImplementationAddress!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    createdAtBlockNumber!: bigint

    @Index_()
    @DateTimeColumn_({nullable: false})
    createdAtTimestamp!: Date

    @Index_()
    @StringColumn_({nullable: false})
    createdAtTxHash!: string
}
