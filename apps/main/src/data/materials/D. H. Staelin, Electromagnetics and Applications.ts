import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetics and Applications',
      author: [ { given: 'David H.', family: 'Staelin' } ],
      medium: 'eBook (PDF)',
      'number-of-pages': 444,
      issued: { 'date-parts': [ [ 2011 ] ] },
      language: 'en',
      URL: 'https://www.ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/resources/mit6_013_s09_coursetextbook_pdf/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'Massachusetts Institute of Technology',
        free_material: [
          { link: 'https://www.ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/mit6_013_s09_coursetextbook.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Copyright year and PDF pagination.
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
