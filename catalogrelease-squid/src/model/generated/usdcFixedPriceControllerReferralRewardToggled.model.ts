import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, BooleanColumn as BooleanColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import {CRContract} from "./crContract.model"

@Entity_()
export class USDCFixedPriceControllerReferralRewardToggled {
    constructor(props?: Partial<USDCFixedPriceControllerReferralRewardToggled>) {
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
    releaseContractAddress!: string

    @Index_()
    @ManyToOne_(() => CRContract, {nullable: true})
    releaseContract!: CRContract | undefined | null

    @Index_()
    @BooleanColumn_({nullable: false})
    isReferralRewardEnabled!: boolean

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
