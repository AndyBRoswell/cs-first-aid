/**
 * @file
 * @author AndyBRoswell
 * @AI_usage `{"model": "GPT-5.6 Sol Max", "client": "Codex CLI", "role": "Software"}`
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Software"}`
 */

import { randomUUID } from 'node:crypto'
import { fc, test } from '@fast-check/vitest'
import { expect } from 'vitest'
import * as node_html_parser from 'node-html-parser'
import * as bib from '@/bib.ts'
import * as i18n from '@/i18n.ts'
import * as CSL from '@/CSL'
import * as types_data from '@/types/data'
import * as catalog from '@/catalog.ts'
import type { Citation_Context, Citation_Item, Material, Scoped_References } from '@/types/data.ts'

type Material_Type = Material['type']
type Range = readonly [ start: number, stop: number ]
type Fixture = { IDs: string[], materials: Material[], ranges: Range[], scope_names: string[], references: Scoped_References, reference_ranges: bib.Reference_Ranges }

const material_types: readonly [ Material_Type, ...Material_Type[] ] = [ 'book', 'webpage', 'article-journal', 'motion_picture', ]
const material_types_by_scope_arbitrary: fc.Arbitrary<Material_Type[][]> = fc.array(fc.array(fc.constantFrom(...material_types), { minLength: 1, maxLength: 6 }), { minLength: 1, maxLength: 5 }) // The outer array contains scopes; each inner array contains the material types in one scope.

function create_fixture(g: fc.GeneratorValue): Fixture {
  const namespace: string = randomUUID()
  const material_types_by_scope: Material_Type[][] = g(fc.array, fc.array(fc.constantFrom(...material_types), { minLength: 2, maxLength: 6 }), { minLength: 2, maxLength: 5 }) // Vary both the number of scopes and the materials contained by each scope.
  const scope_names: string[] = material_types_by_scope.map((_, index) => `scope-${index}`) // Give every outer-array entry one top-level scope name.
  let end: number = 0 // Track the exclusive boundary of the scopes already visited in the flattened array.
  const ranges: Range[] = material_types_by_scope.map(scope_types => { const start: number = end; end += scope_types.length; return [ start, end ] }) // Preserve each scope's half-open range after flattening.
  const IDs: string[] = Array.from({ length: end }, (_, index) => `${namespace}:${index}`)
  const materials: Material[] = material_types_by_scope.flat().map((type, index) => ({ type, title: IDs[index]! })) // Citation order follows scope order, then material order within each scope.
  for (const [ index, ID ] of IDs.entries()) { catalog.add([ ID ], materials[index]!) }
  const references: Scoped_References = Object.fromEntries(ranges.map(([ start, stop ], index) => [ scope_names[index]!, materials.slice(start, stop) ])) // Partition materials at the generated cumulative boundaries.
  return { IDs, materials, ranges, scope_names, references, reference_ranges: bib.get_reference_ranges(references) }
}

function citation_entries(materials: Material[], numbers: number[]) { return numbers.map(number => ({ material: materials[number - 1]!, number })) }

test('resolve_citations returns no results for an empty input', () => { expect(bib.resolve_citations([], [])).toEqual([]) })

test('print_bibliography renders a book volume title after its volume number', () => {
  const materials: Material[] = [
    { type: 'book', title: 'Collected Studies', volume: 3, 'volume-title': 'Methods' },
    { type: 'book', title: 'Collected Studies', volume: 4 },
  ]
  const root = node_html_parser.parse(bib.print_bibliography(materials, { language: 'en' }))
  const entries = root.querySelectorAll('.csl-entry')
  expect(entries.map(entry => entry.textContent.trim())).toEqual([
    'Collected Studies, vol. 3, Methods.',
    'Collected Studies, vol. 4.',
  ])
})

