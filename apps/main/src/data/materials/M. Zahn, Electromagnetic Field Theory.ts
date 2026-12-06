import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetic Field Theory: A Problem Solving Approach',
      author: [ { given: 'Markus', family: 'Zahn' } ],
      medium: 'eBook (PDF)',
      publisher: 'Krieger Publishing Company',
      'publisher-place': 'Malabar, FL',
      issued: { 'date-parts': [ [ 2003 ] ] },
      'original-date': { 'date-parts': [ [ 1979 ] ] },
      'original-publisher': 'John Wiley and Sons, Inc.',
      'original-publisher-place': 'New York, NY',
      'number-of-pages': 'xix + 723',
      language: 'en',
      URL: 'https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/pages/about-this-book/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        URL: [
          { link: 'https://ci.nii.ac.jp/ncid/BA04610801', display_text: 'CiNii Books' }, // Original publication place, and pagination.
        ],
        free_material: [
          { link: 'https://ocw.mit.edu/courses/res-6-002-electromagnetic-field-theory-a-problem-solving-approach-spring-2008/res6_002_s_08_coursetextbook.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Electromagnetic_Field_Theory%3A_A_Problem_Solving_Approach_%28Zahn%29', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
        ],
        variant: [
          { type: 'book', medium: 'Print', ISBN: '9781575242354' },
          {
            type: 'book',
            medium: 'Hardcover',
            publisher: 'John Wiley and Sons, Inc.',
            'publisher-place': 'New York, NY',
            issued: { 'date-parts': [ [ 1979 ] ] },
            ISBN: '9780471021988',
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
