/**
 * @file
 * @AI_usage `{"model": "Gemini 4 Carbon (High)", "client": "Antigravity CLI", "role": "Software"}`
 * @AI_usage `{"model": "Gemini Neon (XHigh)", "client": "Antigravity CLI", "role": "Software"}`
 */

import * as catalog from '@cs-first-aid/bibkit/catalog'
import '@/data/materials/import materials.ts'

export const references = [
  catalog.get('NIST SP 800-190'),
  ...catalog.filter(
    m => m.title === 'Docker Sandboxes vs. Containers: Choosing the Right Isolation for AI Agents'
      && m.author?.some(a => a.family === 'Šelajev'),
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Quantifying Frontier LLM Capabilities for Container Sandbox Escape'
      && m.version === 'v3',
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Disable billing usage with notifications'
      && m.publisher === 'Google',
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Managing your costs with AWS Budgets'
      && m.publisher === 'Amazon Web Services',
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Understand Cost Management data'
      && m.publisher === 'Microsoft',
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Tutorial: Create and manage budgets'
      && m.publisher === 'Microsoft',
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.title === 'Google API Keys Weren’t Secrets. But then Gemini Changed the Rules'
      && m.author?.some(a => a.family === 'Leon'),
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.author?.some(a => a.family === 'Tyson')
      && m.title?.includes('$82,314'),
    { count: 1 },
  ),
  ...catalog.filter(
    m => m.author?.some(a => a.family === 'Naprys')
      && m.title?.includes('$104K'),
    { count: 1 },
  ),
]
