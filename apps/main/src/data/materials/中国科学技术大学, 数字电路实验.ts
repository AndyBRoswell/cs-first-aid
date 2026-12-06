import * as types_data from '@cs-first-aid/bibkit/types/data'
import * as CSL from '@cs-first-aid/bibkit/CSL'

export const entries = [
  {
    id: [],
    material: {
      type: 'webpage',
      title: '数字电路实验',
      genre: '实验指导',
      issued: { 'date-parts': [ [ 2026 ] ] },
      version: '2026',
      language: 'zh-CN',
      URL: 'https://soc.ustc.edu.cn/Digital/',
      accessed: { 'date-parts': [ [ 2026, 12, 6 ] ] },
      custom: {
        institution: '中国科学技术大学',
        free_material: [
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab1/intro/', display_text: 'Lab 1 · Verilog', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab2/intro/', display_text: 'Lab 2 · Simulation', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab3/intro/', display_text: 'Lab 3 · FPGA', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab4/combinational/', display_text: 'Lab 4 · Combinational Logic', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab5/sequential/', display_text: 'Lab 5 · Sequential Logic', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab6/adder/', display_text: 'Lab 6 · Adders', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab7/multiplication/', display_text: 'Lab 7 · Multipliers', 'Content-Type': 'text/html' },
          { link: 'https://soc.ustc.edu.cn/Digital/2026/lab8/intro/', display_text: 'Lab 8 · 综合实验', 'Content-Type': 'text/html' },
        ],
      } satisfies CSL.Custom,
    } satisfies types_data.Material,
  },
] satisfies types_data.Entry[]