test('print_bibliography renders both DOI and URL access metadata across item types', () => {
  const cases: { material: Material, expected: string }[] = [
    {
      material: {
        type: 'article',
        author: [ { given: 'Ada', family: 'Lovelace' } ],
        title: 'Sandbox Escape Benchmark',
        publisher: 'arXiv',
        number: '2603.02277',
        issued: { 'date-parts': [ [ 2026, 8, 1 ] ] },
        medium: 'PDF',
        DOI: '10.48550/arXiv.2603.02277',
        URL: 'https://arxiv.org/abs/2603.02277v3',
        accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
      },
      expected: 'A. Lovelace, “Sandbox Escape Benchmark,” Aug. 01, 2026, arXiv: 2603.02277. doi: 10.48550/arXiv.2603.02277. Accessed: Dec. 19, 2026. [PDF]. Available: https://arxiv.org/abs/2603.02277v3',
    },
    {
      material: {
        type: 'article-journal',
        author: [ { given: 'Nancy G.', family: 'Leveson' } ],
        title: 'Therac-25 Accidents',
        'container-title': 'Computer',
        volume: 26,
        issue: 7,
        page: '18-41',
        issued: { 'date-parts': [ [ 1993, 7 ] ] },
        DOI: '10.1109/MC.1993.274940',
        URL: 'https://ieeexplore.ieee.org/document/274940',
        accessed: { 'date-parts': [ [ 2026, 10, 11 ] ] },
      },
      expected: 'N. G. Leveson, “Therac-25 Accidents,” Computer, vol. 26, no. 7, pp. 18–41, Jul. 1993, doi: 10.1109/MC.1993.274940. Accessed: Oct. 11, 2026. [Online]. Available: https://ieeexplore.ieee.org/document/274940',
    },
    {
      material: {
        type: 'book',
        author: [ { given: 'Cynthia', family: 'Dwork' } ],
        title: 'Differential Privacy',
        publisher: 'Example Press',
        issued: { 'date-parts': [ [ 2014 ] ] },
        medium: 'eBook (PDF)',
        DOI: '10.1561/0400000042',
        URL: 'https://example.com/privacy-book',
        accessed: { 'date-parts': [ [ 2026, 11, 1 ] ] },
        note: 'Openly accessible.',
      },
      expected: 'C. Dwork, Differential Privacy. Example Press, 2014. doi: 10.1561/0400000042. Accessed: Nov. 01, 2026. [eBook (PDF)]. Available: https://example.com/privacy-book Note: Openly accessible.',
    },
    {
      material: {
        type: 'chapter',
        author: [ { given: 'Vivianne C.', family: 'Smith' } ],
        title: 'Color Matching',
        'container-title': 'The Science of Color',
        publisher: 'Elsevier',
        issued: { 'date-parts': [ [ 2003 ] ] },
        DOI: '10.1016/B978-044451251-2/50004-0',
        URL: 'https://example.com/chapter',
        accessed: { 'date-parts': [ [ 2026, 9, 10 ] ] },
      },
      expected: 'V. C. Smith, “Color Matching,” in The Science of Color, Elsevier, 2003. doi: 10.1016/B978-044451251-2/50004-0. Accessed: Sep. 10, 2026. [Online]. Available: https://example.com/chapter',
    },
    {
      material: {
        type: 'dataset',
        author: [ { literal: 'CIE' } ],
        title: 'Colour-Matching Functions',
        publisher: 'CIE',
        DOI: '10.25039/CIE.DS.sqksu2n5',
        URL: 'https://cie.co.at/datatable/example',
        accessed: { 'date-parts': [ [ 2026, 8, 23 ] ] },
      },
      expected: 'CIE, “Colour-Matching Functions.” CIE. doi: 10.25039/CIE.DS.sqksu2n5. Accessed: Aug. 23, 2026. [Online]. Available: https://cie.co.at/datatable/example',
    },
    {
      material: {
        type: 'motion_picture',
        title: 'Recorded Lecture',
        issued: { 'date-parts': [ [ 2025, 4, 2 ] ] },
        DOI: '10.1000/video.1',
        URL: 'https://example.com/video',
        accessed: { 'date-parts': [ [ 2026, 5, 6 ] ] },
      },
      expected: 'Recorded Lecture, (Apr. 02, 2025). doi: 10.1000/video.1. Accessed: May 06, 2026. [Online Video]. Available: https://example.com/video',
    },
    {
      material: {
        type: 'paper-conference',
        author: [ { given: 'Alan', family: 'Turing' } ],
        title: 'Conference Paper',
        'container-title': 'Proc. Example Conf.',
        issued: { 'date-parts': [ [ 2024, 6 ] ] },
        page: '1-10',
        DOI: '10.1000/conf.1',
        URL: 'https://example.com/conf',
        accessed: { 'date-parts': [ [ 2026, 7, 8 ] ] },
      },
      expected: 'A. Turing, “Conference Paper,” in Proc. Example Conf., Jun. 2024, pp. 1–10. doi: 10.1000/conf.1. Accessed: Jul. 08, 2026. [Online]. Available: https://example.com/conf',
    },
    {
      material: {
        type: 'patent',
        author: [ { given: 'Nikola', family: 'Tesla' } ],
        title: 'Electrical System',
        number: 'US 123456',
        issued: { 'date-parts': [ [ 2020, 1, 2 ] ] },
        DOI: '10.1000/patent.1',
        URL: 'https://example.com/patent',
      },
      expected: 'N. Tesla, “Electrical System,” US 123456, Jan. 02, 2020. doi: 10.1000/patent.1. [Online]. Available: https://example.com/patent',
    },
    {
      material: {
        type: 'post-weblog',
        author: [ { given: 'Grace', family: 'Hopper' } ],
        title: 'Engineering Blog Post',
        'container-title': 'Engineering Blog',
        medium: 'HTML',
        DOI: '10.1000/blog.1',
        URL: 'https://example.com/blog-post',
        accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
      },
      expected: 'G. Hopper, “Engineering Blog Post,” Engineering Blog. doi: 10.1000/blog.1. Accessed: Dec. 19, 2026. [HTML]. Available: https://example.com/blog-post',
    },
    {
      material: {
        type: 'report',
        author: [ { given: 'Murugiah', family: 'Souppaya' }, { given: 'Karen', family: 'Scarfone' } ],
        title: 'Application Container Security Guide',
        publisher: 'NIST',
        genre: 'NIST Special Publication',
        number: '800-190',
        issued: { 'date-parts': [ [ 2017, 9 ] ] },
        medium: 'PDF',
        DOI: '10.6028/NIST.SP.800-190',
        URL: 'https://csrc.nist.gov/pubs/sp/800/190/final',
        accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
      },
      expected: 'M. Souppaya and K. Scarfone, “Application Container Security Guide,” NIST, NIST Special Publication 800–190, Sep. 2017. doi: 10.6028/NIST.SP.800-190. Accessed: Dec. 19, 2026. [PDF]. Available: https://csrc.nist.gov/pubs/sp/800/190/final',
    },
    {
      material: {
        type: 'software',
        title: 'Example Toolkit',
        issued: { 'date-parts': [ [ 2026, 3, 15 ] ] },
        publisher: 'Example Org',
        DOI: '10.5281/zenodo.123456',
        URL: 'https://example.com/software',
        accessed: { 'date-parts': [ [ 2026, 4, 1 ] ] },
      },
      expected: 'Example Toolkit. (Mar. 15, 2026). Example Org. doi: 10.5281/zenodo.123456. Accessed: Apr. 01, 2026. [Online]. Available: https://example.com/software',
    },
    {
      material: {
        type: 'standard',
        author: [ { literal: 'IEEE' } ],
        title: 'Software Requirements Specifications',
        genre: 'IEEE Std',
        number: '830-1998',
        issued: { 'date-parts': [ [ 1998, 10, 20 ] ] },
        medium: 'PDF',
        DOI: '10.1109/IEEESTD.1998.88286',
        URL: 'https://standards.ieee.org/ieee/830/1222/',
        accessed: { 'date-parts': [ [ 2026, 11, 7 ] ] },
      },
      expected: 'IEEE, Software Requirements Specifications, IEEE Std 830–1998, Oct. 20, 1998. doi: 10.1109/IEEESTD.1998.88286. Accessed: Nov. 07, 2026. [PDF]. Available: https://standards.ieee.org/ieee/830/1222/',
    },
    {
      material: {
        type: 'thesis',
        author: [ { given: 'Claude', family: 'Shannon' } ],
        title: 'Symbolic Analysis of Relay and Switching Circuits',
        genre: 'M.S. thesis',
        publisher: 'MIT',
        issued: { 'date-parts': [ [ 1940 ] ] },
        DOI: '10.1000/thesis.1',
        URL: 'https://dspace.mit.edu/handle/1721.1/11173',
        accessed: { 'date-parts': [ [ 2026, 6, 1 ] ] },
      },
      expected: 'C. Shannon, “Symbolic Analysis of Relay and Switching Circuits,” M.S. thesis, MIT, 1940. doi: 10.1000/thesis.1. Accessed: Jun. 01, 2026. [Online]. Available: https://dspace.mit.edu/handle/1721.1/11173',
    },
    {
      material: {
        type: 'webpage',
        title: 'Course Project',
        medium: 'HTML',
        DOI: '10.1000/web.1',
        URL: 'https://example.com/project',
        accessed: { 'date-parts': [ [ 2026, 10, 1 ] ] },
      },
      expected: '“Course Project.” doi: 10.1000/web.1. Accessed: Oct. 01, 2026. [HTML]. Available: https://example.com/project',
    },
  ]
  const root = node_html_parser.parse(bib.print_bibliography(cases.map(({ material }) => material), { language: 'en' }))
  const csl_entries = root.querySelectorAll('.csl-entry')
  expect(csl_entries).toHaveLength(cases.length)
  for (const [ index, { material, expected } ] of cases.entries()) {
    const csl_entry = csl_entries[index]!
    expect.soft(csl_entry.textContent, material.type).toBe(expected)
    const links = csl_entry.querySelectorAll('a').map(link => ({ href: link.getAttribute('href'), text: link.textContent }))
    expect.soft(links, material.type).toEqual([
      { href: `https://doi.org/${material.DOI}`, text: material.DOI },
      { href: material.URL, text: material.URL },
    ])
  }
})

