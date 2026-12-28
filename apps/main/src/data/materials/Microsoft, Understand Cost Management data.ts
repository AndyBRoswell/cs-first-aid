/**
 * @file
 * @AI_usage `{"model": "Gemini Neon (XHigh)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'
import type * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: 'Understand Cost Management data',
      author: [ { literal: 'Microsoft' } ],
      'container-title': 'Microsoft Learn',
      'collection-title': 'Microsoft Cost Management',
      publisher: 'Microsoft',
      language: 'en-US',
      URL: 'https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-cost-mgt-data',
      accessed: { 'date-parts': [ [ 2026, 12, 28 ] ] },
      custom: {
        modified: { 'date-parts': [ [ 2025, 6, 27 ] ] },
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
