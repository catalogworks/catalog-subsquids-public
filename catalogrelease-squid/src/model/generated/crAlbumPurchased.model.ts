import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, ManyToOne as ManyToOne_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import {CRAlbum} from "./crAlbum.model"

/**
 * CR155 Event Entities
 */
@Entity_()
export class CRAlbumPurchased {
    constructor(props?: Partial<CRAlbumPurchased>) {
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
    albumId!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    albumIndex!: bigint

    @Index_()
    @ManyToOne_(() => CRAlbum, {nullable: true})
    crAlbum!: CRAlbum | undefined | null

    @Index_()
    @StringColumn_({nullable: false})
    buyer!: string

    @Index_()
    @StringColumn_({nullable: false})
    recipient!: string

    @Index_()
    @StringColumn_({nullable: true})
    referral0!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    referral1!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    purchasedAtTxHash!: string | undefined | null

    @Index_()
    @DateTimeColumn_({nullable: true})
    purchasedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    purchasedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    amount!: bigint

    @Index_()
    @BigIntColumn_({nullable: false})
    value!: bigint

    @Index_()
    @BigIntColumn_({nullable: false})
    valueReceivedByPlatform!: bigint

    @Index_()
    @BigIntColumn_({nullable: false})
    valueReceivedByArtist!: bigint

    @BigIntColumn_({nullable: true})
    valueReceivedByReferral0!: bigint | undefined | null

    @BigIntColumn_({nullable: true})
    valueReceivedByReferral1!: bigint | undefined | null
}
