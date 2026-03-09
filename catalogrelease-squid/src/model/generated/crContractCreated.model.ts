import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

/**
 * CRFactory Event Entities
 */
@Entity_()
export class CRContractCreated {
    constructor(props?: Partial<CRContractCreated>) {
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

    /**
     * artist address
     */
    @Index_()
    @StringColumn_({nullable: false})
    creator!: string

    @Index_()
    @StringColumn_({nullable: false})
    implementationAddress!: string

    @Index_()
    @BigIntColumn_({nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    createdAtTimestamp!: Date | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    createdAtTxHash!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    deployerAddress!: string

    @Index_()
    @StringColumn_({nullable: true})
    attributedCreatorAddress!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    factoryAddress!: string

    @Index_()
    @StringColumn_({nullable: false})
    createdAddress!: string
}
