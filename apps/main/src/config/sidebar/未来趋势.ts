import type { SidebarItem } from "@/types/starlight.ts";
import * as release_stages from '@/html/release_stages.ts'

export const Future_Trends = {
  label: '未来趋势',
  translations: {
    en: 'Future Trends',
  },
  items: [
    {
      label: '概述',
      translations: {
        en: 'Overview',
      },
      slug: 'future-trends',
      attrs: {
        'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
      },
    },
    {
      label: '我们面对什么？',
      translations: {
        en: 'What We Encounter?',
      },
      items: [
        {
          label: '正在成为常识的计算机素养：数据分析、Web/客户端开发……',
          translations: {
            en: 'Computer Literacy Becoming Common Sense: Data Analysis, Web/Client Development...',
          },
          slug: 'future-trends/what-we-encounter/computer-literacy-becoming-common-sense',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: 'Token 费率不断下降不是理所当然',
          translations: {
            en: 'The Decline of Cost-per-Token Is Not Inevitable',
          },
          slug: 'future-trends/what-we-encounter/the-decline-of-cost-per-token-is-not-inevitable',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '免费与廉价套餐/权益未必长久持续',
          translations: {
            en: 'Free and Budget Plans/Benefits Are Not Guaranteed to Last Long',
          },
          slug: 'future-trends/what-we-encounter/free-and-budget-plans-and-benefits',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '本行业的众多产品与服务的质量正不断下滑却不降价',
          translations: {
            en: 'The Quality of Various Products and Services in This Industry Is Declining but without Price Reduction',
          },
          slug: 'future-trends/what-we-encounter/declining-product-and-service-quality',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '无处不在的成本压力：从订阅制暴增与内存/硬盘价格暴涨说开去',
          translations: {
            en: 'Cost Pressure Everywhere: Talking from the Surges of Subscriptions and Memory/Disk Prices',
          },
          slug: 'future-trends/what-we-encounter/cost-pressure-everywhere',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '长期免费访问的幻觉：由多所高校禁止未登录访问培养方案 / 公开课想到的',
          translations: {
            en: 'The Illusion of Long-Term Free Access: Thoughts on the Prohibition of Access to Curricula / Open Courses of Multiple Universities Without Logins',
          },
          slug: 'future-trends/what-we-encounter/the-illusion-of-long-term-free-access',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '搜索结果的劣化',
          translations: {
            en: 'The Degradation of Search Results',
          },
          slug: 'future-trends/what-we-encounter/the-degradation-of-search-results',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '闭源潮',
          translations: {
            en: 'The Tide of Closed-Source',
          },
          slug: 'future-trends/what-we-encounter/the-tide-of-closed-source',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: 'AI 的红蓝不对称',
          translations: {
            en: 'The Red-Blue Asymmetry of AI',
          },
          slug: 'future-trends/what-we-encounter/the-red-blue-asymmetry-of-ai',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: 'IT/OT 融合',
          translations: {
            en: 'IT/OT Convergence',
          },
          slug: 'future-trends/what-we-encounter/it-ot-convergence',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '不仅需要终身学习，更需要终身自学',
          translations: {
            en: 'Not Only Lifelong Learning, but Also Lifelong Self-Learning',
          },
          slug: 'future-trends/what-we-encounter/lifelong-self-learning',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '越发不容忽视的：学习与工作以外的影响因素',
          translations: {
            en: 'The Increasingly Non-Negligible: Influencing Factors outside Study and Work',
          },
          slug: 'future-trends/what-we-encounter/influencing-factors-outside-study-and-work',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
      ],
    },
    {
      label: '我们该怎么做？',
      translations: {
        en: 'What Should We Do?',
      },
      items: [
        {
          label: '低代码/无代码的天花板',
          translations: {
            en: 'The Ceiling of Low-Code/No-Code',
          },
          slug: 'future-trends/what-should-we-do/the-ceiling-of-low-code-and-no-code',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '离云',
          translations: {
            en: 'Off-Cloud',
          },
          slug: 'future-trends/what-should-we-do/off-cloud',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '全面落实自动化测试',
          translations: {
            en: 'Fully Implement Automated Testing',
          },
          slug: 'future-trends/what-should-we-do/fully-implement-automated-testing',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '资源受限下的设计决策',
          translations: {
            en: 'Design Decisions under Resource Limits',
          },
          slug: 'future-trends/what-should-we-do/design-decisions-under-resource-limits',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '高冗余',
          translations: {
            en: 'High Redundancy',
          },
          slug: 'future-trends/what-should-we-do/high-redundancy',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '坚持开源免费',
          translations: {
            en: 'Persist in Open-Source and Free of Charge',
          },
          slug: 'future-trends/what-should-we-do/persist-in-open-source-and-free-of-charge',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '做好多方面的安全措施',
          translations: {
            en: 'Implement Multiple Aspects of Security Measures Well',
          },
          slug: 'future-trends/what-should-we-do/implement-multiple-aspects-of-security-measures-well',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': '2027.1.0-dev.1', en: 'blank', })
          },
        },
        {
          label: '搜索框的边界之外：可编程信息检索',
          translations: {
            en: 'Beyond the Boundaries of Search Boxes: Programmable Information Retrieval',
          },
          slug: 'future-trends/what-should-we-do/programmable-information-retrieval',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
        {
          label: '通解：计算机+',
          translations: {
            en: 'General Solution: Computer Science+',
          },
          slug: 'future-trends/what-should-we-do/computer-science-plus',
          attrs: {
            'data-release-stage': release_stages.to_HTML_attr({ 'zh-CN': 'blank', en: 'blank', })
          },
        },
      ],
    },
  ],
} satisfies SidebarItem
