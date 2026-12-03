import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'
import * as catalog from '@cs-first-aid/bibkit/catalog'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Laboratory Manual for AC Electrical Circuit Analysis',
      author: [ { given: 'James M.', family: 'Fiore' } ],
      genre: 'Laboratory manual',
      version: '2.3.7',
      publisher: 'James M. Fiore via dissidents',
      issued: { 'date-parts': [ [ 2024, 10, 14 ] ] },
      ISBN: '9781796526639',
      'number-of-pages': 98,
      language: 'en',
      URL: 'https://www.jimfiore.org/Books.html',
      accessed: { 'date-parts': [ [ 2026, 12, 3 ] ] },
      custom: {
        free_material: [
          { link: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Laboratory_Manual_-_AC_Electrical_Circuit_Analysis_(Fiore)', display_text: 'LibreTexts (HTML)', 'Content-Type': 'text/html' },
          { link: 'https://jimfiore.org/books/LaboratoryManualForACElectricalCircuits.pdf', display_text: 'PDF', 'Content-Type': 'application/pdf' }, // Version, revision date, ISBN, publisher and pagination.
          { link: 'https://www.jimfiore.org/books/LaboratoryManualForACElectricalCircuits.odt', display_text: 'ODT', 'Content-Type': 'application/vnd.oasis.opendocument.text' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]

export function resolve_relations(): void {
  const material: types_data.Material = entries[0]!.material
  material.custom!.companion_to = catalog.filter(
    item => item.type === 'book' && item.title === 'AC Electrical Circuit Analysis: A Practical Approach',
    { count: 1 }
  )
}