test('print_bibliography formats DOI-only, URL-only, and neither-access variants cleanly', () => {
  const materials: Material[] = [
    {
      type: 'article-journal',
      title: 'DOI only journal',
      'container-title': 'J. Test',
      issued: { 'date-parts': [ [ 2025, 5 ] ] },
      DOI: '10.1000/journal.doi',
    },
    {
      type: 'article-journal',
      title: 'URL only journal',
      'container-title': 'J. Test',
      issued: { 'date-parts': [ [ 2025, 5 ] ] },
      URL: 'https://example.com/journal',
      accessed: { 'date-parts': [ [ 2026, 5, 6 ] ] },
    },
    {
      type: 'article-journal',
      title: 'URL without accessed date',
      'container-title': 'J. Test',
      issued: { 'date-parts': [ [ 2025, 5 ] ] },
      URL: 'https://example.com/journal-no-date',
    },
    {
      type: 'article-journal',
      title: 'Print only journal',
      'container-title': 'J. Test',
      issued: { 'date-parts': [ [ 2025, 5 ] ] },
    },
    {
      type: 'webpage',
      title: 'DOI only webpage',
      DOI: '10.1000/webpage.doi',
    },
  ]
  const root = node_html_parser.parse(bib.print_bibliography(materials, { language: 'en' }))
  const entries = root.querySelectorAll('.csl-entry').map(entry => entry.textContent)
  expect(entries).toEqual([
    '“DOI only journal,” J. Test, May 2025, doi: 10.1000/journal.doi.',
    '“URL only journal,” J. Test, May 2025. Accessed: May 06, 2026. [Online]. Available: https://example.com/journal',
    '“URL without accessed date,” J. Test, May 2025. [Online]. Available: https://example.com/journal-no-date',
    '“Print only journal,” J. Test, May 2025.',
    '“DOI only webpage.” doi: 10.1000/webpage.doi.',
  ])
})

