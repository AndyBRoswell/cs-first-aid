import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'

export const info = {
  canonical_name: '电磁场与电磁波',
  name: [ '电磁场与电磁波', '电磁场', '工程电磁场', '电磁场与波', 'Electromagnetics' ],
  material: {
    reference: {
      text: {
        en: [
          ...catalog.filter(item => item.type === 'book' && item.title === 'Engineering Electromagnetics' && item.author?.some(author => author.family === 'Hayt'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetics for Engineers' && item.author?.some(author => author.family === 'Ulaby') && item.edition === 2, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Fundamentals of Applied Electromagnetics' && item.author?.some(author => author.family === 'Ulaby') && item.edition === 8, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Field and Wave Electromagnetics' && item.author?.some(author => author.family === 'Cheng'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetics' && item.author?.some(author => author.family === 'Ellingson') && item.volume === 1, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetics' && item.author?.some(author => author.family === 'Ellingson') && item.volume === 2, { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetics and Applications' && item.author?.some(author => author.family === 'Staelin'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetic Field Theory: A Problem Solving Approach' && item.author?.some(author => author.family === 'Zahn'), { count: 1 }),
          ...catalog.filter(item => item.type === 'book' && item.title === 'Electromagnetic Fields and Energy' && item.author?.some(author => author.family === 'Haus'), { count: 1 }),
        ],
      },
      lab: {
        zh: [
          ...catalog.filter(item => item.type === 'document' && item.title === '电磁场与电磁波实验指导书' && item.custom?.institution === '山东理工大学电气与电子工程学院', { count: 1 }),
        ],
        en: [
          ...catalog.filter(item => item.type === 'document' && item.title === 'Electromagnetic Fields and Waves Laboratory Manual' && item.author?.some(author => author.family === 'Lieberman'), { count: 1 }),
        ],
      },
    },
  },
} satisfies types_data.Course
