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
      title: 'Managing your costs with AWS Budgets',
      author: [ { literal: 'Amazon Web Services' } ],
      'container-title': 'AWS Billing and Cost Management User Guide',
      publisher: 'Amazon Web Services',
      language: 'en',
      URL: 'https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