test.each([
  { language: 'zh-CN', label: '最后修订日期：' },
  { language: 'en', label: 'Last modified: ' },
])('print_bibliography renders the modification date when supplied ($language)', ({ language, label }) => {
  const cases: { material: Material, expected: string | null }[] = [
    {
      material: { type: 'webpage', title: 'Full date', issued: { 'date-parts': [ [ 2009, 2, 18 ] ] }, custom: { modified: { 'date-parts': [ [ 2024, 4, 21 ] ] } } },
      expected: label + '2024-04-21',
    },
    {
      material: { type: 'document', title: 'Partial date', custom: { modified: { 'date-parts': [ [ 2025, 3 ] ] } } },
      expected: label + '2025-03',
    },
    {
      material: { type: 'document', title: 'Date range', custom: { modified: { 'date-parts': [ [ 2024, 4, 21 ], [ 2024, 4, 23 ] ] } } },
      expected: label + '2024-04-21 - 23',
    },
    {
      material: { type: 'document', title: 'Literal date', custom: { modified: { literal: 'Before <publication>' } } },
      expected: label + 'Before <publication>',
    },
    {
      material: { type: 'document', title: 'Raw date', custom: { modified: { raw: 'April 21, 2024' } } },
      expected: label + '2024-04-21',
    },
    { material: { type: 'document', title: 'Empty date', custom: { modified: {} } }, expected: null },
    { material: { type: 'document', title: 'No modification date' }, expected: null },
  ]
  const materials = cases.map(({ material }) => material)
  const root = node_html_parser.parse(bib.print_bibliography(materials, { language }))
  const entries = root.querySelectorAll('.Bibliography > .entry')
  expect(entries).toHaveLength(cases.length)
  for (const [index, { material, expected }] of cases.entries()) {
    const fields = entries[index]!.querySelectorAll('.custom > .modified')
    expect(fields.map(field => field.textContent), material.title).toEqual(expected === null ? [] : [expected])
  }
})

test.each([
  { language: 'zh-CN', label: '机构：' },
  { language: 'en', label: 'Institution:' },
])('print_bibliography renders institutions as localized plain-text lists ($language)', ({ language, label }) => {
  for (const { institution, expected } of [
    { institution: 'University of Leeds', expected: [ 'University of Leeds' ] },
    { institution: 'Research <Institute> & Studies <img src=x onerror=alert(1)>', expected: [ 'Research <Institute> & Studies <img src=x onerror=alert(1)>' ] },
    { institution: [ 'University of Leeds' ], expected: [ 'University of Leeds' ] },
    { institution: [ 'Politechnika Warszawska', 'Research <Institute> & Studies', '<img src=x onerror=alert(1)>' ], expected: [ 'Politechnika Warszawska', 'Research <Institute> & Studies', '<img src=x onerror=alert(1)>' ] },
  ]) {
    const material = { type: 'document', title: 'Course materials', publisher: 'Example Press', language: 'en-US', custom: { institution } } satisfies Material
    const root = node_html_parser.parse(bib.print_bibliography([ material ], { language }))
    const field = root.querySelector('.custom > .institution')!
    expect(field.querySelector(':scope > .label')!.textContent).toBe(label)
    const list = field.querySelector('ul.list')!
    expect(list.querySelectorAll(':scope > li').map(item => item.textContent)).toEqual(expected)
    expect(list.querySelector('img, institute')).toBeNull() // typo checker
    expect(root.querySelector('.csl-entry')!.textContent).toContain('Example Press') // custom.institution should not make publisher absent
  }
})

test('print_bibliography omits absent and empty institutions', () => {
  const materials: Material[] = [
    { type: 'document', title: 'No custom fields' },
    { type: 'document', title: 'No institution', custom: {} },
    { type: 'document', title: 'Empty institution', custom: { institution: '' } },
    { type: 'document', title: 'Empty institutions', custom: { institution: [] } },
  ]
  for (const material of materials) {
    for (const language of i18n.supported_languages) {
      const root = node_html_parser.parse(bib.print_bibliography([ material ], { language }))
      expect(root.querySelector('.custom > .institution')).toBeNull()
    }
  }
})

