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
      title: 'Docker Sandboxes vs. Containers: Choosing the Right Isolation for AI Agents',
      author: [
        { given: 'Oleg', family: 'Šelajev' },
        { given: 'Srini', family: 'Sekaran' },
      ],
      'container-title': 'Docker Blog',
      publisher: 'Docker',
      issued: { 'date-parts': [ [ 2026, 11, 5 ] ] },
      language: 'en',
      URL: 'https://www.docker.com/blog/docker-sandboxes-vs-containers-choosing-the-right-isolation-for-ai-agents/',
      accessed: { 'date-parts': [ [ 2026, 12, 19 ] ] },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
