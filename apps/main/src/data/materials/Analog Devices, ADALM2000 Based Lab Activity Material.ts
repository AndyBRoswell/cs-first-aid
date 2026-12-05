import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: 'ADALM2000 Based Lab Activity Material, Electronics I and II',
      author: [ { literal: 'Analog Devices' } ],
      genre: 'Laboratory exercises',
      language: 'en',
      URL: 'https://wiki.analog.com/university/labs/electronics',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        modified: { 'date-parts': [ [ 2022, 12, 3 ] ] },
        free_material: [
          {
            link: 'https://wiki.analog.com/university/courses/electronics/labs',
            display_text: 'ADALM2000 lab activities (HTML)',
            'Content-Type': 'text/html',
            modified: { 'date-parts': [ [ 2021, 11, 1 ] ] },
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
