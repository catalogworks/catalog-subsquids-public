import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, JSONColumn as JSONColumn_, BooleanColumn as BooleanColumn_, DateTimeColumn as DateTimeColumn_, OneToMany as OneToMany_} from "@subsquid/typeorm-store"
import {CRToken} from "./crToken.model"
import {CRAlbum} from "./crAlbum.model"

/**
 * CR Contract Entities
 */
@Entity_()
export class CRContract {
    constructor(props?: Partial<CRContract>) {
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

    @StringColumn_({nullable: true})
    contractURI!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    contractName!: string | undefined | null

    @JSONColumn_({nullable: true})
    contractMetadata!: unknown | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    creator!: string

    @Index_()
    @BooleanColumn_({nullable: false})
    isReferralRewardEnabled!: boolean

    @Index_()
    @BigIntColumn_({nullable: false})
    totalTokens!: bigint

    @Index_()
    @StringColumn_({nullable: false})
    implementationAddress!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    createdAtBlockNumber!: bigint

    @Index_()
    @DateTimeColumn_({nullable: false})
    createdAtTimestamp!: Date

    @Index_()
    @StringColumn_({nullable: false})
    createdAtTxHash!: string

    @Index_()
    @StringColumn_({nullable: false})
    deployerAddress!: string

    @Index_()
    @StringColumn_({nullable: true})
    attributedCreatorAddress!: string | undefined | null

    /**
     * CR Tokens associated with the contract
     */
    @OneToMany_(() => CRToken, e => e.releaseContract)
    crTokens!: CRToken[]

    /**
     * CR Albums associated with the contract
     */
    @OneToMany_(() => CRAlbum, e => e.releaseContract)
    crAlbums!: CRAlbum[]

    /**
     * combined sales value of all tokens and albums sold on the contract, received by the artist/artists
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByArtist!: bigint | undefined | null

    /**
     * combined sales value of all tokens and albums sold on the contract, received by the platform/protocol
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByPlatform!: bigint | undefined | null

    /**
     * combined sales value of all tokens and albums sold on the contract, received by all referrals
     */
    @BigIntColumn_({nullable: true})
    totalValueReceivedByReferrals!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    priceControllerContract!: string
}
