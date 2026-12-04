import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Structured Electronics Design: A Conceptual Approach to Amplifier Design',
      author: [ { given: 'Anton J. M.', family: 'Montagne' } ],
      publisher: 'TU Delft OPEN Books',
      edition: 3,
      issued: { 'date-parts': [ [ 2023, 6, 19 ] ] },
      ISBN: '978-94-6366-712-8',
      DOI: '10.59490/t.2023.005',
      'number-of-pages': 618,
      language: 'en',
      URL: 'https://books.open.tudelft.nl/home/catalog/book/162',
      accessed: { 'date-parts': [ [ 2026, 12, 4 ] ] },
      custom: {
        free_material: [
          { link: 'https://books.open.tudelft.nl/home/catalog/download/162/279/525', display_text: 'PDF', 'Content-Type': 'application/pdf' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
