import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'
import * as catalog from '@cs-first-aid/bibkit/catalog'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Laboratory Manual for Operational Amplifiers & Linear Integrated Circuits: Theory and Application',
      author: [ { given: 'James M.', family: 'Fiore' } ],
      genre: 'Laboratory manual',
      edition: 3,
      version: '3.1.6',
      publisher: 'James M. Fiore via dissidents',
      issued: { 'date-parts': [ [ 2024, 10, 16 ] ] },
      ISBN: '9781796855623',
      'number-of-pages': 130,
      language: 'en',
      URL: 'https://www.jimfiore.org/Books.html',
      accessed: { 'date-parts': [ [ 2026, 12, 4 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.jimfiore.org/books/LaboratoryManualForOperationalAmplifiersAndLinearICs_3E.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Version, revision date, ISBN, publisher and pagination.
          { link: 'https://www.jimfiore.org/books/LaboratoryManualForOperationalAmplifiersAndLinearICs_3E.odt', display_text: 'ODT', 'Content-Type': 'application/vnd.oasis.opendocument.text' },
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Laboratory_Manual%3A__Operational_Amplifiers_and_Linear_Integrated_Circuits_(Fiore)', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

export function resolve_relations(): void {
  const material: types_data.Material = entries[0]!.material
  material.custom!.companion_to = catalog.filter(
    item => item.type === 'book' && item.title === 'Operational Amplifiers & Linear Integrated Circuits: Theory and Application',
    { count: 1 }
  )
}
