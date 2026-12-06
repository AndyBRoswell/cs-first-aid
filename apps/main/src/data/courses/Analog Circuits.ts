import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'

export const info = {
  canonical_name: '模拟电路',
  name: [ '模拟电路', '模拟电子技术', 'Analog Circuits' ],
  material: {
    reference: {
      text: {
        zh: [
          ...catalog.filter(item => item.type === 'book' && item.title === '模拟电子技术基础' && item.edition === 6 && item.author?.some(author => author.family === '童' && author.given === '诗白'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === '新概念模拟电路' && item.author?.some(author => author.family === '杨' && author.given === '建国'), { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'Fundamentals of Microelectronics' && item.author?.some(author => author.family === 'Razavi'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Semiconductor Devices: Theory and Application', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Operational Amplifiers & Linear Integrated Circuits: Theory and Application', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Lessons In Electric Circuits' && item.author?.some(author => author.family === 'Kuphaldt') && item.volume === 3, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Structured Electronics Design: A Conceptual Approach to Amplifier Design', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Basic Linear Design', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Op Amps for Everyone' && item.edition === 5, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Analog Engineer’s Circuit Cookbook: Amplifiers', { count: 1 }),
        ],
      },
      guide: {
        zh: [
          ...catalog.filter(item => item.type === 'document' && item.title === '模拟电子技术课件（电类）', { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'TI Precision Labs Lecture Manual', { count: 1 }),
        ],
      },
      lab: {
        zh: [
          ...catalog.filter(item => item.type === 'document' && item.title === '模拟电子技术实验指导书（电子信息类）', { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'Laboratory Manual for Semiconductor Devices: Theory and Application', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Laboratory Manual for Operational Amplifiers & Linear Integrated Circuits: Theory and Application', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Analog System Lab Kit PRO Manual', { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'TI Precision Labs – Op Amps: Lab Manual', { count: 1 }),
          ...catalog.filter(item => item.type === 'webpage' && item.title === 'ADALM2000 Based Lab Activity Material, Electronics I and II', { count: 1 }),
          ...catalog.filter(item => item.type === 'document' && item.title === '6.101: Introductory Analog Electronics Laboratory' && item.version === 'Spring 2020', { count: 1 }),
        ],
      },
    },
  },
} satisfies types_data.Course
