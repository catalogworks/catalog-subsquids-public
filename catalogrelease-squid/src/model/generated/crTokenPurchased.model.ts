import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_, ManyToOne as ManyToOne_} from "@subsquid/typeorm-store"
import {CRToken} from "./crToken.model"

@Entity_()
export class CRTokenPurchased {
    constructor(props?: Partial<CRTokenPurchased>) {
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
    from!: string

    @Index_()
    @StringColumn_({nullable: false})
    recipient!: string

    @Index_()
    @BigIntColumn_({nullable: false})
    value!: bigint

    @Index_()
    @BigIntColumn_({nullable: false})
    amount!: bigint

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
    @StringColumn_({nullable: true})
    referral0!: string | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    referral1!: string | undefined | null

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

    @Index_()
    @ManyToOne_(() => CRToken, {nullable: true})
    crToken!: CRToken | undefined | null
}
