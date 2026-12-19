/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: 'Disable billing usage with notifications',
      author: [ { literal: 'Google Cloud' } ],
      'container-title': 'Google Cloud Billing Documentation',
      publisher: 'Google',
      language: 'en',
      URL: 'https://docs.cloud.google.com/billing/docs/how-to/disable-billing-with-notifications',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
