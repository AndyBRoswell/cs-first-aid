import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'AC Electrical Circuit Analysis: A Practical Approach',
      author: [ { given: 'James M.', family: 'Fiore' } ],
      version: '1.1.13',
      publisher: 'James M. Fiore via dissidents',
      issued: { 'date-parts': [ [ 2025, 10, 2 ] ] },
      ISBN: '9798605022282',
      'number-of-pages': 422,
      language: 'en',
      URL: 'https://www.jimfiore.org/Books.html',
      accessed: { 'date-parts': [ [ 2026, 12, 3 ] ] },
      custom: {
        free_material: [
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/AC_Electrical_Circuit_Analysis:_A_Practical_Approach_(Fiore)', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
          { link: 'https://jimfiore.org/books/ACElectricalCircuitAnalysis.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Version, revision date, ISBN, publisher and pagination.
          { link: 'https://www.jimfiore.org/books/ACElectricalCircuitAnalysis.odt', display_text: 'ODT', 'Content-Type': 'application/vnd.oasis.opendocument.text' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
