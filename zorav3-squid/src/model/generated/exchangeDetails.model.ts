import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_} from "typeorm"
import * as marshal from "./marshal"

@Entity_()
export class ExchangeDetails {
    constructor(props?: Partial<ExchangeDetails>) {
        Object.assign(this, props)
    }

    /**
     * exhange id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * token contract
     */
    @Column_("text", {nullable: false})
    tokenContract!: string

    /**
     * token id
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    tokenId!: bigint

    /**
     * amount
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    amount!: bigint
}
