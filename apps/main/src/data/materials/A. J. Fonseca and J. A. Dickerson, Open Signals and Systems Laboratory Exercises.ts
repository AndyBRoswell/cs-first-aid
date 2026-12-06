import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Open Signals and Systems Laboratory Exercises',
      author: [ { given: 'Aaron J.', family: 'Fonseca' }, { given: 'Julie A.', family: 'Dickerson' } ],
      genre: 'Laboratory manual',
      edition: 2,
      publisher: 'Iowa State University Digital Press',
      'publisher-place': 'Ames, IA',
      issued: { 'date-parts': [ [ 2024, 5, 21 ] ] },
      DOI: '10.31274/isudp.2024.155',
      'number-of-pages': 'xiv + 237',
      language: 'en',
      URL: 'https://www.iastatedigitalpress.com/plugins/books/155/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        license: 'CC-BY-NC-4.0',
        free_material: [
          { link: 'https://www.iastatedigitalpress.com/plugins/books/155/format/115/', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Author initials, publisher location and pagination.
          { link: 'https://www.iastatedigitalpress.com/plus/repository/view/2/', display_text: 'Supplementary files (ZIP download)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
