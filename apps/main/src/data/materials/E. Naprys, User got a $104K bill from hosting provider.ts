/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'article-newspaper',
      title: 'User got a $104K bill from hosting provider: “I thought it was a joke”',
      author: [ { given: 'Ernestas', family: 'Naprys' } ],
      'container-title': 'Cybernews',
      issued: { 'date-parts': [ [ 2024, 2, 27 ] ] },
      language: 'en',
      URL: 'https://cybernews.com/security/user-got-a-104k-bill-from-hosting-provider-i-thought-it-was-a-joke/',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
