import assert from "assert"
import * as marshal from "./marshal"

export class Cosigner {
    private _address!: string
    private _amount!: bigint

    constructor(props?: Partial<Omit<Cosigner, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._address = marshal.string.fromJSON(json.address)
            this._amount = marshal.bigint.fromJSON(json.amount)
        }
    }

    get address(): string {
        assert(this._address != null, 'uninitialized access')
        return this._address
    }

    set address(value: string) {
        this._address = value
    }

    get amount(): bigint {
        assert(this._amount != null, 'uninitialized access')
        return this._amount
    }

    set amount(value: bigint) {
        this._amount = value
    }

    toJSON(): object {
        return {
            address: this.address,
            amount: marshal.bigint.toJSON(this.amount),
        }
    }
}
