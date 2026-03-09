import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_} from "typeorm"

@Entity_()
export class SignatureOrigin {
    constructor(props?: Partial<SignatureOrigin>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    /**
     * algorithm used to sign the metadata
     */
    @Column_("text", {nullable: false})
    algorithm!: string

    /**
     * encoding of the signature
     */
    @Column_("text", {nullable: false})
    encoding!: string

    /**
     * public key used to sign the metadata
     */
    @Column_("text", {nullable: false})
    publicKey!: string

    /**
     * signature of the metadata
     */
    @Column_("text", {nullable: false})
    signature!: string
}
