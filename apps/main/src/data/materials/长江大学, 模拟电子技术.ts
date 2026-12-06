import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

const accessed = { 'date-parts': [ [ 2026, 12, 6 ] ] } satisfies CSL.Date_Variable

export const entries = [
  {
    id: [],
    material: {
      type: 'document',
      title: '模拟电子技术课件（电类）',
      genre: '课件',
      medium: 'PPT',
      language: 'zh-CN',
      issued: { 'date-parts': [ [ 2017, 2, 1 ] ] },
      URL: 'https://sfzx.yangtzeu.edu.cn/info/1029/1001.htm',
      accessed,
      custom: {
        institution: '长江大学',
        free_material: [
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/2/D1/4C/04CC55640BC1FC6AE848286D73A_7C604E6F_5EC00.ppt?e=.ppt',
            display_text: '1 绪论 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/4/9A/EB/B8FCED32603F8659C89DA462F02_AB926E61_1EE800.ppt?e=.ppt',
            display_text: '2 集成运放及其基本应用 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/B/E2/36/5F679AEFB6DED28A2420474B8CD_0E9F9529_FA400.ppt?e=.ppt',
            display_text: '3 二极管及其基本应用 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/F/A6/E9/25E2927BEAA02A7A31521E23584_4F389298_3AF600.ppt?e=.ppt',
            display_text: '4 晶体三极管及其基本放大电路 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/2/4C/8B/D54F996D77E52EF83D457D694A9_2EA53A81_106C00.ppt?e=.ppt',
            display_text: '5 场效应管及其基本放大电路 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/6/9B/19/7266DF617F782D201DB9072714B_866C104E_362400.ppt?e=.ppt',
            display_text: '6 集成运算放大电路 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/5/CD/73/EC018ADD2802D2802063E1EDF94_624AD787_36AC00.ppt?e=.ppt',
            display_text: '7 放大电路中的反馈 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/4/0B/0B/3B6726C8DE403509C26353DC270_1220657E_1AF200.ppt?e=.ppt',
            display_text: '8 信号的运算和滤波 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/E/D5/C3/C9781B75E11AD08CF128209D796_7F107686_30F600.ppt?e=.ppt',
            display_text: '9 波形发生与变换电路 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/0/5C/82/E48D492CBB574B5FDA75AA6E175_D2DD62A5_253E00.ppt?e=.ppt',
            display_text: '10 直流电源 (PPT)',
            'Content-Type': 'application/vnd.ms-powerpoint',
            accessed,
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
  {
    id: [],
    material: {
      type: 'document',
      title: '模拟电子技术实验指导书（电子信息类）',
      editor: [ { literal: '长江大学电子信息学院实验中心' } ],
      genre: '实验指导',
      medium: 'PDF',
      'number-of-pages': 56,
      language: 'zh-CN',
      URL: 'https://sfzx.yangtzeu.edu.cn/info/1032/1031.htm',
      accessed,
      custom: {
        institution: '长江大学',
        free_material: [
          {
            link: 'https://sfzx.yangtzeu.edu.cn/__local/2/CF/40/1892246BBEFDF471EDC647885B6_935629C0_1A4915.pdf?e=.pdf',
            display_text: '实验指导书 (PDF)',
            'Content-Type': 'application/pdf',
            note: '含 7 项实验。',
            accessed,
          },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
