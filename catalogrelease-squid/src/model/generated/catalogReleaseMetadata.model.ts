import {Entity as Entity_, Column as Column_, PrimaryColumn as PrimaryColumn_, StringColumn as StringColumn_, FloatColumn as FloatColumn_, IntColumn as IntColumn_, DateTimeColumn as DateTimeColumn_} from "@subsquid/typeorm-store"
import * as marshal from "./marshal"
import {AudioMimeType} from "./_audioMimeType"
import {Project} from "./_project"
import {Artwork} from "./_artwork"
import {Visualizer} from "./_visualizer"
import {Lyrics} from "./_lyrics"
import {Credit} from "./_credit"
import {Attributes} from "./_attributes"

/**
 * BEGIN METADATA
 */
@Entity_()
export class CatalogReleaseMetadata {
    constructor(props?: Partial<CatalogReleaseMetadata>) {
        Object.assign(this, props)
    }

    @PrimaryColumn_()
    id!: string

    @StringColumn_({nullable: false})
    version!: string

    @StringColumn_({nullable: false})
    title!: string

    @StringColumn_({nullable: false})
    artist!: string

    @StringColumn_({nullable: true})
    description!: string | undefined | null

    @FloatColumn_({nullable: false})
    duration!: number

    @Column_("varchar", {length: 12, nullable: false})
    mimeType!: AudioMimeType

    @IntColumn_({nullable: true})
    trackNumber!: number | undefined | null

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.toJSON(), from: obj => obj == null ? undefined : new Project(undefined, obj)}, nullable: true})
    project!: Project | undefined | null

    @Column_("jsonb", {transformer: {to: obj => obj.toJSON(), from: obj => obj == null ? undefined : new Artwork(undefined, obj)}, nullable: false})
    artwork!: Artwork

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.toJSON(), from: obj => obj == null ? undefined : new Visualizer(undefined, obj)}, nullable: true})
    visualizer!: Visualizer | undefined | null

    @StringColumn_({nullable: true})
    genre!: string | undefined | null

    @StringColumn_({array: true, nullable: true})
    tags!: (string)[] | undefined | null

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.toJSON(), from: obj => obj == null ? undefined : new Lyrics(undefined, obj)}, nullable: true})
    lyrics!: Lyrics | undefined | null

    @FloatColumn_({nullable: true})
    bpm!: number | undefined | null

    @StringColumn_({nullable: true})
    key!: string | undefined | null

    @StringColumn_({nullable: true})
    license!: string | undefined | null

    @StringColumn_({nullable: true})
    isrc!: string | undefined | null

    @StringColumn_({nullable: true})
    locationCreated!: string | undefined | null

    @DateTimeColumn_({nullable: true})
    originalReleaseDate!: Date | undefined | null

    @StringColumn_({nullable: true})
    recordLabel!: string | undefined | null

    @StringColumn_({nullable: true})
    publisher!: string | undefined | null

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.map((val: any) => val.toJSON()), from: obj => obj == null ? undefined : marshal.fromList(obj, val => new Credit(undefined, marshal.nonNull(val)))}, nullable: true})
    credits!: (Credit)[] | undefined | null

    @StringColumn_({nullable: false})
    losslessAudio!: string

    @StringColumn_({nullable: false})
    image!: string

    @StringColumn_({nullable: false})
    name!: string

    @StringColumn_({nullable: false})
    externalURL!: string

    @StringColumn_({nullable: false})
    animationURL!: string

    @Column_("jsonb", {transformer: {to: obj => obj == null ? undefined : obj.toJSON(), from: obj => obj == null ? undefined : new Attributes(undefined, obj)}, nullable: true})
    attributes!: Attributes | undefined | null
}
