import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Signals and Systems',
      author: [ { literal: 'Richard Baraniuk et al.' } ],
      publisher: 'Engineering LibreTexts',
      language: 'en',
      URL: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Signals_and_Systems_(Baraniuk_et_al.)',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'Rice University',
        license: 'CC-BY-3.0',
        modified: { 'date-parts': [ [ 2025, 6, 25 ] ] },
        free_material: [
          {
            link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Signals_and_Systems_(Baraniuk_et_al.)/00:_Front_Matter/03:_Table_of_Contents',
            display_text: 'Read online (HTML)',
            'Content-Type': 'text/html',
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