test('print_bibliography localizes the lecturer label by interface language', () => {
  const material: Material = { type: 'motion_picture', title: 'Lecture', language: 'en-US', custom: { lecturer: [ { family: '丘', given: '维声', } ], }, }
  expect(bib.print_bibliography([ material ], { language: 'zh-CN' })).toContain('主讲：')
  expect(bib.print_bibliography([ material ], { language: 'en' })).toContain('Lecturer: ')
})

test('print_bibliography renders a localized suggested playback-speed range', () => {
  const material = { type: 'motion_picture', title: 'Lecture', custom: { suggested_playback_speed: [ 1.5, 2, ], }, } satisfies Material
  const expected_speeds = material.custom.suggested_playback_speed.map(speed => ({ value: `${speed}`, text: `${speed}×`, }))
  for (const language of i18n.supported_languages) {
    const labels = i18n.get_custom_label(language)
    const field = node_html_parser.parse(bib.print_bibliography([ material ], { language })).querySelector('.custom > .suggested_playback_speed')!
    const formatted_label = i18n.format_field_label(labels.suggested_playback_speed, language, { inline: true })
    expect(field.querySelector(':scope > .label')!.textContent).toBe(formatted_label)
    const speeds = field.querySelectorAll(':scope > .speed')
    expect(speeds.map(speed => ({ tag: speed.rawTagName, value: speed.getAttribute('value'), text: speed.textContent, }))).toEqual(expected_speeds.map(speed => ({ tag: 'data', ...speed, })))
    expect(field.textContent).toBe(`${formatted_label}${expected_speeds.map(speed => speed.text).join('–')}`)
  }
})

test('print_bibliography renders localized additional and free link lists', () => {
  const material: Material = {
    type: 'book',
    title: 'Links',
    custom: {
      license: 'Work <license> & terms',
      URL: [ 'https://example.com/descriptive?page=1&language=en' ],
      free_material: [
        {
          link: 'https://example.com/file.pdf?download=1&mirror=primary',
          display_text: '<PDF>&',
          note: 'Accessible <copy>',
          'Content-Type': 'application/pdf',
          license: 'CC-BY-4.0',
          tag: [ 'internal', ],
        },
      ] satisfies types_data.Link[],
    } satisfies CSL.Custom,
  }

  for (const language of i18n.supported_languages) {
    const labels = i18n.get_custom_label(language)
    const root = node_html_parser.parse(bib.print_bibliography([material], { language }))

    const work_license = root.querySelector('.custom > .license')!
    const license_label = language === 'zh-CN' ? '许可协议：' : 'License: '
    expect(work_license.textContent).toBe(`${license_label}Work <license> & terms`)
    expect(work_license.querySelector('license')).toBeNull() // Verify that special characters in HTML are also accepted as plain text here.

    const URL_field = root.querySelector('.custom > .URL')!
    expect(URL_field.querySelector(':scope > .label')!.textContent).toBe(i18n.format_field_label(labels.URL, language))
    const additional_link = URL_field.querySelector('.link')!
    expect(additional_link.textContent).toBe(material.custom!.URL![0])
    expect(additional_link.getAttribute('href')).toBe(material.custom!.URL![0])

    const free_materials = root.querySelector('.custom > .free_material')!
    expect(free_materials.querySelector(':scope > .label')!.textContent).toBe(i18n.format_field_label(labels.free_material[i18n.self_label], language))
    const free_link = free_materials.querySelector('.Link')!
    expect(free_link.classList.value).toEqual([ 'Link', ])
    expect(free_link.querySelector(':scope > .link')!.textContent).toBe('<PDF>&')
    expect(free_link.querySelector(':scope > .link')!.getAttribute('type')).toBe('application/pdf')
    expect(free_link.querySelector(':scope > .note')!.textContent).toBe('Accessible <copy>')
    expect(free_link.querySelector(':scope > .license')!.textContent).toBe('CC-BY-4.0')
    expect(free_link.textContent).not.toContain('internal')
    expect(free_link.querySelector('pdf')).toBeNull()
    expect(free_link.querySelector('copy')).toBeNull()
  }
})

test('print_bibliography renders named free-material groups', () => {
  const material = {
    type: 'book',
    title: 'Grouped links',
    custom: {
      free_material: {
        preview: [ 'https://example.com/preview.pdf', ],
        sample_chapter: [ 'https://example.com/sample.pdf', ],
        source: [ { link: 'https://example.com/source', display_text: 'Repository', }, ],
        self_label: [ 'https://example.com/custom-group', ], // A string group name remains independent of the symbol for the field's own label.
      },
    },
  } satisfies Material
  const expected_groups = Object.entries(material.custom.free_material)
  for (const language of i18n.supported_languages) {
    const labels = i18n.get_custom_label(language)
    const free_materials = node_html_parser.parse(bib.print_bibliography([ material ], { language })).querySelector('.custom > .free_material')!
    expect(free_materials.querySelector(':scope > .label')!.textContent).toBe(i18n.format_field_label(labels.free_material[i18n.self_label], language))
    const rendered_groups = free_materials.querySelector(':scope > .groups')!
    expect(rendered_groups.querySelectorAll(':scope > .label').map(group => group.textContent)).toEqual(expected_groups.map(([ name ]) => labels.free_material[name] ?? name))
    expect(rendered_groups.querySelectorAll(':scope > .label').at(-1)!.textContent).toBe('self_label')
    expect(rendered_groups.querySelectorAll(':scope > .material').map(group => group.querySelectorAll('.link').map(link => link.textContent))).toEqual(expected_groups.map(([ , links ]) => links.map(link => typeof link === 'string' ? link : link.display_text ?? link.link)))
  }
})

