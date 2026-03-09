import assert from "assert"
import * as marshal from "./marshal"

export class Lyrics {
    private _text!: string
    private _nft!: string | undefined | null

    constructor(props?: Partial<Omit<Lyrics, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._text = marshal.string.fromJSON(json.text)
            this._nft = json.nft == null ? undefined : marshal.string.fromJSON(json.nft)
        }
    }

    get text(): string {
        assert(this._text != null, 'uninitialized access')
        return this._text
    }

    set text(value: string) {
        this._text = value
    }

    get nft(): string | undefined | null {
        return this._nft
    }

    set nft(value: string | undefined | null) {
        this._nft = value
    }

    toJSON(): object {
        return {
            text: this.text,
            nft: this.nft,
        }
    }
}
