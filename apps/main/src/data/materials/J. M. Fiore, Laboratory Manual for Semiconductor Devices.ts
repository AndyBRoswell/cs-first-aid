import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'
import * as catalog from '@cs-first-aid/bibkit/catalog'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Laboratory Manual for Semiconductor Devices: Theory and Application',
      author: [ { given: 'James M.', family: 'Fiore' } ],
      genre: 'Laboratory manual',
      version: '1.4.12',
      publisher: 'James M. Fiore via dissidents',
      issued: { 'date-parts': [ [ 2024, 10, 16 ] ] },
      ISBN: '9781796601947',
      'number-of-pages': 187,
      language: 'en',
      URL: 'https://www.jimfiore.org/Books.html',
      accessed: { 'date-parts': [ [ 2026, 12, 4 ] ] },
      custom: {
        free_material: [
          { link: 'https://www.jimfiore.org/books/LaboratoryManualForSemiconductorDevices.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Version, revision date, ISBN, publisher and pagination.
          { link: 'https://www.jimfiore.org/books/LaboratoryManualForSemiconductorDevices.odt', display_text: 'ODT', 'Content-Type': 'application/vnd.oasis.opendocument.text' },
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Laboratory_Manual_-_Semiconductor_Devices_-_Theory_and_Application_(Fiore)', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

export function resolve_relations(): void {
  const material: types_data.Material = entries[0]!.material
  material.custom!.companion_to = catalog.filter(
    item => item.type === 'book' && item.title === 'Semiconductor Devices: Theory and Application',
    { count: 1 }
  )
}
