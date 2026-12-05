import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Theory of Digital Systems Laboratory Manual',
      author: [ { given: 'Soraya', family: 'Roosta' } ],
      genre: 'Laboratory manual',
      number: 'ECE320L',
      medium: 'PDF',
      publisher: 'California State University, Northridge',
      issued: { 'date-parts': [ [ 2024 ] ], season: 1 },
      version: '1.1',
      'number-of-pages': 137,
      language: 'en',
      URL: 'https://www.csun.edu/sites/default/files/ECE320%20Lab%20Manual%20V1.1.pdf',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
