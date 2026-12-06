import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: '电磁场与电磁波实验指导书',
      editor: [ { given: '万强', family: '刘' } ],
      genre: '实验指导',
      issued: { 'date-parts': [ [ 2020, 10 ] ] },
      'number-of-pages': 17,
      language: 'zh-CN',
      custom: {
        institution: '山东理工大学电气与电子工程学院',
        free_material: [
          {
            link: 'https://dz.sdut.edu.cn/_upload/article/files/c4/ee/4cf4b9934e83899199811ea1286a/371a0743-8139-44e6-ba78-81a6337da466.pdf',
            display_text: 'PDF',
            'Content-Type': 'application/pdf',
            accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
