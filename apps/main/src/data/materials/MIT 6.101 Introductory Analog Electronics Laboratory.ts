import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

const accessed = { 'date-parts': [ [ 2026, 12, 6 ] ] } satisfies CSL.Date_Variable

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: '6.101: Introductory Analog Electronics Laboratory',
      genre: 'Laboratory handouts and lecture slides',
      medium: 'PDF and HTML',
      version: 'Spring 2020',
      issued: { 'date-parts': [ [ 2020 ] ], season: 1 },
      language: 'en',
      URL: 'https://web.mit.edu/6.101/www/s2020/main.html',
      accessed,
      custom: {
        institution: 'Massachusetts Institute of Technology',
        lecturer: [
          { given: 'Gim', family: 'Hom' },
          { given: 'Negar', family: 'Reiskarimian' },
        ],
        URL: [
          {
            link: 'https://web.mit.edu/6.101/www/s2020/announcements.shtml', // Lab 5–6 revision.
            display_text: 'Course announcements',
            'Content-Type': 'text/html',
            accessed,
          },
        ],
        free_material: [
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts.html',
            display_text: 'Handouts and lecture slides',
            'Content-Type': 'text/html',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab1.pdf',
            display_text: 'Lab 1 (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab2.pdf',
            display_text: 'Lab 2 (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab3.pdf',
            display_text: 'Lab 3 (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab3_part2.pdf',
            display_text: 'Lab 3, Part 2 — Teensy (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab4.pdf',
            display_text: 'Lab 4 (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab5.pdf',
            display_text: 'Lab 5 — hardware version (PDF)',
            'Content-Type': 'application/pdf',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/handouts/lab6.pdf',
            display_text: 'Labs 5–6 — remote version (PDF)',
            'Content-Type': 'application/pdf',
            note: 'Labs 5 and 6 were combined for remote instruction, with most work in LTspice.',
            accessed,
          },
          {
            link: 'https://web.mit.edu/6.101/www/s2020/finalproject.html',
            display_text: 'Final project instructions',
            'Content-Type': 'text/html',
            accessed,
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
