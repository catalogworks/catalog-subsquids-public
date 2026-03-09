import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, DateTimeColumn as DateTimeColumn_, IntColumn as IntColumn_} from "@subsquid/typeorm-store"
import {CRContract} from "./crContract.model"

/**
 * CR Album Entities
 */
@Entity_()
export class CRAlbum {
    constructor(props?: Partial<CRAlbum>) {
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
    @ManyToOne_(() => CRContract, {nullable: true})
    releaseContract!: CRContract | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    albumId!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    albumIndex!: bigint

    /**
     * artist address
     */
    @Index_()
    @StringColumn_({nullable: false})
    creator!: string

    @Index_()
    @StringColumn_({nullable: false})
    albumPayoutAddress!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    totalPurchased!: bigint

    @Index_()
    @BigIntColumn_({nullable: false})
    totalAmountInSales!: bigint

    @Index_()
    @StringColumn_({nullable: true})
    createdAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    createdAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    createdAtBlockNumber!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    albumPrice!: bigint

    @Index_()
    @StringColumn_({nullable: false})
    priceControllerContract!: string

    @IntColumn_({array: true, nullable: false})
    tokenIds!: (number)[]

    @IntColumn_({array: true, nullable: true})
    tokens!: (number | undefined | null)[] | undefined | null

    /**
     * total purchase value of this album (excluding individual token purchases) received by the artist
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByArtist!: bigint | undefined | null

    /**
     * total purchase value of this album (excluding individual token purchases) received by the platform
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByPlatform!: bigint | undefined | null

    /**
     * total purchase value of this album (excluding individual token purchases) received by referrals (aggregated)
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByReferrals!: bigint | undefined | null
}
