import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class CosignAdminPermissionUpdated {
    constructor(props?: Partial<CosignAdminPermissionUpdated>) {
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
    permittingAddress!: string

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    previousAdminPermission!: bigint

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    newAdminPermission!: bigint

    @Index_()
    @Column_("text", {nullable: true})
    cosignAdminPermissionUpdatedAtTxHash!: string | undefined | null

    @Index_()
    @Column_("timestamp with time zone", {nullable: true})
    cosignAdminPermissionUpdatedAtTimestamp!: Date | undefined | null

    @Index_()
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: true})
    cosignAdminPermissionUpdatedAtBlockNumber!: bigint | undefined | null
}
