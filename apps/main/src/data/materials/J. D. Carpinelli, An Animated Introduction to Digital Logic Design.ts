import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'An Animated Introduction to Digital Logic Design',
      author: [ { given: 'John D.', family: 'Carpinelli' } ],
      edition: 2,
      medium: 'eBook',
      publisher: 'New Jersey Institute of Technology Library',
      'publisher-place': 'Newark, NJ',
      issued: { 'date-parts': [ [ 2026, 8 ] ] },
      'number-of-pages': 344,
      ISBN: '978-1-970194-03-6',
      DOI: '10.60826/3h7h-d163',
      language: 'en',
      URL: 'https://digitalcommons.njit.edu/oat/4/',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        license: 'CC-BY-NC-SA-4.0',
        URL: [
          { link: 'https://people.njit.edu/profile/carpinel' }, // Full author name and page count.
        ],
        free_material: [
          { link: 'https://digitalcommons.njit.edu/cgi/viewcontent.cgi?filename=12&article=1003&context=oat&type=additional', display_text: 'Full book (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://digitalcommons.njit.edu/dld-animations/', display_text: 'Companion animations' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
