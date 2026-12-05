import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [ 'DDCA' ],
    material: {
      type: 'book',
      title: 'Digital Design and Computer Architecture',
      author: [ { given: 'David Money', family: 'Harris' }, { given: 'Sarah L.', family: 'Harris' } ],
      edition: 2,
      medium: 'Paperback',
      publisher: 'Morgan Kaufmann',
      issued: { 'date-parts': [ [ 2012, 8, 24 ] ] },
      ISBN: '9780123944245',
      language: 'en',
      URL: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture/harris/978-0-12-394424-5',
      accessed: { 'date-parts': [ [ 2026, 11, 21 ] ] },
      custom: {
        URL: [
          { link: 'https://pages.hmc.edu/harris/ddca/ddca2e/DDCA2e_Errata.pdf' }, // Full author names.
        ],
        free_material: [ { link: 'https://pages.hmc.edu/harris/ddca/ddca2e.html', display_text: 'Companion Resources' } ],
        variant: [ { type: 'book', medium: 'eBook', ISBN: '9780123978165' } ],
      },
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      type: 'book',
      title: 'Digital Design and Computer Architecture, RISC-V Edition',
      author: [ { given: 'Sarah L.', family: 'Harris' }, { given: 'David', family: 'Harris' } ],
      edition: 1,
      medium: 'eBook (EPUB 3, PDF, DRM-free)',
      publisher: 'Morgan Kaufmann',
      issued: { 'date-parts': [ [ 2021, 7, 12 ] ] },
      'number-of-pages': 592,
      ISBN: '9780128200650',
      DOI: '10.1016/C2019-0-00213-0',
      language: 'en',
      URL: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture-risc-v-edition/harris/978-0-12-820064-3',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        URL: [
          { link: 'https://www.schweitzer-online.de/ebook/Harris/Digital-Design-Computer-Architecture-RISC-V-Edition/9780128200650/A61513095/' }, // eBook publication date, page count, ISBN, and watermarked EPUB download.
          { link: 'https://www.sciencedirect.com/book/monograph/9780128200643/digital-design-and-computer-architecture' }, // Imprint and DOI.
        ],
        free_material: [
          { link: 'https://pages.hmc.edu/harris/ddca/ddcarv.html', display_text: 'Companion Resources' },
          { link: 'https://pages.hmc.edu/harris/ddca/ddcarv/DDCArv_LectureSlides.zip', display_text: 'Lecture slides including Chapter 8 (ZIP)', 'Content-Type': 'application/zip' },
        ],
        variant: [
          {
            type: 'book',
            medium: 'Paperback',
            ISBN: '9780128200643',
            issued: { 'date-parts': [ [ 2021, 10, 8 ] ] },
            URL: 'https://www.educate.elsevier.com/book/details/9780128200643',
          },
        ],
      },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
