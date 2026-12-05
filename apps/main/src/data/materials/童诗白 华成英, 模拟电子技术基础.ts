import * as types_data from '@cs-first-aid/bibkit/types/data'

export const entries = [
  {
    id: [],
    material: {
      type: 'book',
      title: '模拟电子技术基础',
      author: [ { family: '童', given: '诗白' }, { family: '华', given: '成英' } ],
      editor: [ { family: '华', given: '成英' } ],
      edition: 6,
      medium: '平装',
      dimensions: '16开',
      publisher: '高等教育出版社',
      issued: { 'date-parts': [ [ 2023, 2, 21 ] ] },
      ISBN: '978-7-04-059533-8',
      'number-of-pages': 528,
      language: 'zh-CN',
      note: '清华大学电子学教研组 编 原著 童诗白 华成英 主编 华成英 参编 叶朝辉',
      URL: 'https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=67c1ed22e119ac972988a7d0',
      accessed: { 'date-parts': [ [ 2026, 12, 5 ] ] },
      custom: {
        'printing-date': { 'date-parts': [ [ 2026, 8 ] ] },
        URL: [
          { link: 'https://www.hep.com.cn/recommend/show/F3J4J4QND', display_text: '高等教育出版社' }, // Full contributor credits.
        ],
      },
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
