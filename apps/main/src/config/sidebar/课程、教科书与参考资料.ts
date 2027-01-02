import type { SidebarItem } from "@/types/starlight.ts";
import * as badges from '@/components/badges.ts'
import * as release_stages from '@/html/release_stages.ts'
import * as subject_badges from '@/components/subject_badges.ts'

export const Courses_Textbooks_and_References = {
  label: '课程、教科书与参考资料',
  translations: {
    en: 'Courses, Textbooks and References',
  },
  items: [
    {
      label: '概览',
      translations: {
        en: 'Overview',
      },
      slug: 'courses-textbooks-and-references',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha.6', en: 'blank', })
      },
    },
    {
      label: '微积分',
      translations: {
        en: 'Calculus',
      },
      slug: 'courses-textbooks-and-references/calculus',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '数学分析',
      translations: {
        en: 'Mathematical Analysis',
      },
      slug: 'courses-textbooks-and-references/mathematical-analysis',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '线性代数',
      translations: {
        en: 'Linear Algebra',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/linear-algebra',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
        {
          label: '线性代数 I',
          translations: {
            en: 'Linear Algebra I',
          },
          slug: 'courses-textbooks-and-references/linear-algebra/i',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
        {
          label: '线性代数 II',
          translations: {
            en: 'Linear Algebra II',
          },
          slug: 'courses-textbooks-and-references/linear-algebra/ii',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
      ],
    },
    {
      label: '解析几何',
      translations: {
        en: 'Analytic Geometry',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '随机数学',
      translations: {
        en: 'Stochastic Mathematics',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: '',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
        {
          label: '概率论',
          translations: {
            en: 'Probability Theory',
          },
          slug: 'courses-textbooks-and-references/probability-theory',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
        {
          label: '数理统计',
          translations: {
            en: 'Mathematical Statistics',
          },
          slug: 'courses-textbooks-and-references/mathematical-statistics',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
        {
          label: '随机过程',
          translations: {
            en: 'Stochastic Processes',
          },
          slug: 'courses-textbooks-and-references/stochastic-processes',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
          },
        },
      ],
    },
    {
      label: '离散数学',
      translations: {
        en: 'Discrete Mathematics',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '数理逻辑',
          translations: {
            en: 'Mathematical Logic',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/mathematical-logic',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '集合论',
          translations: {
            en: 'Set Theory',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/set-theory',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '图论',
          translations: {
            en: 'Graph Theory',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/graph-theory',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '抽象代数',
          translations: {
            en: 'Abstract Algebra',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/abstract-algebra',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '组合数学',
          translations: {
            en: 'Combinatorics',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/combinatorics',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
        {
          label: '数论',
          translations: {
            en: 'Number Theory',
          },
          slug: 'courses-textbooks-and-references/discrete-mathematics/number-theory',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
          },
        },
      ],
    },
    {
      label: '复变函数',
      translations: {
        en: 'Complex Analysis',
      },
      slug: 'courses-textbooks-and-references/complex-analysis',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '积分变换',
      translations: {
        en: 'Integral Transforms',
      },
      slug: 'courses-textbooks-and-references/integral-transforms',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '实变函数',
      translations: {
        en: 'Real Analysis',
      },
      slug: 'courses-textbooks-and-references/real-analysis',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '测度论',
      translations: {
        en: 'Measure Theory',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '泛函分析',
      translations: {
        en: 'Functional Analysis',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '常微分方程',
      translations: {
        en: 'Ordinary Differential Equations',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '偏微分方程',
      translations: {
        en: 'Partial Differential Equations',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '拓扑学',
      translations: {
        en: 'Topology',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '微分几何',
      translations: {
        en: 'Differential Geometry',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '数值方法',
      translations: {
        en: 'Numerical Methods',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '有限元方法',
      translations: {
        en: 'Finite Element Method',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'Mech', 'Electrical', 'Electronics', 'Telecom', ], 'en'))
      },
    },
    {
      label: '最优化',
      translations: {
        en: 'Optimization',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '博弈论',
      translations: {
        en: 'Game Theory',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', ], 'en'))
      },
    },
    {
      label: '程序设计',
      translations: {
        en: 'Programming',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'C++ 程序设计',
          translations: {
            en: 'C++ Programming',
          },
          items: [
            {
              label: '概述',
              translations: {
                en: 'Overview',
              },
              slug: 'courses-textbooks-and-references/programming/cpp-programming',
              attrs: {
                'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
                'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
              },
            },
            {
              label: '程序设计入门（C++ 程序设计 I）',
              translations: {
                en: 'Introduction to Programming (C++ Programming I)',
              },
              slug: 'courses-textbooks-and-references/programming/cpp-programming/i',
              attrs: {
                'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
                'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
              },
            },
            {
              label: 'C++ 程序设计 II',
              translations: {
                en: 'C++ Programming II',
              },
              slug: 'courses-textbooks-and-references/programming/cpp-programming/ii',
              attrs: {
                'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
                'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
              },
            },
          ],
        },
        {
          label: 'C 语言程序设计',
          translations: {
            en: 'C Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/c-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: '汇编语言程序设计',
          translations: {
            en: 'Assembly Language Programming',
          },
          slug: 'courses-textbooks-and-references/programming/assembly-language-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Arch', 'Embedded', ], 'en'))
          },
        },
        {
          label: '裸机程序设计',
          translations: {
            en: 'Bare-Metal Programming',
          },
          slug: 'courses-textbooks-and-references/programming/bare-metal-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: 'C# 程序设计',
          translations: {
            en: 'C# Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/csharp-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-beta', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'Java 程序设计',
          translations: {
            en: 'Java Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/java-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'Kotlin 程序设计',
          translations: {
            en: 'Kotlin Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/kotlin-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'Python 程序设计',
          translations: {
            en: 'Python Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/python-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-beta', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'Rust 程序设计',
          translations: {
            en: 'Rust Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/rust-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: 'TypeScript 程序设计',
          translations: {
            en: 'TypeScript Programming Language',
          },
          slug: 'courses-textbooks-and-references/programming/typescript-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
          },
        },
        {
          label: 'Shell 程序设计',
          translations: {
            en: 'Shell Programming',
          },
          slug: 'courses-textbooks-and-references/programming/shell-programming',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'Sys', ], 'en'))
          },
        },
      ],
    },
    {
      label: '软件工程',
      translations: {
        en: 'Software Engineering',
      },
      slug: 'courses-textbooks-and-references/software-engineering',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
    {
      label: '软件架构',
      translations: {
        en: 'Software Architecture',
      },
      slug: 'courses-textbooks-and-references/software-architecture',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
    {
      label: '软件测试',
      translations: {
        en: 'Software Testing',
      },
      slug: 'courses-textbooks-and-references/software-testing',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
    {
      label: '图形用户界面',
      translations: {
        en: 'Graphical User Interfaces',
      },
      slug: 'courses-textbooks-and-references/graphical-user-interfaces',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'HCI', ], 'en'))
      },
    },
    {
      label: 'Web 开发',
      translations: {
        en: 'Web Development',
      },
      slug: 'courses-textbooks-and-references/web-development',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
    {
      label: '数据结构',
      translations: {
        en: 'Data Structures',
      },
      slug: 'courses-textbooks-and-references/data-structures',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-beta', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'TCS', ], 'en'))
      },
    },
    {
      label: '操作系统',
      translations: {
        en: 'Operating Systems',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/operating-systems',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: '操作系统 I',
          translations: {
            en: 'Operating Systems I',
          },
          slug: 'courses-textbooks-and-references/operating-systems/i',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: '操作系统 II',
          translations: {
            en: 'Operating Systems II',
          },
          slug: 'courses-textbooks-and-references/operating-systems/ii',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Embedded', ], 'en'))
          },
        },
        {
          label: '实时操作系统',
          translations: {
            en: 'Real-Time Operating Systems',
          },
          slug: 'courses-textbooks-and-references/operating-systems/real-time-operating-systems',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Embedded', ], 'en'))
          },
        },
      ],
    },
    {
      label: '计算机组成原理',
      translations: {
        en: 'Computer Organization',
      },
      slug: 'courses-textbooks-and-references/computer-organization',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Arch', 'Electronics', 'Embedded', ], 'en'))
      },
    },
    {
      label: '计算机体系结构',
      translations: {
        en: 'Computer Architecture',
      },
      slug: 'courses-textbooks-and-references/computer-architecture',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Arch', 'Electronics', 'Embedded', ], 'en'))
      },
    },
    {
      label: '数据库',
      translations: {
        en: 'Databases',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/databases',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'DB', ], 'en'))
          },
        },
        {
          label: '数据库 I',
          translations: {
            en: 'Databases I',
          },
          slug: 'courses-textbooks-and-references/databases/i',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'DB', ], 'en'))
          },
        },
        {
          label: '数据库 II',
          translations: {
            en: 'Databases II',
          },
          slug: 'courses-textbooks-and-references/databases/ii',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'DB', ], 'en'))
          },
        },
      ],
    },
    {
      label: '存储系统',
      translations: {
        en: 'Storage Systems',
      },
      slug: 'courses-textbooks-and-references/storage-systems',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'DB', ], 'en'))
      },
    },
    {
      label: '计算机网络',
      translations: {
        en: 'Computer Networks',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/computer-networks',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Net', ], 'en'))
          },
        },
        {
          label: '计算机网络 I',
          translations: {
            en: 'Computer Networks I',
          },
          slug: 'courses-textbooks-and-references/computer-networks/i',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Net', ], 'en'))
          },
        },
        {
          label: '计算机网络 II',
          translations: {
            en: 'Computer Networks II',
          },
          slug: 'courses-textbooks-and-references/computer-networks/ii',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Net', ], 'en'))
          },
        },
      ],
    },
    {
      label: '编译原理',
      translations: {
        en: 'Compiler Design',
      },
      items: [
        {
          label: '概述',
          translations: {
            en: 'Overview',
          },
          slug: 'courses-textbooks-and-references/compiler-design',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'TCS', ], 'en'))
          },
        },
        {
          label: '编译原理 I',
          translations: {
            en: 'Compiler Design I',
          },
          slug: 'courses-textbooks-and-references/compiler-design/i',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'TCS', ], 'en'))
          },
        },
        {
          label: '编译原理 II',
          translations: {
            en: 'Compiler Design II',
          },
          slug: '',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
            'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'TCS', ], 'en'))
          },
        },
      ],
    },
    {
      label: '安全编程',
      translations: {
        en: 'Secure Programming',
      },
      slug: 'courses-textbooks-and-references/secure-programming',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'InfoSec', ], 'en'))
      },
    },
    {
      label: '软件容器化',
      translations: {
        en: 'Software Containerization'
      },
      slug: 'courses-textbooks-and-references/software-containerization',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'SE', ], 'en'))
      },
    },
    {
      label: '形式语言与自动机',
      translations: {
        en: 'Formal Languages and Automata',
      },
      slug: 'courses-textbooks-and-references/formal-languages-and-automata',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
      },
    },
    {
      label: '工程制图',
      translations: {
        en: 'Engineering Drawing',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Mechanical', 'Electrical', 'Electronics', ], 'en'))
      },
    },
    {
      label: '电路分析',
      translations: {
        en: 'Circuit Analysis',
      },
      slug: 'courses-textbooks-and-references/circuit-analysis',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', ], 'en'))
      },
    },
    {
      label: '模拟电路',
      translations: {
        en: 'Analog Circuits',
      },
      slug: 'courses-textbooks-and-references/analog-circuits',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', 'Microelectronics', ], 'en'))
      },
    },
    {
      label: '数字电路',
      translations: {
        en: 'Digital Circuits',
      },
      slug: 'courses-textbooks-and-references/digital-circuits',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Electrical', 'Electronics', 'Microelectronics', ], 'en'))
      },
    },
    {
      label: '数字验证',
      translations: {
        en: 'Digital Verification',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Electronics', 'Microelectronics', ], 'en'))
      },
    },
    {
      label: 'PCB 设计',
      translations: {
        en: 'PCB Design',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', ], 'en'))
      },
    },
    {
      label: '信号与系统',
      translations: {
        en: 'Signals and Systems',
      },
      slug: 'courses-textbooks-and-references/signals-and-systems',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Signal', 'Control', 'Electronics', ], 'en'))
      },
    },
    {
      label: '电磁场与电磁波',
      translations: {
        en: 'Electromagnetics',
      },
      slug: 'courses-textbooks-and-references/electromagnetics',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Telecom', 'Electronics', ], 'en'))
      },
    },
    {
      label: '自动控制原理',
      translations: {
        en: 'Control Systems',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Control', 'Electronics', ], 'en'))
      },
    },
    {
      label: '数字信号处理',
      translations: {
        en: 'Digital Signal Processing',
      },
      slug: 'courses-textbooks-and-references/digital-signal-processing',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Signal', 'Electronics', ], 'en'))
      },
    },
    {
      label: '电力系统分析',
      translations: {
        en: 'Power System Analysis',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', ], 'en'))
      },
    },
    {
      label: '电力电子技术',
      translations: {
        en: 'Power Electronics',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', ], 'en'))
      },
    },
    {
      label: '电机学',
      translations: {
        en: 'Electromechanics',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', ], 'en'))
      },
    },
    {
      label: '电力系统继电保护原理',
      translations: {
        en: 'Principles of Power System Protection',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', ], 'en'))
      },
    },
    {
      label: '高电压技术',
      translations: {
        en: 'High Voltage Engineering',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', ], 'en'))
      },
    },
    {
      label: '电气测量',
      translations: {
        en: 'Electrical Measurements',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', ], 'en'))
      },
    },
    {
      label: '储能技术',
      translations: {
        en: 'Energy Storage Technology',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', ], 'en'))
      },
    },
    {
      label: '过程控制',
      translations: {
        en: 'Process Control',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electronics', 'Control', ], 'en'))
      },
    },
    {
      label: '虚拟仪器',
      translations: {
        en: 'Virtual Instruments',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electronics', 'Control', ], 'en'))
      },
    },
    {
      label: '现代控制理论',
      translations: {
        en: 'Modern Control Theory',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Electronics', 'Control', ], 'en'))
      },
    },
    {
      label: '运动控制',
      translations: {
        en: 'Motion Control',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electrical', 'Control', ], 'en'))
      },
    },
    {
      label: '智能控制',
      translations: {
        en: 'Intelligent Control',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Control', 'AI', ], 'en'))
      },
    },
    {
      label: '设计模式',
      translations: {
        en: 'Design Patterns',
      },
      slug: 'courses-textbooks-and-references/design-patterns',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
    {
      label: '算法分析与设计',
      translations: {
        en: 'Algorithm Analysis and Design',
      },
      slug: 'courses-textbooks-and-references/algorithm-analysis-and-design',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'TCS', ], 'en'))
      },
    },
    {
      label: '计算几何',
      translations: {
        en: 'Computational Geometry',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', ], 'en'))
      },
    },
    {
      label: '分布式系统',
      translations: {
        en: 'Distributed Systems',
      },
      slug: 'courses-textbooks-and-references/distributed-systems',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', ], 'en'))
      },
    },
    {
      label: '并行与分布式计算',
      translations: {
        en: 'Parallel and Distributed Computing',
      },
      slug: 'courses-textbooks-and-references/parallel-and-distributed-computing',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'Arch', ], 'en'))
      },
    },
    {
      label: '传感器技术',
      translations: {
        en: 'Sensor Technology',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Electronics', 'Signal', ], 'en'))
      },
    },
    {
      label: '现代通信',
      translations: {
        en: 'Communications',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Telecom', 'Signal', 'Electronics', ], 'en'))
      },
    },
    {
      label: '工业通信',
      translations: {
        en: 'Industrial Communications',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Telecom', 'Control', 'Embedded', ], 'en'))
      },
    },
    {
      label: '数字图像处理',
      translations: {
        en: 'Digital Image Processing',
      },
      slug: 'courses-textbooks-and-references/digital-image-processing',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Signal', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '计算机视觉',
      translations: {
        en: 'Computer Vision',
      },
      slug: 'courses-textbooks-and-references/computer-vision',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', 'Signal', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '自然语言处理',
      translations: {
        en: 'Natural Language Processing',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', ], 'en'))
      },
    },
    {
      label: '计算机图形学',
      translations: {
        en: 'Computer Graphics',
      },
      slug: 'courses-textbooks-and-references/computer-graphics',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '数据采集与分析',
      translations: {
        en: 'Data Acquisition and Analysis',
      },
      slug: 'courses-textbooks-and-references/data-acquisition-and-analysis',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'DataSci', 'DE', ], 'en'))
      },
    },
    {
      label: '模式识别',
      translations: {
        en: 'Pattern Recognition',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', ], 'en'))
      },
    },
    {
      label: '机器学习',
      translations: {
        en: 'Machine Learning',
      },
      slug: 'courses-textbooks-and-references/machine-learning',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', ], 'en'))
      },
    },
    {
      label: '信息检索',
      translations: {
        en: 'Information Retrieval',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', ], 'en'))
      },
    },
    {
      label: '知识图谱',
      translations: {
        en: 'Knowledge Graphs',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', 'DB', ], 'en'))
      },
    },
    {
      label: '数据挖掘',
      translations: {
        en: 'Data Mining',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'AI', 'DB', ], 'en'))
      },
    },
    {
      label: '信息论',
      translations: {
        en: 'Information Theory',
      },
      slug: 'courses-textbooks-and-references/information-theory',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', 'Telecom', 'Electronics', ], 'en'))
      },
    },
    {
      label: '编码理论',
      translations: {
        en: 'Coding Theory',
      },
      slug: 'courses-textbooks-and-references/coding-theory',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'Math', 'CS', 'TCS', 'Telecom', 'Electronics', ], 'en'))
      },
    },
    {
      label: '密码学',
      translations: {
        en: 'Cryptography',
      },
      slug: 'courses-textbooks-and-references/cryptography',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'InfoSec', 'Math', 'TCS', ], 'en'))
      },
    },
    {
      label: '数据压缩',
      translations: {
        en: 'Data Compression',
      },
      slug: 'courses-textbooks-and-references/data-compression',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'TCS', 'Signal', ], 'en'))
      },
    },
    {
      label: '音频处理',
      translations: {
        en: 'Audio Processing',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Signal', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '视频处理',
      translations: {
        en: 'Video Processing',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Signal', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '多媒体通信',
      translations: {
        en: 'Multimedia Communications',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Net', 'Telecom', 'Multimedia', ], 'en'))
      },
    },
    {
      label: '程序设计语言理论',
      translations: {
        en: 'Programming Language Theory',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'TCS', ], 'en'))
      },
    },
    {
      label: '二进制漏洞利用',
      translations: {
        en: 'Binary Exploitation',
      },
      slug: 'courses-textbooks-and-references/binary-exploitation',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'InfoSec', ], 'en'))
      },
    },
    {
      label: 'Web 安全',
      translations: {
        en: 'Web Security',
      },
      slug: 'courses-textbooks-and-references/web-security',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', 'InfoSec', ], 'en'))
      },
    },
    {
      label: '网络安全',
      translations: {
        en: 'Network Security',
      },
      slug: 'courses-textbooks-and-references/network-security',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Net', 'InfoSec', ], 'en'))
      },
    },
    {
      label: '软件逆向工程',
      translations: {
        en: 'Software Reverse Engineering',
      },
      slug: 'courses-textbooks-and-references/software-reverse-engineering',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Sys', 'InfoSec', ], 'en'))
      },
    },
    {
      label: '硬件安全',
      translations: {
        en: 'Hardware Security',
      },
      slug: 'courses-textbooks-and-references/hardware-security',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'Arch', 'Electronics', 'InfoSec', ], 'en'))
      },
    },
    {
      label: '数据隐私',
      translations: {
        en: 'Data Privacy',
      },
      slug: 'courses-textbooks-and-references/data-privacy',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'InfoSec', 'DB', ], 'en'))
      },
    },
    {
      label: '信息隐藏技术',
      translations: {
        en: 'Information Hiding',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'InfoSec', 'Signal', 'Multimedia', ], 'en'))
      },
    },
    {
      label: 'Android 开发',
      translations: {
        en: 'Android Development',
      },
      slug: 'courses-textbooks-and-references/android-development',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-alpha', en: 'blank', }),
        'data-badges': badges.to_HTML_attr(subject_badges.find_many([ 'CS', 'SE', ], 'en'))
      },
    },
  ],
} satisfies SidebarItem
