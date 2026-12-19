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
      title: "Gemini API key thief racks up $82,314 in charges in just two days, victim 'facing bankruptcy' — affected devs call for basic guardrails against 'catastrophic usage anomalies'",
      author: [ { given: 'Mark', family: 'Tyson' } ],
      'container-title': "Tom's Hardware",
      publisher: 'Future US',
      issued: { 'date-parts': [ [ 2026, 3, 4 ] ] },
      language: 'en',
      URL: 'https://www.tomshardware.com/tech-industry/artificial-intelligence/gemini-api-key-thief-racks-up-dollar82314-in-charges-in-just-two-days-victim-facing-bankruptcy-affected-devs-call-for-basic-guardrails-against-catastrophic-usage-anomalies',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
