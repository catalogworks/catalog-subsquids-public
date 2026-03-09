import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRTokenURIUpdated {
    constructor(props?: Partial<CRTokenURIUpdated>) {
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

    @Index_()
    @StringColumn_({nullable: false})
    tokenURI!: string

    @Index_()
    @StringColumn_({nullable: true})
    tokenURIUpdatedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    tokenURIUpdatedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    tokenURIUpdatedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    from!: string
}
