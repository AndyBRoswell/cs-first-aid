import * as CSL from '../CSL.ts'
import type { Filter_Options } from "../catalog.ts"

export type ID_primitive = string | number | bigint
export type ID_object =
  (
    | { unordered_author?: string | string[], ordered_author?: never, }
    | { unordered_author?: never, ordered_author?: string | string[], }
    )
  & {
  title?: CSL.Item['title']
  subtitle?: CSL.Custom['subtitle']
  edition?: CSL.Item['edition']
  date?: string | number
  volume?: CSL.Item['volume']
  part?: CSL.Item['part']
  type?: CSL.Item['type']
  note?: CSL.Item['note']
}
export const legal_keys_of_ID_object: string[] = [
  'unordered_author',
  'ordered_author',
  'title',
  'subtitle',
  'edition',
  'date',
  'volume',
  'part',
  'type',
  'note',
]
export type ID_t = ID_primitive | [ ID_primitive, ...ID_primitive[] ] | ID_object
export type Entry = { id: ID_t[], material: Material, }

export type Material_Filter = (current_material: Material) => unknown

/**
 * @experimental
 * Draft for a possible hierarchical classification model. Currently unused; flat tags should remain string arrays. Revisit this model when a concrete taxonomy use case appears.
 */
export type Tag = string | { text: string, class: Tag[] }

/**
 * A URL with optional presentation and resource metadata.
 *
 * A resource that needs a full bibliographic description should be modeled as a `Material` instead.
 *
 * Link presentation is informed by RFC 8288 Web Linking and the JSON:API Link Object.
 * Generic resource terminology is informed by DCMI Metadata Terms, while the access-page/direct-download distinction is informed by DCAT 3.
 *
 * @see https://www.rfc-editor.org/rfc/rfc8288
 * @see https://jsonapi.org/format/#document-links
 * @see https://www.dublincore.org/specifications/dublin-core/dcmi-terms/
 * @see https://www.w3.org/TR/vocab-dcat-3/
 * @see https://www.rfc-editor.org/rfc/rfc9110#name-content-type
 * @see https://www.iana.org/assignments/media-types/media-types.xhtml
 * @see https://spdx.github.io/spdx-spec/v2.2.2/SPDX-license-expressions/
 * @see https://spdx.org/licenses/
 * @see https://standards.iteh.ai/catalog/standards/iso/bfa199cf-c38f-46c3-abe9-e4f3f9efd64d/iso-iec-5962-2021
 */
export type Link =
  | string // Bare URL, equivalent to an object containing only `link`.
  | {
    link: string // Target URL; its relationship comes from the containing field.
    display_text?: string // Human-readable link text; use the URL when absent.
    note?: string // Free-text note about the link or resource.
    'Content-Type'?: string // Direct resource media type following RFC 9110 and IANA.
    license?: string // Resource license following DCMI; prefer an SPDX expression when applicable.
    created?: CSL.Date_Variable // DCMI: when the linked resource was created, if distinct from release.
    issued?: CSL.Date_Variable // DCMI/DCAT: when this linked version or distribution was published; not always the same as the parent Material's date.
    modified?: CSL.Date_Variable // DCMI/DCAT: last known content revision; do not infer it solely from HTTP Last-Modified.
    accessed?: CSL.Date_Variable // CSL: when this particular URL was checked; can be independent of Material.accessed.
    tag?: string[] // Internal tags; never use them as fallback link text.
  }

export type Stringified_JSON = string
export type Scope_Name = string[]
export type Serialized_Scope_Name = Stringified_JSON // intent: index by arbitrary primitive array value instead of by memory address
export type Segment_Of_Scope_Name = string
export type Scoped_References = Material[] | { [key: Segment_Of_Scope_Name]: Material[] | Scoped_References }
export type Scoped_ID_t = { scope: Scope_Name, ID: ID_t, }
export type Qualified_Material_Filter = { scope?: Scope_Name, filter: Material_Filter, options?: Filter_Options }

export type Course = {
  canonical_name?: string
  name: string[]
  code?: string | number
  description?: string
  tag?: string[]
  prerequisite?: Course[]
  material: Scoped_References
  note?: string
}

export type Non_Empty_Array<T> = [ T, ...T[] ]

export type Material = CSL.Item & { custom?: CSL.Custom }
export type Book = Material & {
  type: 'book'
  author: Non_Empty_Array<CSL.Name_Variable>
  title: string
  issued: CSL.Date_Variable
}
export type Video = Material & { type: 'motion_picture' | 'broadcast' }

export type Citation_Condition = ID_t | Scoped_ID_t | Material_Filter | Qualified_Material_Filter

export type Labeled_Locator = {
  label: CSL.Locator_Type
  locator: NonNullable<CSL.Item['locator']> // string | number
}

// https://citeproc-js.readthedocs.io/en/latest/csl-json/markup.html#cite-items
export type Citation_Context = {
  prefix?: string // Plain text emitted verbatim before the citation marker; whitespace and punctuation are preserved.
  location?: Labeled_Locator | Non_Empty_Array<Labeled_Locator> // Single locator, or hierarchical locators for one location ordered from coarse to fine and joined with ", ".
  suffix?: string // Plain text emitted verbatim after the citation marker; whitespace and punctuation are preserved.
}

export type Citation_Item = Citation_Condition | ({ condition: Citation_Condition } & Citation_Context)

export type Citation_Result = Citation_Context & { entries: { material: Material, number: number }[] }
