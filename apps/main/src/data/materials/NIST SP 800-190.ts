/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [ 'NIST SP 800-190' ],
    material: {
      type: 'report',
      title: 'Application Container Security Guide',
      author: [
        { given: 'Murugiah', family: 'Souppaya' },
        { given: 'John', family: 'Morello' },
        { given: 'Karen', family: 'Scarfone' },
      ],
      publisher: 'National Institute of Standards and Technology',
      'publisher-place': 'Gaithersburg, MD',
      genre: 'NIST Special Publication',
      number: '800-190',
      issued: { 'date-parts': [ [ 2017, 9 ] ] },
      'number-of-pages': 63,
      medium: 'PDF',
      DOI: '10.6028/NIST.SP.800-190',
      language: 'en',
      URL: 'https://csrc.nist.gov/pubs/sp/800/190/final',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
