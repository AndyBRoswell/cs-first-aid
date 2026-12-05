import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Analog System Lab Kit PRO Manual',
      author: [ { given: 'K. R. K.', family: 'Rao' }, { given: 'C. P.', family: 'Ravikumar' } ],
      publisher: 'MikroElektronika',
      genre: 'Laboratory manual',
      version: '1.03b',
      issued: { 'date-parts': [ [ 2012, 6 ] ] },
      language: 'en',
      URL: 'https://www.ti.com/lit/po/ssqt008a/ssqt008a.pdf',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        free_material: [
          { link: 'https://download.mikroe.com/documents/specials/educational/aslk-pro/aslk-pro-manual-v103.pdf', display_text: 'Publisher PDF', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
