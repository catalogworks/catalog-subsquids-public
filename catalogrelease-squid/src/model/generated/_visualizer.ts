import assert from "assert"
import * as marshal from "./marshal"

export class Visualizer {
    private _uri!: string
    private _mimeType!: string
    private _nft!: string | undefined | null

    constructor(props?: Partial<Omit<Visualizer, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._uri = marshal.string.fromJSON(json.uri)
            this._mimeType = marshal.string.fromJSON(json.mimeType)
            this._nft = json.nft == null ? undefined : marshal.string.fromJSON(json.nft)
        }
    }

    get uri(): string {
        assert(this._uri != null, 'uninitialized access')
        return this._uri
    }

    set uri(value: string) {
        this._uri = value
    }

    get mimeType(): string {
        assert(this._mimeType != null, 'uninitialized access')
        return this._mimeType
    }

    set mimeType(value: string) {
        this._mimeType = value
    }

    get nft(): string | undefined | null {
        return this._nft
    }

    set nft(value: string | undefined | null) {
        this._nft = value
    }

    toJSON(): object {
        return {
            uri: this.uri,
            mimeType: this.mimeType,
            nft: this.nft,
        }
    }
}
