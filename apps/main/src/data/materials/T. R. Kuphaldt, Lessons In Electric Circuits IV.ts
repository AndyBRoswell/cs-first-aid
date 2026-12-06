import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Lessons In Electric Circuits',
      'volume-title': 'Digital',
      volume: 4,
      author: [ { given: 'Tony R.', family: 'Kuphaldt' } ],
      edition: 4,
      medium: 'eBook',
      issued: { 'date-parts': [ [ 2002, 3 ] ] }, // 4e printing date, from the Printing History on p. i of DIGI.pdf.
      'original-date': { 'date-parts': [ [ 2000, 6 ] ] }, // 1e printing date, from the Printing History on p. i of DIGI.pdf.
      note: 'Last substantive revision on November 27, 2007.',
      'number-of-pages': 'vi + 507',
      language: 'en',
      URL: 'https://www.ibiblio.org/kuphaldt/electricCircuits/Digital/index.html',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        modified: { 'date-parts': [ [ 2021, 11, 6 ] ] },
        URL: [
          { link: 'https://www.ibiblio.org/kuphaldt/electricCircuits/' }, // Substantive and minor revision dates.
        ],
        free_material: [
          { link: 'https://www.allaboutcircuits.com/textbook/digital/', display_text: 'All About Circuits (HTML)', 'Content-Type': 'text/html' },
          { link: 'https://www.ibiblio.org/kuphaldt/electricCircuits/Digital/DIGI.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
