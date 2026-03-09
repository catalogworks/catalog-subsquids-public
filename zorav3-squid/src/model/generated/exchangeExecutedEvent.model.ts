import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, ManyToOne as ManyToOne_, Index as Index_} from "typeorm"
import * as marshal from "./marshal"
import {ExchangeDetails} from "./exchangeDetails.model"

@Entity_()
export class ExchangeExecutedEvent {
    constructor(props?: Partial<ExchangeExecutedEvent>) {
        Object.assign(this, props)
    }

    /**
     * event id
     */
    @PrimaryColumn_()
    id!: string

    /**
     * user a
     */
    @Column_("text", {nullable: false})
    userA!: string

    /**
     * user b
     */
    @Column_("text", {nullable: false})
    userB!: string

    /**
     * exchange details a
     */
    @Index_()
    @ManyToOne_(() => ExchangeDetails, {nullable: true})
    exchangeDetailsA!: ExchangeDetails

    /**
     * exchange details b
     */
    @Index_()
    @ManyToOne_(() => ExchangeDetails, {nullable: true})
    exchangeDetailsB!: ExchangeDetails

    /**
     * block timestamp at which exchange was executed
     */
    @Column_("timestamp with time zone", {nullable: false})
    timestamp!: Date

    /**
     * block number at which exchange was executed
     */
    @Column_("numeric", {transformer: marshal.bigintTransformer, nullable: false})
    blockNumber!: bigint

    /**
     * transaction hash
     */
    @Column_("text", {nullable: false})
    transactionHash!: string
}
