import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetics',
      author: [ { given: 'Steven W.', family: 'Ellingson' } ],
      volume: 1,
      medium: 'eBook (PDF)',
      publisher: 'VT Publishing',
      'publisher-place': 'Blacksburg, VA',
      issued: { 'date-parts': [ [ 2018, 8 ] ] },
      ISBN: '9780997920192',
      DOI: '10.21061/electromagnetics-vol-1',
      'number-of-pages': 225,
      language: 'en',
      URL: 'https://vtechworks.lib.vt.edu/items/6f75e22e-ea6a-48a3-b441-65ce5ebf5331',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        license: 'CC-BY-SA-4.0',
        free_material: [
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/d275ff31-6bf9-48a8-8145-14cd9197f853/content', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://ellingsonvt.info/oem/', display_text: 'Open Electromagnetics Project', 'Content-Type': 'text/html' },
        ],
        variant: [
          { type: 'book', medium: 'Paperback', ISBN: '9780997920185' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetics',
      author: [ { given: 'Steven W.', family: 'Ellingson' } ],
      volume: 2,
      medium: 'eBook (PDF)',
      publisher: 'Virginia Tech Publishing',
      'publisher-place': 'Blacksburg, VA',
      issued: { 'date-parts': [ [ 2020, 1 ] ] },
      ISBN: '9781949373929',
      DOI: '10.21061/electromagnetics-vol-2',
      'number-of-pages': 216,
      language: 'en',
      URL: 'https://vtechworks.lib.vt.edu/items/a8b62b35-3d88-4136-92be-f309749b1c67',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        license: 'CC-BY-SA-4.0',
        free_material: [
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/d9158fe6-a030-480e-a93d-8abe6a72be1b/content', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://ellingsonvt.info/oem/', display_text: 'Open Electromagnetics Project', 'Content-Type': 'text/html' },
        ],
        variant: [
          { type: 'book', medium: 'Paperback', ISBN: '9781949373912' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
