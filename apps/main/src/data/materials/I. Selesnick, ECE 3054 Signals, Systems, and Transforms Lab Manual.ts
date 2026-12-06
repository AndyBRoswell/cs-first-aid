import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: 'ECE 3054: Signals, Systems, and Transforms: Lab Manual',
      author: [ { given: 'Ivan', family: 'Selesnick' } ],
      genre: 'Laboratory manual',
      issued: { 'date-parts': [ [ 2020 ] ] },
      'number-of-pages': 41,
      language: 'en',
      URL: 'https://eeweb.engineering.nyu.edu/iselesni/EE3054/index.html',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'NYU Tandon School of Engineering',
        free_material: [
          { link: 'https://eeweb.engineering.nyu.edu/iselesni/EE3054/ECE-3054-Labs.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Manual title, PDF creation year and pagination.
          { link: 'https://eeweb.engineering.nyu.edu/iselesni/EE3054/lab/', display_text: 'Lab notes, data and scripts', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
