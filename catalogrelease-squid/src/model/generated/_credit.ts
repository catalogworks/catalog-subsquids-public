import assert from "assert"
import * as marshal from "./marshal"

export class Credit {
    private _name!: string
    private _collaboratorType!: string

    constructor(props?: Partial<Omit<Credit, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._name = marshal.string.fromJSON(json.name)
            this._collaboratorType = marshal.string.fromJSON(json.collaboratorType)
        }
    }

    get name(): string {
        assert(this._name != null, 'uninitialized access')
        return this._name
    }

    set name(value: string) {
        this._name = value
    }

    get collaboratorType(): string {
        assert(this._collaboratorType != null, 'uninitialized access')
        return this._collaboratorType
    }

    set collaboratorType(value: string) {
        this._collaboratorType = value
    }

    toJSON(): object {
        return {
            name: this.name,
            collaboratorType: this.collaboratorType,
        }
    }
}
