import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: '“信号与系统”实验指导书',
      genre: '实验指导',
      'number-of-pages': 34,
      language: 'zh-CN',
      custom: {
        institution: '中国传媒大学',
        free_material: [
          {
            link: 'https://mtec.cuc.edu.cn/_upload/article/files/84/2c/6ca791f6411fbd291cdc90cdd4a7/288def80-7872-40ee-8d60-6041fdfc1228.pdf',
            display_text: 'PDF',
            'Content-Type': 'application/pdf',
            note: '课程 105002，含 8 个 MATLAB 实验。',
            accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
