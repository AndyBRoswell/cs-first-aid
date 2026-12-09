import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: 'Cloud Native Applications on Kubernetes',
      number: 'LTAT.06.025',
      genre: 'Course materials',
      issued: { 'date-parts': [ [ 2025 ] ], season: 3 },
      version: 'Fall 2025',
      language: 'en',
      URL: 'https://courses.cs.ut.ee/2025/kubecloud/fall/Main/HomePage',
      accessed: { 'date-parts': [ [ 2026, 12, 10 ] ] },
      custom: {
        institution: 'Tartu Ülikool',
        lecturer: [
          { given: 'Pelle', family: 'Jakovits' },
          { given: 'Ilja', family: 'Livenson' },
          { given: 'Sander', family: 'Kuusemets' },
        ],
        free_material: {
          'Lecture slides': [
            { link: 'https://courses.cs.ut.ee/2025/kubecloud/fall/Main/Lectures', display_text: 'Lecture slides by week (Fall 2025)', 'Content-Type': 'text/html' },
          ],
          'Lab guides': [
            { link: 'https://k8s.cs.ut.ee/', display_text: 'Labs 1–13', 'Content-Type': 'text/html' },
          ],
        },
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
