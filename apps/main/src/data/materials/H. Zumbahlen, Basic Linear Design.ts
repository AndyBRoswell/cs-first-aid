import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Basic Linear Design',
      editor: [ { given: 'Hank', family: 'Zumbahlen' } ],
      publisher: 'Analog Devices',
      issued: { 'date-parts': [ [ 2007 ] ] },
      ISBN: '0-916550-28-1',
      language: 'en',
      URL: 'https://www.analog.com/en/resources/technical-books/linear-circuit-design-handbook.html',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.analog.com/media/en/training-seminars/design-handbooks/Basic-Linear-Design/Basic_Linear_Design.zip', display_text: 'Complete book (ZIP)', 'Content-Type': 'application/zip' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
