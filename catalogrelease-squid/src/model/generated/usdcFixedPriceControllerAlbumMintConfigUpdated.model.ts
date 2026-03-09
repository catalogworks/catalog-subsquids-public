import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, IntColumn as IntColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import {CRContract} from "./crContract.model"

/**
 * USDC Fixed Price Controller Event Entities
 */
@Entity_()
export class USDCFixedPriceControllerAlbumMintConfigUpdated {
    constructor(props?: Partial<USDCFixedPriceControllerAlbumMintConfigUpdated>) {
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
    @StringColumn_({nullable: false})
    albumId!: string

    @Index_()
    @BigIntColumn_({nullable: true})
    albumIndex!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    albumPrice!: bigint

    @Index_()
    @StringColumn_({nullable: false})
    albumPayoutAddress!: string

    @IntColumn_({array: true, nullable: true})
    albumTokenIndices!: (number)[] | undefined | null

    @StringColumn_({array: true, nullable: true})
    albumTokenIds!: (string)[] | undefined | null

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
