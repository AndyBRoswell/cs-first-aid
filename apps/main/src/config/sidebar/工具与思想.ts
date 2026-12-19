import type { SidebarItem } from "@/types/starlight.ts";
import * as release_stages from '@/html/release_stages.ts'

export const Tools_and_Ideas = {
  label: '工具与思想',
  translations: {
    en: 'Tools and Ideas',
  },
  items: [
    {
      label: '概述',
      translations: {
        en: 'Overview',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
      },
    },
    {
      label: '自学',
      translations: {
        en: 'Self-Learning',
      },
      slug: 'tools-and-ideas/self-learning',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-alpha', en: 'blank', })
      },
    },
    {
      label: '计算机',
      translations: {
        en: 'Computers'
      },
      items: [
        {
          label: '概览',
          translations: {
            en: 'Overview',
          },
          slug: 'tools-and-ideas/computers',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: 'CPU',
          translations: {
            en: 'CPUs',
          },
          slug: 'tools-and-ideas/computers/cpus',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: 'GPU',
          translations: {
            en: 'GPUs',
          },
          slug: 'tools-and-ideas/computers/gpus',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '内存',
          translations: {
            en: 'Memory',
          },
          slug: 'tools-and-ideas/computers/memory',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '硬盘',
          translations: {
            en: 'Disks',
          },
          slug: 'tools-and-ideas/computers/disks',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '显示',
          translations: {
            en: 'Displays',
          },
          slug: 'tools-and-ideas/computers/displays',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-beta', en: 'blank', })
          },
        },
        {
          label: 'I / O 接口',
          translations: {
            en: 'I / O Interfaces',
          },
          slug: 'tools-and-ideas/computers/io',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '电源',
          translations: {
            en: 'Power Supplies',
          },
          slug: 'tools-and-ideas/computers/power-supplies',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '操作系统',
          translations: {
            en: 'Operating Systems',
          },
          slug: 'tools-and-ideas/computers/operating-systems',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
        {
          label: '附件',
          translations: {
            en: 'Accessories',
          },
          slug: 'tools-and-ideas/computers/accessories',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
          },
        },
      ],
    },
    {
      label: '电子书',
      translations: {
        en: 'Ebooks',
      },
      slug: 'tools-and-ideas/ebooks',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-alpha', en: 'blank', })
      },
    },
    {
      label: '备份',
      translations: {
        en: 'Backups',
      },
      slug: 'tools-and-ideas/backup',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-dev', en: 'blank', })
      },
    },
    {
      label: '免费/低价云服务',
      translations: {
        en: 'Free/Cost-Efficient Cloud Services',
      },
      slug: 'tools-and-ideas/free-and-cost-efficient-cloud-services',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0', en: 'blank', })
      },
    },
    {
      label: '绝不为培训班付费',
      translations: {
        en: 'Never Pay for Bootcamps',
      },
      slug: 'tools-and-ideas/never-pay-for-bootcamps',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-rc', en: 'blank', })
      },
    },
    {
      label: '用钱换时间',
      translations: {
        en: 'Save Time with Money',
      },
      slug: 'tools-and-ideas/save-time-with-money',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-rc', en: 'blank', })
      },
    },
    {
      label: '教育邮箱',
      translations: {
        en: 'Edu Mailboxes',
      },
      slug: 'tools-and-ideas/edu-mails',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0', en: 'blank', })
      },
    },
    {
      label: '你的记忆是不可靠的',
      translations: {
        en: 'Your Memory Is Unreliable',
      },
      slug: 'tools-and-ideas/your-memory-is-unreliable',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-alpha', en: 'blank', })
      },
    },
    {
      label: '记笔记',
      translations: {
        en: 'Taking Notes',
      },
      slug: 'tools-and-ideas/taking-notes',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-alpha', en: 'blank', })
      },
    },
    {
      label: '优先文字材料而非视频',
      translations: {
        en: 'Text Materials over Videos',
      },
      slug: 'tools-and-ideas/text-materials-over-videos',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-beta', en: 'blank', })
      },
    },
    {
      label: '练习',
      translations: {
        en: 'Practices',
      },
      slug: 'tools-and-ideas/practices',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-beta', en: 'blank', })
      },
    },
    {
      label: '了解行业',
      translations: {
        en: 'Know about the Entire Industry',
      },
      slug: 'tools-and-ideas/know-about-the-entire-industry',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-alpha', en: 'blank', })
      },
    },
    {
      label: '优质信息源',
      translations: {
        en: 'Excellent Information Sources',
      },
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
      },
    },
    {
      label: '不要低估信息扩散的速率与广度',
      translations: {
        en: 'Do Not Underestimate the Rate and Breadth of Information Diffusion',
      },
      // slug: 'tools-and-ideas/do-not-underestimate-the-rate-and-breadth-of-information-diffusion',
      slug: '',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
      },
    },
    {
      label: '熟练使用生产力工具',
      translations: {
        en: 'Get Familiar with Productive Tools',
      },
      slug: 'tools-and-ideas/get-familiar-with-productive-tools',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-rc', en: 'blank', })
      },
    },
    {
      label: '自动化',
      translations: {
        en: 'Automation',
      },
      slug: 'tools-and-ideas/automation',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2026.1.0-rc', en: 'blank', })
      },
    },
    {
      label: '善用人工智能',
      translations: {
        en: 'Make Good Use of AI',
      },
      slug: 'tools-and-ideas/make-good-use-of-ai',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
      },
    },
  ],
} satisfies SidebarItem
