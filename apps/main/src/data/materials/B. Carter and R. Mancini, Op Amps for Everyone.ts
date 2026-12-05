import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Op Amps for Everyone',
      author: [ { given: 'Bruce', family: 'Carter' }, { given: 'Ron', family: 'Mancini' } ],
      edition: 5,
      publisher: 'Newnes',
      issued: { 'date-parts': [ [ 2017, 7, 12 ] ] },
      ISBN: '978-0-12-811648-7',
      'number-of-pages': 484,
      language: 'en',
      URL: 'https://shop.elsevier.com/books/op-amps-for-everyone/carter/978-0-12-811648-7',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        URL: [
          { link: 'https://www.sciencedirect.com/book/9780128116487/op-amps-for-everyone', display_text: 'ScienceDirect' }, // Imprint and ISBN.
          { link: 'https://www.oreilly.com/library/view/op-amps-for/9780128116470/', display_text: "O'Reilly" }, // Pagination.
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
