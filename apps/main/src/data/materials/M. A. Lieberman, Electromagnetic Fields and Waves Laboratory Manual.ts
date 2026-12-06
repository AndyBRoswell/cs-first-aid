import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

const manual_directory = 'https://people.eecs.berkeley.edu/~lieber/EE117ALab/'

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: 'Electromagnetic Fields and Waves Laboratory Manual',
      author: [ { given: 'Michael A.', family: 'Lieberman' } ],
      'collection-title': 'EECS 117A',
      genre: 'Laboratory manual',
      issued: { 'date-parts': [ [ 1998, 8, 14 ] ] },
      language: 'en',
      URL: manual_directory + 'EE117ALab.html',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: 'University of California, Berkeley',
        URL: [
          { link: 'https://people.eecs.berkeley.edu/~lieber/', display_text: 'Author homepage' }, // Full author name.
        ],
        free_material: [
          { link: manual_directory + 'node2.html', display_text: 'Lab 1 · Electrostatics analog', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node3.html', display_text: 'Lab 2 · Magnetic measurements', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node4.html', display_text: 'Lab 3 · Pulse propagation', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node5.html', display_text: 'Lab 4 · Microwave measurements', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node6.html', display_text: 'Lab 5 · Reflection and matching', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node7.html', display_text: 'Lab 6 · Plane waves', 'Content-Type': 'text/html' },
          { link: manual_directory + 'node8.html', display_text: 'Lab 7 · Antenna measurements', 'Content-Type': 'text/html' },
          { link: manual_directory + 'Electrostatics.html', display_text: 'Lab 8 · Electrostatics simulation', 'Content-Type': 'text/html' },
          { link: manual_directory + 'tline.html.htm', display_text: 'Lab 9 · Transmission line simulation', 'Content-Type': 'text/html' },
          { link: manual_directory + 'antennalab.htm', display_text: 'Lab 10 · Antenna and waveguide', 'Content-Type': 'text/html', note: 'The instructions are available, but the original embedded figures do not load.' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
