import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'
import * as util from '@cs-first-aid/util'

export const info = {
  canonical_name: '信号与系统',
  name: [ '信号与系统', ],
  material: {
    reference: {
      text: {
        en: [
        ...catalog.filter(item => item.type === 'book' && util.ieq(item.title!, 'Signals and Systems') && item.author?.some(author => author.family === 'Adams') && item.edition === '6.0', { count: 1 }),
        ...catalog.filter(item => item.type === 'book' && util.ieq(item.title!, 'Signals and Systems') && item.author?.some(author => author.family === 'Oppenheim') && item.edition === 2, { count: 1 }),
        ...catalog.filter(item => item.type === 'book' && item.title === 'Signals and Systems: Theory and Applications' && item.author?.some(author => author.family === 'Ulaby') && item.edition === 2, { count: 1 }),
        ...catalog.filter(item => item.type === 'book' && item.title === 'Signals and Systems' && item.publisher === 'Engineering LibreTexts', { count: 1 }),
        ...catalog.filter(item => item.type === 'book' && item.title === 'Structure and Interpretation of Signals and Systems' && item.edition === 2, { count: 1 }),
        ]
      },
      lab: {
        zh: [
          ...catalog.filter(item => item.type === 'document' && item.title === '“信号与系统”实验指导书' && item.custom?.institution === '中国传媒大学', { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'document' && item.title === 'ECE 3054: Signals, Systems, and Transforms: Lab Manual', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Open Signals and Systems Laboratory Exercises' && item.edition === 2, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Laboratory Manual to Accompany Structure and Interpretation of Signals and Systems', { count: 1 }),
        ],
      },
    },
  },
} satisfies types_data.Course
