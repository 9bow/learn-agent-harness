# Agent Harness 완전 정복

S/W Engineer를 위한 Agent Harness 종합 학습 사이트입니다. AI 에이전트를 단순히 호출하는 수준을 넘어, 실행 루프, 컨텍스트, 도구, 안전장치, 평가, 운영까지 하나의 Harness Engineering 관점으로 정리합니다.

## 대상

- AI 에이전트 기반 개발 도구의 내부 구조를 이해하고 싶은 엔지니어
- ReAct, Plan-and-Execute, Multi-Agent 실행 방식을 비교하고 싶은 개발자
- 사내 에이전트 플랫폼, 자동화 도구, 코딩 에이전트 Harness를 설계하려는 팀

## 구성

- 10개 섹션
- 49개 MDX 챕터
- 10개 섹션별 퀴즈
- Astro 6 + Starlight + React 기반

## 커리큘럼

1. Agent Harness 개론: 정의, 핵심 용어, 관련 개념과의 차이
2. Agentic Loop와 실행 아키텍처: ReAct, Plan-and-Execute, Dual Mode, Multi-Agent
3. Context Engineering 심화: Write, Select, Compress, Isolate 전략과 메모리 설계
4. Tool 시스템과 MCP: Tool Registry, Function Calling, MCP 서버와 보안
5. 안전성과 Guardrails: 권한, 샌드박스, 정책, Human-in-the-loop
6. 주요 Agent SDK 비교: Claude, OpenAI Agents SDK, LangGraph, AutoGen, CrewAI, Mastra
7. Harness 직접 구현하기: 아키텍처, Agent Core, Tool Registry, Context Manager, Persistence
8. 평가와 벤치마크: SWE-bench, Terminal-Bench, tracing, A/B 테스트
9. 프로덕션 운영과 모범 사례: 로드맵, AGENTS.md, CI/CD, 비용 최적화
10. 미래 전망과 고급 주제: 장기 메모리, 멀티모달, 분산 에이전트, 커리어 변화

## 로컬 개발

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview
```

## 주요 경로

- 문서 본문: `src/content/docs/`
- 퀴즈 데이터: `public/data/quiz/`
- 공통 학습 컴포넌트: `src/components/learning/`
- 스타일: `src/styles/`
- 사이트 설정: `astro.config.mjs`
