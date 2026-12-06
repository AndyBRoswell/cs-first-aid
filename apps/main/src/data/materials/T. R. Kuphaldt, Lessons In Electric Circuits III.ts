import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Lessons In Electric Circuits',
      'volume-title': 'Semiconductors',
      volume: 3,
      author: [ { given: 'Tony R.', family: 'Kuphaldt' } ],
      edition: 5,
      issued: { 'date-parts': [ [ 2007, 7 ] ] },
      note: 'Last substantive revision on April 5, 2009.',
      'number-of-pages': 'vi + 526',
      language: 'en',
      URL: 'https://www.ibiblio.org/kuphaldt/electricCircuits/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        modified: { 'date-parts': [ [ 2021, 11, 6 ] ] },
        free_material: [
          { link: 'https://www.ibiblio.org/kuphaldt/electricCircuits/Semi/SEMI.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://www.allaboutcircuits.com/textbook/semiconductors/', display_text: 'All About Circuits (HTML)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
