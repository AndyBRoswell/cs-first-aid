import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Laboratory Manual to Accompany Structure and Interpretation of Signals and Systems',
      author: [ { given: 'Edward A.', family: 'Lee' }, { given: 'Pravin', family: 'Varaiya' } ],
      genre: 'Laboratory manual',
      publisher: 'Addison-Wesley',
      issued: { 'date-parts': [ [ 2003 ] ] },
      ISBN: '0-321-16876-3',
      'number-of-pages': 81,
      language: 'en',
      URL: 'https://ptolemy.berkeley.edu/books/leevaraiya/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'University of California, Berkeley',
        companion_to: [
          {
            type: 'book',
            title: 'Structure and Interpretation of Signals and Systems',
            edition: 1,
            publisher: 'Addison-Wesley',
            issued: { 'date-parts': [ [ 2003 ] ] },
            ISBN: '0-201-74551-8',
          },
        ],
        free_material: [
          { link: 'https://ptolemy.berkeley.edu/books/leevaraiya/releases/LabManualV1_AddisonWesley.pdf', display_text: 'MATLAB/Simulink lab manual (PDF)', 'Content-Type': 'application/pdf' }, // Manual title page, publisher, copyright year, ISBN and pagination.
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
