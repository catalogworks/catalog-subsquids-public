import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import {CRContract} from "./crContract.model"
import {CRToken} from "./crToken.model"

@Entity_()
export class USDCFixedPriceControllerMintConfigUpdated {
    constructor(props?: Partial<USDCFixedPriceControllerMintConfigUpdated>) {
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

    @StringColumn_({nullable: false})
    tokenId!: string

    @Index_()
    @BigIntColumn_({nullable: true})
    tokenIndex!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    tokenPrice!: bigint

    @Index_()
    @StringColumn_({nullable: false})
    tokenPayoutAddress!: string

    @Index_()
    @ManyToOne_(() => CRToken, {nullable: true})
    token!: CRToken | undefined | null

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
