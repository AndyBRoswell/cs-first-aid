import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetic Fields and Energy',
      author: [ { given: 'Hermann A.', family: 'Haus' }, { given: 'James R.', family: 'Melcher' } ],
      medium: 'eBook',
      publisher: 'Prentice Hall',
      'publisher-place': 'Englewood Cliffs, NJ',
      issued: { 'date-parts': [ [ 1989 ] ] },
      'number-of-pages': 'xxiii + 742',
      language: 'en',
      URL: 'https://ocw.mit.edu/courses/res-6-001-electromagnetic-fields-and-energy-spring-2008/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        URL: [
          { link: 'https://ci.nii.ac.jp/ncid/BA07484521', display_text: 'CiNii Books' }, // Publication place, print ISBN and pagination.
        ],
        free_material: [
          { link: 'https://web.mit.edu/6.013_book/www/', display_text: 'HTML', 'Content-Type': 'text/html' },
          { link: 'https://ocw.mit.edu/courses/res-6-001-electromagnetic-fields-and-energy-spring-2008/res_6_001_s_08coursetextbook.pdf', display_text: 'Textbook and solutions manual (PDF)', 'Content-Type': 'application/pdf' },
        ],
        variant: [
          { type: 'book', medium: 'Hardcover', ISBN: '9780132490207' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
