import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'

export const info = {
  canonical_name: '数字电路',
  name: [ '数字电路', '数字电子技术', '数字电子学', '数字逻辑', '数字逻辑电路', ],
  material: {
    reference: {
      text: {
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'Digital Design, Global Edition' && item.author?.some(author => author.family === 'Mano'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'An Animated Introduction to Digital Logic Design' && item.edition === 2 && item.author?.some(author => author.family === 'Carpinelli'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Lessons In Electric Circuits' && item.author?.some(author => author.family === 'Kuphaldt') && item.volume === 4, { count: 1 }),
        ],
      },
      lecture_notes_and_slides: {
        en: [
          ...catalog.filter(item => item.type === 'document' && item.title === 'Design of Digital Systems' && item.number === 'EE/CSE 371' && item.version === 'Spring 2026', { count: 1 }),
          ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Lecture slides' && item.section === 'Chapters 1–5', { count: 1 }),
        ],
      },
      lab: {
        zh: [
          ...catalog.filter(item => item.type === 'webpage' && item.title === '数字电路实验' && item.custom?.institution === '中国科学技术大学' && item.version === '2026', { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'Theory of Digital Systems Laboratory Manual' && item.author?.some(author => author.family === 'Roosta'), { count: 1 }),
          ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Laboratory handouts' && item.section === 'Labs 1–5', { count: 1 }),
        ],
      },
      problem_set: {
        en: [
          ...catalog.filter(item => item.type === 'document' && item.number === 'E85' && item.genre === 'Problem sets' && item.section === 'Problem Sets 1–6', { count: 1 }),
        ],
      },
      tutorial: {
        systemverilog: {
          en: [
            ...catalog.filter(item => item.type === 'webpage' && item.title === 'SystemVerilog for RTL Modeling, Simulation, and Verification' && item.author?.some(author => author.family === 'Zhang'), { count: 1 }),
            ...catalog.filter(item => item.type === 'webpage' && item.title === 'SystemVerilog Tutorial' && item['container-title'] === 'Verification Guide', { count: 1 }),
          ],
        },
      },
    },
  },
} satisfies types_data.Course
