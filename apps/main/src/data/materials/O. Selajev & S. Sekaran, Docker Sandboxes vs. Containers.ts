/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Data curation"}`
 */

import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'post-weblog',
      title: 'Docker Sandboxes vs. Containers: Choosing the Right Isolation for AI Agents',
      author: [
        { given: 'Oleg', family: 'Šelajev' },
        { given: 'Srini', family: 'Sekaran' },
      ],
      'container-title': 'Docker Blog',
      publisher: 'Docker',
      issued: { 'date-parts': [ [ 2026, 11, 5 ] ] },
      language: 'en',
      URL: 'https://www.docker.com/blog/docker-sandboxes-vs-containers/',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
      custom: {
        URL: [
          { link: 'https://docs.docker.com/sandboxes/architecture/', display_text: 'Docker Docs (Architecture)' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
