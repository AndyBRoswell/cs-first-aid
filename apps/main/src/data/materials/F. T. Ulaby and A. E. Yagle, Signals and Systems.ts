import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Signals and Systems: Theory and Applications',
      author: [ { given: 'Fawwaz T.', family: 'Ulaby' }, { given: 'Andrew E.', family: 'Yagle' } ],
      edition: 2,
      dimensions: '8 x 10',
      medium: 'Open Access',
      publisher: 'Michigan Publishing Services',
      issued: { 'date-parts': [ [ 2024, 4 ] ] },
      ISBN: '9781607858782',
      'number-of-pages': 670,
      language: 'en',
      URL: 'https://services.publishing.umich.edu/Books/S/Signals-and-Systems',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        variant: [
          {
            type: 'book',
            medium: 'Hardcover',
            ISBN: '9781607858799',
            issued: { 'date-parts': [ [ 2024, 5 ] ] },
          },
        ],
        free_material: [
          {
            link: 'https://docs.google.com/forms/d/e/1FAIpQLScRSK1-A5ZNGAezmNZCbDnehA2h03JphmmJTePN9Lz0_nu7ng/viewform',
            display_text: 'PDF request form',
            'Content-Type': 'text/html',
            note: 'Requires a course number and university name.',
          },
          { link: 'https://ss2-2e.eecs.umich.edu/', display_text: 'Companion exercises and simulations', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
