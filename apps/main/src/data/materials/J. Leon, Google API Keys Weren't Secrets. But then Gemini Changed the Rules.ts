/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'post-weblog',
      title: 'Google API Keys Weren’t Secrets. But then Gemini Changed the Rules',
      author: [ { given: 'Joe', family: 'Leon' } ],
      'container-title': 'Truffle Security Blog',
      publisher: 'Truffle Security',
      issued: { 'date-parts': [ [ 2026, 2, 25 ] ] },
      language: 'en',
      URL: 'https://trufflesecurity.com/blog/google-api-keys-werent-secrets-but-then-gemini-changed-the-rules',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
