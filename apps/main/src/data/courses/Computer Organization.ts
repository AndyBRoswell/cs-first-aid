import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'

export const info = {
  canonical_name: '计算机组成原理',
  name: [ '计算机组成原理', 'Computer Organization' ],
  material: {
    text: { en: [
      ...catalog.filter(item => item.type === 'book' && item.title === 'Computer Organization and Design ARM Edition' && item.edition === 1, { count: 1 }),
      ...catalog.filter(item => item.type === 'book' && item.title === 'Computer Organization and Design RISC-V Edition' && item.edition === 1, { count: 1 }),
      ...catalog.filter(item => item.type === 'book' && item.title === 'Computer Organization and Design RISC-V Edition' && item.edition === 2, { count: 1 }),
    ] },
    reference: {
      text: {
        zh: [
          ...catalog.filter(item => item.type === 'book' && item.title === '计算机组成原理' && item.author?.some(author => author.family === '唐' && author.given === '朔飞') && item.edition === 3, { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === "Computer Systems: A Programmer's Perspective" && item.author?.some(author => author.family === 'Bryant'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Computer Organization and Design MIPS Edition' && item.edition === 6, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Operating Systems: Three Easy Pieces', { count: 1 }),
        ],
      },
      guide: { zh: [
        ...catalog.filter(item => item.type === 'book' && item.title === '计算机组成原理——学习指导与习题解答' && item.author?.some(author => author.family === '唐' && author.given === '朔飞'), { count: 1 }),
      ] },
      lecture_notes_and_slides: { en: [
        ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Lecture slides' && item.section === 'Chapters 6–7, 9 and Appendix C', { count: 1 }),
      ] },
      course: {
        XB_40009: { en: [
          ...catalog.filter(item => item.type === 'webpage' && item.title === 'Computer Organization' && item.number === 'XB_40009' && item.version === '2026–2027', { count: 1 }),
        ] },
        'CSE 598 Rev&PA': { en: [
          ...catalog.filter(item => item.type === 'webpage' && item.URL === 'https://pwn.college/reversing-hell/', { count: 1 }),
          ...catalog.filter(item => item.type === 'document' && item.URL === 'https://pwn.college/reversing-hell/memory/', { count: 1 }),
        ] },
      },
      lab: { en: [
        ...catalog.filter(item => item.type === 'document' && item.title === 'CO Lab Manual' && item.number === 'XB_40009' && item.version === '2025–2026', { count: 1 }),
        ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Laboratory handouts' && item.section === 'Labs 6–11', { count: 1 }),
      ] },
      problem_set: { en: [
        ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Problem sets' && item.section === 'Problem Sets 7–10', { count: 1 }),
      ] },
      topic: {
        processors_and_microarchitectures: {
          en: [
            ...catalog.filter(item => item.type === 'webpage' && item.title === 'List of AMD CPU microarchitectures' && item['container-title'] === 'Wikipedia', { count: 1 }),
            ...catalog.filter(item => item.type === 'webpage' && item.title === 'List of Intel CPU microarchitectures' && item['container-title'] === 'Wikipedia', { count: 1 }),
            ...catalog.filter(item => item.type === 'webpage' && item.title === 'List of ARM processors' && item['container-title'] === 'Wikipedia', { count: 1 }),
          ],
        },
      },
    },
  },
} satisfies types_data.Course
