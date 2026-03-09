import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"

@Entity_()
export class USDCFixedPriceControllerReferralRewardBPSUpdated {
    constructor(props?: Partial<USDCFixedPriceControllerReferralRewardBPSUpdated>) {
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
    @BigIntColumn_({nullable: false})
    referralRewardBPS!: bigint

    @Index_()
    @BigIntColumn_({nullable: true})
    previousReferralRewardBPS!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    updatedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    updatedAtTimestamp!: Date | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    updatedAtTxHash!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    from!: string
}
