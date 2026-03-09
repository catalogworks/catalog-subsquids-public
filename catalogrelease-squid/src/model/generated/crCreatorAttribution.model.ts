import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRCreatorAttribution {
    constructor(props?: Partial<CRCreatorAttribution>) {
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
    attributedCreatorAddress!: string

    @Index_()
    @DateTimeColumn_({nullable: true})
    attributedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    attributedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    attributedAtTxHash!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    structHash!: string

    @Index_()
    @StringColumn_({nullable: false})
    domainName!: string

    @Index_()
    @StringColumn_({nullable: false})
    version!: string

    @Index_()
    @StringColumn_({nullable: false})
    signature!: string
}
