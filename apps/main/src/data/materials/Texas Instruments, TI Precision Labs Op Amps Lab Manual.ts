import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'
import * as catalog from '@cs-first-aid/bibkit/catalog'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'TI Precision Labs – Op Amps: Lab Manual',
      author: [ { literal: 'Texas Instruments' } ],
      publisher: 'Texas Instruments',
      genre: 'Laboratory manual',
      number: 'SBOA158',
      issued: { 'date-parts': [ [ 2016, 5, 18 ] ] },
      language: 'en',
      URL: 'https://www.ti.com/tool/TI-PLABS-AMP-EVM',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.ti.com/lit/ml/sboa158/sboa158.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://www.ti.com/lit/ug/sbou150a/sbou150a.pdf', display_text: 'EVM User’s Guide (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://www.ti.com/lit/ug/sbou151/sbou151.pdf', display_text: 'VirtualBench Bode Analyzer User’s Guide (PDF)', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

export function resolve_relations(): void {
  const material: types_data.Material = entries[0]!.material
  material.custom!.companion_to = catalog.filter(
    item => item.type === 'book' && item.title === 'TI Precision Labs Lecture Manual',
    { count: 1 }
  )
}
