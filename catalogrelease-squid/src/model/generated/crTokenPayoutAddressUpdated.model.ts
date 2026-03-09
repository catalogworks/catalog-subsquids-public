import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class CRTokenPayoutAddressUpdated {
    constructor(props?: Partial<CRTokenPayoutAddressUpdated>) {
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
    payoutAddress!: string

    @Index_()
    @StringColumn_({nullable: true})
    payoutAddressUpdatedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    payoutAddressUpdatedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    payoutAddressUpdatedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    from!: string
}
