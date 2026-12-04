import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Semiconductor Devices: Theory and Application',
      author: [ { given: 'James M.', family: 'Fiore' } ],
      edition: 2,
      version: '2.0.10',
      publisher: 'James M. Fiore via dissidents',
      issued: { 'date-parts': [ [ 2026, 8, 4 ] ] },
      ISBN: '9781796543537',
      'number-of-pages': 485,
      language: 'en',
      URL: 'https://www.jimfiore.org/Books.html',
      accessed: { 'date-parts': [ [ 2026, 12, 4 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.jimfiore.org/books/SemiconductorDevices.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Version, revision date, ISBN, publisher and pagination.
          { link: 'https://www.jimfiore.org/books/SemiconductorDevices.odt', display_text: 'ODT', 'Content-Type': 'application/vnd.oasis.opendocument.text' },
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Semiconductor_Devices_-_Theory_and_Application_(Fiore)', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
