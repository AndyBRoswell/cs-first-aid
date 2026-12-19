/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [ 'SandboxEscapeBench' ],
    material: {
      type: 'article',
      title: 'Quantifying Frontier LLM Capabilities for Container Sandbox Escape',
      author: [
        { given: 'Rahul', family: 'Marchand' },
        { given: 'Art', family: "O'Cathain" },
        { given: 'Jerome', family: 'Wynne' },
        { given: 'Philippos Maximos', family: 'Giavridis' },
        { given: 'Sam', family: 'Deverett' },
        { given: 'John', family: 'Wilkinson' },
        { given: 'Jason', family: 'Gwartz' },
        { given: 'Harry', family: 'Coppock' },
      ],
      publisher: 'arXiv',
      number: '2603.02277',
      DOI: '10.48550/arXiv.2603.02277',
      issued: { 'date-parts': [ [ 2026, 3, 1 ] ] },
      language: 'en',
      URL: 'https://arxiv.org/abs/2603.02277',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
      custom: {
        institution: [
          'AI Security Institute',
          'University of Oxford',
        ],
        URL: [
          { link: 'https://github.com/UKGovernmentBEIS/sandbox_escape_bench', display_text: 'GitHub (SandboxEscapeBench)' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
