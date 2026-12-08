import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Essential Coding Theory',
      author: [
        { given: 'Venkatesan', family: 'Guruswami' },
        { given: 'Atri', family: 'Rudra' },
        { given: 'Madhu', family: 'Sudan' },
      ],
      genre: 'Draft',
      medium: 'eBook (PDF)',
      issued: { 'date-parts': [ [ 2025, 8, 26 ] ] },
      'number-of-pages': 566,
      language: 'en',
      URL: 'https://cse.buffalo.edu/faculty/atri/courses/coding-theory/book/',
      accessed: { 'date-parts': [ [ 2026, 12, 8 ] ] },
      custom: {
        license: 'CC-BY-NC-ND-3.0',
        free_material: [
          {
            link: 'https://cse.buffalo.edu/faculty/atri/courses/coding-theory/book/web-coding-book.pdf', // Page count for the standard draft.
            display_text: 'Standard draft (PDF)',
            'Content-Type': 'application/pdf',
            license: 'CC-BY-NC-ND-3.0',
            issued: { 'date-parts': [ [ 2025, 8, 26 ] ] },
            accessed: { 'date-parts': [ [ 2026, 12, 8 ] ] },
          },
          {
            link: 'https://cse.buffalo.edu/faculty/atri/courses/coding-theory/book/ada-coding-book.pdf',
            display_text: 'Accessibility-friendly draft (PDF)',
            note: 'Selected chapters and appendices',
            'Content-Type': 'application/pdf',
            license: 'CC-BY-NC-ND-3.0',
            issued: { 'date-parts': [ [ 2026, 4, 19 ] ] },
            accessed: { 'date-parts': [ [ 2026, 12, 8 ] ] },
          },
        ],
        variant: [
          {
            type: 'book',
            genre: 'Accessibility-friendly draft',
            issued: { 'date-parts': [ [ 2026, 4, 19 ] ] },
            'number-of-pages': 226,
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
