import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class CosignPlatformFeeRecipientUpdated {
    constructor(props?: Partial<CosignPlatformFeeRecipientUpdated>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    chainId!: bigint

    @Index_()
    @Column_("text", {nullable: false})
    cosignContractAddress!: string

    @Index_()
    @Column_("text", {nullable: false})
    from!: string

    @Index_()
    @Column_("text", {nullable: false})
    previousPlatformFeeRecipient!: string

    @Index_()
    @Column_("text", {nullable: false})
    newPlatformFeeRecipient!: string

    @Index_()
    @Column_("text", {nullable: true})
    cosignPlatformFeeRecipientUpdatedAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    cosignPlatformFeeRecipientUpdatedAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    cosignPlatformFeeRecipientUpdatedAtBlockNumber!: bigint | undefined | null
}
