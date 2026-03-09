import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, DateTimeColumn as DateTimeColumn_, JSONColumn as JSONColumn_} from "@subsquid/typeorm-store"
import {CRContract} from "./crContract.model"
import {CatalogReleaseMetadata} from "./catalogReleaseMetadata.model"

/**
 * CR Token Entities
 */
@Entity_()
export class CRToken {
    constructor(props?: Partial<CRToken>) {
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
    @BigIntColumn_({nullable: false})
    totalMinted!: bigint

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

    @JSONColumn_({nullable: true})
    metadata!: unknown | undefined | null

    @Index_()
    @ManyToOne_(() => CatalogReleaseMetadata, {nullable: true})
    catalogMetadata!: CatalogReleaseMetadata | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    tokenURI!: string

    @Index_()
    @StringColumn_({nullable: false})
    contentHash!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    price!: bigint

    @Index_()
    @BigIntColumn_({nullable: true})
    previousPrice!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    priceControllerContract!: string

    /**
     * total purchase value of this token (excluding album purchases) received by the artist
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByArtist!: bigint | undefined | null

    /**
     * total purchase value of this token (excluding album purchases) received by the platform
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByPlatform!: bigint | undefined | null

    /**
     * total purchase value of this token (excluding album purchases) received by referrals (aggregated)
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByReferrals!: bigint | undefined | null
}
