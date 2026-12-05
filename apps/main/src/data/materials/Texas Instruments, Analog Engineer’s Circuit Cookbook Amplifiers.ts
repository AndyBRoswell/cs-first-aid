import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Analog Engineer’s Circuit Cookbook: Amplifiers',
      author: [ { literal: 'Texas Instruments' } ],
      publisher: 'Texas Instruments',
      version: 'Rev. D',
      number: 'SLYY137D',
      issued: { 'date-parts': [ [ 2024, 9, 24 ] ] },
      'number-of-pages': 482,
      language: 'en',
      URL: 'https://www.ti.com/tool/CIRCUIT060020',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.ti.com/seclit/eb/slyy137d/slyy137d.pdf', display_text: 'Rev. D (PDF)', 'Content-Type': 'application/pdf' }, // Pagination.
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
