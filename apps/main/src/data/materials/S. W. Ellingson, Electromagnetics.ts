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
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/9c823491-b65b-4884-a6cb-8221febf270f/content', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/d275ff31-6bf9-48a8-8145-14cd9197f853/content', display_text: 'Screen-reader-friendly PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://ellingsonvt.info/oem/Vol1_errata.txt', display_text: 'Errata', 'Content-Type': 'text/plain' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/f3b03e06-e465-468b-a568-71b04624584d/content', display_text: 'Problems (v1.3)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/1839ddb8-6744-4640-8d01-dc5dbe8176da/content', display_text: 'Solutions (v1.3)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/2064b0e4-c3d3-43ce-ba5e-b98d48451dba/content', display_text: 'LaTeX source (ZIP)', 'Content-Type': 'application/zip' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/1ab0c1d7-13e8-42ea-80b1-a91f0d11757a/content', display_text: 'Figures (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/3baf21a6-2f91-417c-97c1-49ac82cff0b8/content', display_text: 'Figures (PowerPoint)', 'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation' },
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
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/0a2690e9-be2c-4b50-802d-c74d6e77560f/content', display_text: 'PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/d9158fe6-a030-480e-a93d-8abe6a72be1b/content', display_text: 'Screen-reader-friendly PDF', 'Content-Type': 'application/pdf' },
          { link: 'https://ellingsonvt.info/oem/Vol2_errata.txt', display_text: 'Errata', 'Content-Type': 'text/plain' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/5165cfbf-43d1-450a-b161-1166784e6631/content', display_text: 'Problems (v1.0)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/25506052-6990-4843-b1d3-0c0512566b25/content', display_text: 'Solutions (v1.0)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/518a250a-272c-43f1-bb14-40a21e9c4bf3/content', display_text: 'LaTeX source (ZIP)', 'Content-Type': 'application/zip' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/f56301d7-1873-485f-bf76-7926163f1dc2/content', display_text: 'Figures (PDF)', 'Content-Type': 'application/pdf' },
          { link: 'https://vtechworks.lib.vt.edu/server/api/core/bitstreams/2bd34f41-ce24-4909-b785-f335af57fa51/content', display_text: 'Figures (PowerPoint)', 'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation' },
          { link: 'https://ellingsonvt.info/oem/', display_text: 'Open Electromagnetics Project', 'Content-Type': 'text/html' },
        ],
        variant: [
          { type: 'book', medium: 'Paperback', ISBN: '9781949373912' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