test('bibliography labels require an explicitly supported language', () => {
  const material: Material = { type: 'book', title: 'Links', custom: { URL: [ 'https://example.com' ], }, }
  for (const language of [ 'x-test', 'en-US', 'zh-cn' ]) {
    const error = `Unsupported bibliography language: ${JSON.stringify(language)}`
    expect(() => bib.print_bibliography([ material ], { language })).toThrow(error)
    expect(() => i18n.format_field_label('Label', language)).toThrow(error)
  }
})

test('print_bibliography_segment starts at the requested global number', () => {
  const materials: Material[] = [ { type: 'book', title: 'Alpha [1]', note: 'Keep this note.' }, { type: 'book', title: 'Beta' }, ]
  const root = node_html_parser.parse(bib.print_bibliography_segment(materials, { language: 'en', start_number: 4 }))
  const bibliography = root.querySelector('ol.Bibliography.csl-bib-body')!
  const entries = root.querySelectorAll('.Bibliography > .entry.CSL')
  expect(bibliography.getAttribute('start')).toBe('4')
  expect(bibliography.getAttribute('role')).toBe('list')
  expect(entries.map(entry => entry.rawTagName)).toEqual([ 'li', 'li' ])
  expect(entries.map(entry => entry.classList.value)).toEqual([ [ 'entry', 'CSL', ], [ 'entry', 'CSL', ], ])
  expect(entries.map(entry => entry.id)).toEqual([ 'reference-4', 'reference-5' ])
  const numbers = entries.map(entry => entry.querySelector(':scope > .number')!)
  expect(numbers.map(number => number.classList.value)).toEqual([ [ 'number', ], [ 'number', ], ])
  expect(numbers.map(number => number.textContent)).toEqual([ '[4]', '[5]' ])
  expect(entries[0]!.querySelector('.csl-entry')!.textContent.trimStart()).not.toMatch(/^\[\d+\]/)
  expect(entries[0]!.querySelector('.csl-entry')!.textContent).toContain('Alpha [1]')
  expect(entries[0]!.querySelector('.csl-entry')!.textContent).toContain('Note: Keep this note.')
})

test('cite owns semantic numbering and preserves plain-text context verbatim', () => {
  const material: Material = { id: 'alpha', type: 'book', title: 'Alpha' }
  const rendered = bib.cite([ material ], [ { condition: () => true, prefix: '<see>& ', location: { label: 'page', locator: '42' }, suffix: ' <after>&' } ])
  const root = node_html_parser.parse(rendered)
  const citation = root.querySelector('.Citation')!
  const reference = citation.querySelector(':scope > .reference')!
  expect([ citation, ...citation.querySelectorAll('[class]'), ].map(element => element.classList.value)).toEqual([ [ 'Citation', ], [ 'prefix', ], [ 'reference', ], [ 'number', ], [ 'locator', ], [ 'suffix', ], ])
  expect(citation.querySelector(':scope > .prefix')!.textContent).toBe('<see>& ')
  expect(reference.textContent).toBe('[1, p. 42]')
  expect(reference.querySelector(':scope > .number')!.getAttribute('href')).toBe('#reference-1')
  expect(reference.querySelector(':scope > .locator')!.textContent).toBe('p. 42')
  expect(citation.querySelector(':scope > .suffix')!.textContent).toBe(' <after>&')
  expect(citation.textContent).toBe('<see>& [1, p. 42] <after>&')
  expect(citation.querySelector('see')).toBeNull()
  expect(citation.querySelector('after')).toBeNull()
  expect(rendered).toContain('&lt;see&gt;&amp; ')
  expect(rendered).toContain(' &lt;after&gt;&amp;')
})

test('cite omits absent context elements and renders a number without a locator', () => {
  const material: Material = { id: 'alpha', type: 'book', title: 'Alpha' }
  const citation = node_html_parser.parse(bib.cite([ material ], [ () => true ])).querySelector('.Citation')!
  expect(citation.textContent).toBe('[1]')
  expect(citation.querySelector(':scope > .prefix')).toBeNull()
  expect(citation.querySelector(':scope > .reference > .locator')).toBeNull()
  expect(citation.querySelector(':scope > .suffix')).toBeNull()
})

