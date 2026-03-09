import assert from "assert"
import * as marshal from "./marshal"
import {Artwork} from "./_artwork"

export class Project {
    private _title!: string
    private _artwork!: Artwork | undefined | null
    private _description!: string | undefined | null
    private _type!: string | undefined | null
    private _originalReleaseDate!: Date | undefined | null
    private _recordLabel!: string | undefined | null
    private _publisher!: string | undefined | null
    private _upc!: string | undefined | null

    constructor(props?: Partial<Omit<Project, 'toJSON'>>, json?: any) {
        Object.assign(this, props)
        if (json != null) {
            this._title = marshal.string.fromJSON(json.title)
            this._artwork = json.artwork == null ? undefined : new Artwork(undefined, json.artwork)
            this._description = json.description == null ? undefined : marshal.string.fromJSON(json.description)
            this._type = json.type == null ? undefined : marshal.string.fromJSON(json.type)
            this._originalReleaseDate = json.originalReleaseDate == null ? undefined : marshal.datetime.fromJSON(json.originalReleaseDate)
            this._recordLabel = json.recordLabel == null ? undefined : marshal.string.fromJSON(json.recordLabel)
            this._publisher = json.publisher == null ? undefined : marshal.string.fromJSON(json.publisher)
            this._upc = json.upc == null ? undefined : marshal.string.fromJSON(json.upc)
        }
    }

    get title(): string {
        assert(this._title != null, 'uninitialized access')
        return this._title
    }

    set title(value: string) {
        this._title = value
    }

    get artwork(): Artwork | undefined | null {
        return this._artwork
    }

    set artwork(value: Artwork | undefined | null) {
        this._artwork = value
    }

    get description(): string | undefined | null {
        return this._description
    }

    set description(value: string | undefined | null) {
        this._description = value
    }

    get type(): string | undefined | null {
        return this._type
    }

    set type(value: string | undefined | null) {
        this._type = value
    }

    get originalReleaseDate(): Date | undefined | null {
        return this._originalReleaseDate
    }

    set originalReleaseDate(value: Date | undefined | null) {
        this._originalReleaseDate = value
    }

    get recordLabel(): string | undefined | null {
        return this._recordLabel
    }

    set recordLabel(value: string | undefined | null) {
        this._recordLabel = value
    }

    get publisher(): string | undefined | null {
        return this._publisher
    }

    set publisher(value: string | undefined | null) {
        this._publisher = value
    }

    get upc(): string | undefined | null {
        return this._upc
    }

    set upc(value: string | undefined | null) {
        this._upc = value
    }

    toJSON(): object {
        return {
            title: this.title,
            artwork: this.artwork == null ? undefined : this.artwork.toJSON(),
            description: this.description,
            type: this.type,
            originalReleaseDate: this.originalReleaseDate == null ? undefined : marshal.datetime.toJSON(this.originalReleaseDate),
            recordLabel: this.recordLabel,
            publisher: this.publisher,
            upc: this.upc,
        }
    }
}
