import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [ 'MIND' ],
    material: {
      type: 'dataset',
      title: 'MIND: MIcrosoft News Dataset',
      publisher: 'Microsoft Research',
      medium: 'TSV',
      language: 'en',
      URL: 'https://msnews.github.io/',
      accessed: { 'date-parts': [ [ 2026, 12, 8 ] ] },
      custom: {
        URL: [
          { link: 'https://github.com/msnews/MIND', display_text: 'GitHub' },
          { link: 'https://github.com/msnews/MIND/blob/master/MSR%20License_Data.pdf', display_text: 'Dataset license terms' },
        ],
        free_material: [
          { link: 'https://msnews.github.io/#getting-start', display_text: 'Official download page (MIND Large and Small)', license: 'Microsoft Research License Terms', accessed: { 'date-parts': [ [ 2026, 12, 8 ] ] } },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
