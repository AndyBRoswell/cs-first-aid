import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: '新概念模拟电路',
      author: [ { family: '杨', given: '建国' } ],
      medium: '电子版',
      publisher: 'Analog Devices',
      issued: { 'date-parts': [ [ 2019, 7, 1 ] ] },
      'number-of-volumes': 5,
      'number-of-pages': 'v + 1073',
      language: 'zh-CN',
      URL: 'https://www.analog.com/cn/lp/forms/glp1-analog-circuit-compilation-yang.html',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        URL: [
          { link: 'https://ez.analog.com/cn/other/group/f/forum/113316/5-1', display_text: 'ADI 合集上线公告' }, // Publication date of the five-volume compilation.
        ],
        free_material: [
          { link: 'https://www.analog.com/media/cn/technical-documentation/e-book-yang/Analog-Circuit-compilation-yang.pdf', display_text: 'Complete PDF (archived ADI file)', 'Content-Type': 'application/pdf' }, // Pagination.
        ],
      },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
