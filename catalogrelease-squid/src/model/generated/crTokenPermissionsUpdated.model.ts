import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, BigIntColumn as BigIntColumn_, Index as Index_, StringColumn as StringColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import {CRAuthScope} from "./_crAuthScope"

@Entity_()
export class CRTokenPermissionsUpdated {
    constructor(props?: Partial<CRTokenPermissionsUpdated>) {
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
    operator!: string

    @Index_()
    @StringColumn_({nullable: false})
    from!: string

    @StringColumn_({array: true, nullable: true})
    permissionScopeValue!: (string)[] | undefined | null

    @Index_()
    @BigIntColumn_({nullable: false})
    permissionScope!: bigint

    @Index_()
    @DateTimeColumn_({nullable: true})
    updatedAtTimestamp!: Date | undefined | null

    @Index_()
    @BigIntColumn_({nullable: true})
    updatedAtBlockNumber!: bigint | undefined | null

    @Index_()
    @StringColumn_({nullable: true})
    updatedAtTxHash!: string | undefined | null

    @Column_("varchar", {length: 18, array: true, nullable: false})
    authScope!: (CRAuthScope)[]
}
