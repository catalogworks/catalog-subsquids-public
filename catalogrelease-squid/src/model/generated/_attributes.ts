import assert from "assert"
import * as marshal from "./marshal"

export class Attributes {
    private _artist!: string
    private _project!: string | undefined | null
    private _bpm!: number | undefined | null
    private _key!: string | undefined | null
    private _genre!: string | undefined | null
    private _recordLabel!: string | undefined | null
    private _license!: string | undefined | null

    constructor(props?: Partial<Omit<Attributes, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._artist = marshal.string.fromJSON(json.artist)
            this._project = json.project == null ? undefined : marshal.string.fromJSON(json.project)
            this._bpm = json.bpm == null ? undefined : marshal.float.fromJSON(json.bpm)
            this._key = json.key == null ? undefined : marshal.string.fromJSON(json.key)
            this._genre = json.genre == null ? undefined : marshal.string.fromJSON(json.genre)
            this._recordLabel = json.recordLabel == null ? undefined : marshal.string.fromJSON(json.recordLabel)
            this._license = json.license == null ? undefined : marshal.string.fromJSON(json.license)
        }
    }

    get artist(): string {
        assert(this._artist != null, 'uninitialized access')
        return this._artist
    }

    set artist(value: string) {
        this._artist = value
    }

    get project(): string | undefined | null {
        return this._project
    }

    set project(value: string | undefined | null) {
        this._project = value
    }

    get bpm(): number | undefined | null {
        return this._bpm
    }

    set bpm(value: number | undefined | null) {
        this._bpm = value
    }

    get key(): string | undefined | null {
        return this._key
    }

    set key(value: string | undefined | null) {
        this._key = value
    }

    get genre(): string | undefined | null {
        return this._genre
    }

    set genre(value: string | undefined | null) {
        this._genre = value
    }

    get recordLabel(): string | undefined | null {
        return this._recordLabel
    }

    set recordLabel(value: string | undefined | null) {
        this._recordLabel = value
    }

    get license(): string | undefined | null {
        return this._license
    }

    set license(value: string | undefined | null) {
        this._license = value
    }

    toJSON(): object {
        return {
            artist: this.artist,
            project: this.project,
            bpm: this.bpm,
            key: this.key,
            genre: this.genre,
            recordLabel: this.recordLabel,
            license: this.license,
        }
    }
}
