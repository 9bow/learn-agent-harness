// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://9bow.github.io',
  base: '/learn-agent-harness',
  integrations: [
    starlight({
      head: [
        {
          tag: 'script',
          attrs: { async: true, src: 'https://www.googletagmanager.com/gtag/js?id=G-FWCL7DYXEV' },
        },
        {
          tag: 'script',
          content: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());\ngtag('config', 'G-FWCL7DYXEV');`,
        },
      ],
      title: 'Agent Harness 완전 정복',
      defaultLocale: 'root',
      locales: {
        root: { label: '한국어', lang: 'ko' },
      },
      sidebar: [
        { label: '01. Agent Harness 개론', items: [{ autogenerate: { directory: '01-introduction' } }] },
        { label: '02. Agentic Loop와 실행 아키텍처', items: [{ autogenerate: { directory: '02-agentic-loop' } }] },
        { label: '03. Context Engineering 심화', items: [{ autogenerate: { directory: '03-context-engineering' } }] },
        { label: '04. Tool 시스템과 MCP', items: [{ autogenerate: { directory: '04-tool-system-mcp' } }] },
        { label: '05. 안전성과 Guardrails', items: [{ autogenerate: { directory: '05-safety-guardrails' } }] },
        { label: '06. 주요 Agent SDK 비교', items: [{ autogenerate: { directory: '06-agent-sdk-comparison' } }] },
        { label: '07. Harness 직접 구현하기', items: [{ autogenerate: { directory: '07-building-harness' } }] },
        { label: '08. 평가와 벤치마크', items: [{ autogenerate: { directory: '08-evaluation-benchmarks' } }] },
        { label: '09. 프로덕션 운영과 모범 사례', items: [{ autogenerate: { directory: '09-production-best-practices' } }] },
        { label: '10. 미래 전망과 고급 주제', items: [{ autogenerate: { directory: '10-future-advanced' } }] },
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/9bow/learn-agent-harness',
        },
      ],
      customCss: ['./src/styles/custom.css'],
      components: { MarkdownContent: './src/components/MarkdownContent.astro' },
    }),
    react(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
