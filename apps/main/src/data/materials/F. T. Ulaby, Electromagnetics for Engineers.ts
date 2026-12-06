import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Electromagnetics for Engineers',
      author: [ { given: 'Fawwaz T.', family: 'Ulaby' } ],
      edition: 2,
      dimensions: '8 x 10',
      medium: 'Open Access',
      publisher: 'Michigan Publishing Services',
      issued: { 'date-parts': [ [ 2025, 3 ] ] },
      ISBN: '9781607859123',
      DOI: '10.3998/mpub.13073174',
      'number-of-pages': 412,
      language: 'en',
      URL: 'https://services.publishing.umich.edu/Books/E/Electromagnetics-for-Engineers2',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        URL: [
          { link: 'https://www.fulcrum.org/concern/monographs/r781wk11q', display_text: 'Fulcrum', accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] } }, // Full author name
        ],
        variant: [
          {
            type: 'book',
            medium: 'Hardcover',
            ISBN: '9781607859116',
            issued: { 'date-parts': [ [ 2025, 4 ] ] },
          },
        ],
        free_material: {
          Textbook: [
            {
              link: 'https://docs.google.com/forms/d/e/1FAIpQLSc9y8BHQfw761ZnyeJF1fPq36qBbdMXtHBClISSqwghd4a6Cg/viewform',
              display_text: 'PDF request form',
              'Content-Type': 'text/html',
              note: 'Requires a course number and university name.',
              accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
            },
          ],
          'Technology Briefs': [
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/techbriefs.html', display_text: 'Technology Briefs index', 'Content-Type': 'text/html' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/gps.pdf', display_text: 'Global Positioning System', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/tomo.pdf', display_text: 'X-Ray Computed Tomography', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/rsense.pdf', display_text: 'Resistive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/csense.pdf', display_text: 'Capacitive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/ncsense.pdf', display_text: 'Non-Contact Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/magnets.pdf', display_text: 'Electromagnets', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/record.pdf', display_text: 'Magnetic Recording', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/isense.pdf', display_text: 'Inductive Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/esense.pdf', display_text: 'EMF Sensors', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/lcd.pdf', display_text: 'Liquid Crystal Display', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/oven.pdf', display_text: 'Microwave Oven', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/lasers.pdf', display_text: 'Lasers', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/barcode.pdf', display_text: 'Bar Code Reader', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/sat.pdf', display_text: 'Communication Satellite', 'Content-Type': 'application/pdf' },
            { link: 'https://eme2e.eecs.umich.edu/techbriefs/radar.pdf', display_text: 'Radar Sensors', 'Content-Type': 'application/pdf' },
          ],
        },
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
