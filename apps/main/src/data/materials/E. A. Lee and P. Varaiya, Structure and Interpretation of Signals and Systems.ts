import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Structure and Interpretation of Signals and Systems',
      author: [ { given: 'Edward Ashford', family: 'Lee' }, { given: 'Pravin', family: 'Varaiya' } ],
      edition: 2,
      version: '2.04',
      publisher: 'LeeVaraiya.org',
      issued: { 'date-parts': [ [ 2011 ] ] },
      'original-publisher': 'Addison-Wesley',
      'original-date': { 'date-parts': [ [ 2003 ] ] },
      ISBN: '978-0-578-07719-2',
      'number-of-pages': 'xviii + 725',
      language: 'en',
      URL: 'https://ptolemy.berkeley.edu/books/leevaraiya/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        variant: [
          { type: 'book', medium: 'Paperback' },
        ],
        free_material: [
          { link: 'https://ptolemy.berkeley.edu/books/leevaraiya/releases/LeeVaraiya_DigitalV2_04.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // PDF pagination and first-edition imprint.
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
