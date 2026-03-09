import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_, JSONColumn as JSONColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRTokenCreated {
    constructor(props?: Partial<CRTokenCreated>) {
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
    tokenId!: string

    @Index_()
    @BigIntColumn_({nullable: true})
    tokenIndex!: bigint | undefined | null

    /**
     * artist address
     */
    @Index_()
    @StringColumn_({nullable: false})
    creator!: string

    @Index_()
    @StringColumn_({nullable: false})
    artistPayoutAddress!: string

    @Index_()
    @StringColumn_({nullable: true})
    createdAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    createdAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    @JSONColumn_({nullable: true})
    metadata!: unknown | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    tokenURI!: string

    @Index_()
    @StringColumn_({nullable: false})
    contentHash!: string

    @Index_()
    @StringColumn_({nullable: false})
    from!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    tokenPrice!: bigint
}
