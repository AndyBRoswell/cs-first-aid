import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: 'Circuits Laboratory Companion',
      author: [ { given: 'Alexander', family: 'Ganago' }, { given: 'Jason Lee', family: 'Sleight' } ],
      genre: 'Laboratory manual',
      edition: 1,
      publisher: 'National Technology & Science Press',
      ISBN: '978-1-934891-06-3',
      language: 'en',
      note: 'Eleven laboratory exercises developed for Circuits by Fawwaz T. Ulaby and Michel M. Maharbiz, using NI Multisim, LabVIEW and NI ELVIS II.',
      URL: 'https://web.archive.org/web/20220705184332/http://www.ntspress.com/publications/circuits-laboratory-companion/',
      accessed: { 'date-parts': [ [ 2026, 12, 3 ] ] },
      custom: {
        URL: [
          { link: 'https://www.gcumedia.com/digital-resources/nts-press/2016/circuits-laboratory-companion_ebook_1e.php', display_text: 'Grand Canyon University' }, // Edition.
          { link: 'https://www.ni.com/gate/gb/GB_EKITANALOGCIRC/US', display_text: 'NI download page' }, // Official source for the student lab archive.
        ],
        free_material: [
          { link: 'https://download.ni.com/evaluation/academic/ekits/ganago_student_lab11.zip', display_text: 'Student labs 1–11 (ZIP)', 'Content-Type': 'application/zip' },
        ],
      },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