test('cite formats hierarchical multi-part locators and numeric locators in IEEE style', () => {
  const material: Material = { id: 'alpha', type: 'book', title: 'Alpha' }
  const cases: { item: Citation_Item, expected_locators: string[], expected_reference: string }[] = [
    { item: { condition: () => true, location: { label: 'chapter', locator: 0 } }, expected_locators: [ 'Ch. 0' ], expected_reference: '[1, Ch. 0]' },
    { item: { condition: () => true, location: { label: 'page', locator: 7 } }, expected_locators: [ 'p. 7' ], expected_reference: '[1, p. 7]' },
    { item: { condition: () => true, location: [ { label: 'chapter', locator: 2 }, { label: 'page', locator: 7 } ] }, expected_locators: [ 'Ch. 2', 'p. 7' ], expected_reference: '[1, Ch. 2, p. 7]' },
    { item: { condition: () => true, location: [ { label: 'chapter', locator: 2 }, { label: 'page', locator: '5-10' } ] }, expected_locators: [ 'Ch. 2', 'pp. 5–10' ], expected_reference: '[1, Ch. 2, pp. 5–10]' },
    { item: { condition: () => true, location: [ { label: 'chapter', locator: 2 }, { label: 'section', locator: '2.3' }, { label: 'page', locator: '42-45' } ] }, expected_locators: [ 'Ch. 2', 'Sec. 2.3', 'pp. 42–45' ], expected_reference: '[1, Ch. 2, Sec. 2.3, pp. 42–45]' },
    { item: { condition: () => true, location: [ { label: 'section', locator: '3.2' }, { label: 'figure', locator: 4 } ] }, expected_locators: [ 'Sec. 3.2', 'Fig. 4' ], expected_reference: '[1, Sec. 3.2, Fig. 4]' },
  ]
  for (const { item, expected_locators, expected_reference } of cases) {
    const citation = node_html_parser.parse(bib.cite([ material ], [ item ])).querySelector('.Citation')!
    const reference = citation.querySelector(':scope > .reference')!
    expect(reference.textContent).toBe(expected_reference)
    expect(reference.querySelectorAll(':scope > .locator').map(element => element.textContent)).toEqual(expected_locators)
  }

  const escaped = bib.cite([ material ], [ { condition: () => true, prefix: 'see ', location: [ { label: 'chapter', locator: '<em>2</em>' }, { label: 'section', locator: 'A&B' } ], suffix: '!' } ])
  const citation = node_html_parser.parse(escaped).querySelector('.Citation')!
  expect([ citation, ...citation.querySelectorAll('[class]'), ].map(element => element.classList.value)).toEqual([ [ 'Citation', ], [ 'prefix', ], [ 'reference', ], [ 'number', ], [ 'locator', ], [ 'locator', ], [ 'suffix', ], ])
  expect(citation.textContent).toBe('see [1, Ch. <em>2</em>, Sec. A&B]!')
  expect(citation.querySelector('em')).toBeNull()
  expect(escaped).toContain(', <span class="locator">Ch. &lt;em&gt;2&lt;/em&gt;</span>, <span class="locator">Sec. A&amp;B</span>')
})

test('cite rejects out-of-range locator values', () => {
  const material: Material = { id: 'alpha', type: 'book', title: 'Alpha' }
  const invalid_items: unknown[] = [
    { condition: () => true, location: [] },
    { condition: () => true, location: { label: 'page', locator: '' } },
    { condition: () => true, location: { label: 'page', locator: '   ' } },
    { condition: () => true, location: [ { label: 'chapter', locator: 2 }, { label: 'page', locator: '  ' } ] },
    { condition: () => true, location: { label: 'page', locator: Number.NaN } },
    { condition: () => true, location: { label: 'page', locator: Number.POSITIVE_INFINITY } },
    { condition: { filter: () => false, options: { count: 0, min_count: 0 } }, location: { label: 'page', locator: ' ' } },
  ]
  for (const item of invalid_items) {
    expect(() => bib.cite([ material ], [ item as Citation_Item ])).toThrow(RangeError)
  }
})

test('resolve_citations preserves multi-part location context', () => {
  const material: Material = { id: 'alpha', type: 'book', title: 'Alpha' }
  const context: Citation_Context = { prefix: 'see ', location: [ { label: 'chapter', locator: 2 }, { label: 'page', locator: '5-10' } ], suffix: ' for details' }
  expect(bib.resolve_citations([ material ], [ { condition: () => true, ...context } ])).toEqual([ { entries: [ { material, number: 1 } ], ...context } ])
})

test('resolve_citations preserves the input order of ID citations', ({ g }) => {
  const fixture: Fixture = create_fixture(g)
  expect(bib.resolve_citations(fixture.references, [ fixture.IDs.at(-1)!, fixture.IDs[0]! ], fixture.reference_ranges)).toEqual([ { entries: citation_entries(fixture.materials, [ fixture.IDs.length ]) }, { entries: citation_entries(fixture.materials, [ 1 ]) } ])
})

