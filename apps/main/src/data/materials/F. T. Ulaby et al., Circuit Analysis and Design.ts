import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Circuit Analysis and Design',
      author: [ { given: 'Fawwaz T.', family: 'Ulaby' }, { given: 'Michel M.', family: 'Maharbiz' }, { given: 'Cynthia M.', family: 'Furse' } ],
      edition: 3,
      medium: 'Open Access',
      publisher: 'Michigan Publishing Services',
      issued: { 'date-parts': [ [ 2025, 7 ] ] },
      ISBN: '9781607859239',
      DOI: '10.3998/mpub.13162125',
      'number-of-pages': 780,
      language: 'en',
      URL: 'https://services.publishing.umich.edu/mps/Books/C/Circuit-Analysis-and-Design',
      accessed: { 'date-parts': [ [ 2026, 12, 3 ] ] },
      custom: {
        variant: [
          {
            type: 'book',
            medium: 'Hardcover',
            ISBN: '9781607859222',
          },
        ],
        free_material: [
          { link: 'https://www.fulcrum.org/concern/monographs/5t34sp19h', display_text: 'Open access (Fulcrum)' },
          { link: 'https://cad3e.eecs.umich.edu/', display_text: 'Companion exercises and simulations' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