test('resolve_citations preserves context on a scoped citation', ({ g }) => {
  const fixture: Fixture = create_fixture(g)
  const scope_index: number = g(fc.integer, { min: 0, max: fixture.ranges.length - 1 })
  const start: number = fixture.ranges[scope_index]![0]
  const context: Citation_Context = { prefix: 'see ', location: { label: 'page', locator: '42' }, suffix: ' for details' }
  const citation_item: Citation_Item = { condition: { scope: [ fixture.scope_names[scope_index]! ], ID: fixture.IDs[start]! }, ...context } // Resolve an ID within a generated scope.
  expect(bib.resolve_citations(fixture.references, [ citation_item ], fixture.reference_ranges)).toEqual([ { entries: citation_entries(fixture.materials, [ start + 1 ]), ...context } ])
})

test('resolve_citations limits a qualified filter to its scope', ({ g }) => {
  const fixture: Fixture = create_fixture(g)
  const scope_index: number = g(fc.integer, { min: 0, max: fixture.ranges.length - 1 })
  const [ start, stop ]: Range = fixture.ranges[scope_index]!
  const numbers: number[] = Array.from({ length: stop - start }, (_, index) => start + index + 1)
  const citation_items: Citation_Item[] = [ { scope: [ fixture.scope_names[scope_index]! ], filter: () => true, options: { count: numbers.length } } ] // Resolve every entry in the selected scope.
  expect(bib.resolve_citations(fixture.references, citation_items, fixture.reference_ranges)).toEqual([ { entries: citation_entries(fixture.materials, numbers) } ])
})

test('resolve_citations accepts a proper scope prefix and searches its entire subtree', () => {
  const before: Material = { id: 'before-prefix', type: 'book', title: 'Before prefix' }
  const first: Material = { id: 'inside-prefix-first', type: 'book', title: 'Inside prefix first' }
  const second: Material = { id: 'inside-prefix-second', type: 'book', title: 'Inside prefix second' }
  const after: Material = { id: 'after-prefix', type: 'book', title: 'After prefix' }
  const references: Scoped_References = { before: [ before ], selected: { first: [ first ], nested: { second: [ second ] } }, after: [ after ] }
  const citation_items: Citation_Item[] = [ { scope: [ 'selected' ], filter: () => true, options: { count: 2 } } ]

  expect(bib.resolve_citations(references, citation_items, bib.get_reference_ranges(references))).toEqual([ { entries: [ { material: first, number: 2 }, { material: second, number: 3 } ] } ])
})

test('resolve_citations keeps multi-entry results grouped by citation item', ({ g }) => {
  const fixture: Fixture = create_fixture(g)
  const numbers: number[] = Array.from({ length: fixture.materials.length - 1 }, (_, index) => index + 2)
  const citation_items: Citation_Item[] = [ fixture.IDs[0]!, material => material.title === fixture.materials[1]!.title, { filter: material => material.title !== fixture.materials[0]!.title, options: { count: numbers.length } } ] // Resolve one ID, one bare filter, and one multi-entry filter.
  expect(bib.resolve_citations(fixture.references, citation_items, fixture.reference_ranges)).toEqual([ { entries: citation_entries(fixture.materials, [ 1 ]) }, { entries: citation_entries(fixture.materials, [ 2 ]) }, { entries: citation_entries(fixture.materials, numbers) } ])
})

test.prop({ material_types_by_scope: material_types_by_scope_arbitrary, scope_selector: fc.nat(), type_selector: fc.nat() })('resolve_citations maps randomized scoped type filters to global citation numbers', ({ material_types_by_scope, scope_selector, type_selector }) => {
  const scope_index: number = scope_selector % material_types_by_scope.length // Select a valid generated scope while allowing fast-check to vary and shrink the scope count.
  const selected_scope_types: Material_Type[] = material_types_by_scope[scope_index]! // One inner array represents all material types in the selected scope.
  const target_type: Material_Type = selected_scope_types[type_selector % selected_scope_types.length]! // Always select a type present in the scope.
  const scope_names: string[] = material_types_by_scope.map((_, index) => `scope-${index}`) // Match every inner array with one top-level scope name.
  const materials_by_scope: Material[][] = material_types_by_scope.map((scope_types, scope_offset) => scope_types.map((type, material_offset): Material => ({ id: `${scope_offset}:${material_offset}`, type, title: `${scope_offset}:${material_offset}` }))) // Expand the compact type matrix into actual scoped materials.
  const references: Scoped_References = Object.fromEntries(materials_by_scope.map((materials, scope_offset) => [ scope_names[scope_offset]!, materials ]))
  const materials: Material[] = materials_by_scope.flat()
  const start: number = material_types_by_scope.slice(0, scope_index).reduce((total, scope_types) => total + scope_types.length, 0) // The preceding scopes' total length is this scope's zero-based global offset.
  const expected_numbers: number[] = selected_scope_types.flatMap((type, index) => type === target_type ? [ start + index + 1 ] : []) // Convert matching scope-local indices to one-based global citation numbers.
  const reference_ranges: bib.Reference_Ranges = bib.get_reference_ranges(references) // Index scopes in insertion order without flattening their materials.

  expect(bib.resolve_citations(references, [ { scope: [ scope_names[scope_index]! ], filter: material => material.type === target_type, options: { count: expected_numbers.length } } ], reference_ranges)).toEqual([ { entries: citation_entries(materials, expected_numbers) } ])
})
