# 콘텐츠 감사 — 2026-10-05

> 이 문서는 2026년 10월 5일 원고의 검토 기록입니다. 당시의 기능, 장과 문항 수, 검증 결과 및 배포 상태는 이후에 변경되었을 수 있습니다. 현재 구성은 [README](../README.md)와 [학습 자료](../src/content/docs/)를 참고하세요.
>
> 2026년 12월 26일에 [OpenDev 논문](https://arxiv.org/html/2603.05344v3)을 다시 대조했습니다. 그림 4는 여섯 단계의 실행 루프를, 그림 5는 계획 모드와 일반 모드를 설명합니다. [02-04의 실습](../src/content/docs/02-agentic-loop/04-dual-mode-execution.mdx)에서 사용한 권한 정책은 학습용 예시입니다.

## 범위와 판단 기준

README, Astro 설정, 콘텐츠 스키마, 학습 컴포넌트, 스타일, 홈 문서, 48개 학습 챕터, 10개 퀴즈 JSON의 102문항을 검토했다. 새 SDK·명세 세대를 현재 설치 API와 구분하고, 출처가 다른 직접 인용·보장·산업 통계를 수정했다. 아래 **핵심 유지**는 학습 설계가 유효하여 구조를 유지한 경우이며 최신 공식 사실 전체가 모든 예제에서 실행 검증되었다는 뜻은 아니다.

## 목차 평가

개론 → 루프 → 컨텍스트 → 도구 → 안전 → SDK → 구현 → 평가 → 운영 → 고급 주제의 10개 섹션 순서를 유지했다. 현재 SDK 방향을 반영해 Microsoft 장을 Agent Framework·AutoGen·Semantic Kernel로 명시했다. README와 홈도 맞췄다. 기존 텍스트 흐름도·계층도·비교표는 유지하고 MCP v2 연결 흐름을 수정했다. 사용되지 않던 퀴즈를 각 섹션 마지막 장에 연결했다. 시간 표기는 학습 추정치이다.

## 챕터별 판단

| 경로 | 제목 | 판단 | 대조한 1차 자료 |
|---|---|---|---|
| `src/content/docs/01-introduction/01-what-is-agent-harness.mdx` | Agent Harness란 무엇인가? | 수정: 100만 줄 사례의 범위·팀 증가·인과 해석·최소 머지 게이트를 바로잡음 | [A](https://openai.com/index/harness-engineering/) |
| `src/content/docs/01-introduction/02-key-terminology.mdx` | 핵심 용어 정리 | 수정: 에이전트 기준을 본 과정의 학습 정의로 한정 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/01-introduction/03-harness-vs-related-concepts.mdx` | Harness vs 관련 개념 | 수정: 개념 연표를 합의된 역사 대신 설명용 구분으로 명시 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/01-introduction/04-three-pillars.mdx` | Agent Harness의 3가지 핵심 축 | 수정: 3축을 학습 분류로 명시; 섹션 퀴즈 연결 | [A](https://openai.com/index/harness-engineering/) |
| `src/content/docs/02-agentic-loop/01-react-pattern.mdx` | ReAct 패턴 | 수정: 내부 Thought 공개 대신 도구 결정·관찰·공개 설명을 추적 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/02-agentic-loop/02-plan-and-execute.mdx` | Plan-and-Execute 패턴 | 수정: 재계획이 현재 반복에 반영되도록 큐·완료 목록·횟수 제한 사용 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/02-agentic-loop/03-reflection-self-correction.mdx` | Reflection과 Self-Correction | 수정: 자기 비판도 호출·토큰 비용 발생; 독립 검증 원칙 유지 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/02-agentic-loop/04-dual-mode-execution.mdx` | Dual-Mode 실행 | 수정: 잘못된 OpenDev 논문 귀속 제거; 모드는 권한 경계와 분리 | [H](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/02-agentic-loop/05-multi-agent-orchestration.mdx` | Multi-Agent 오케스트레이션 | 핵심 유지: 감독·위임·계층 패턴과 A2A/스킬의 역할 구분; 퀴즈 연결 | [AC](https://a2a-protocol.org/latest/specification/), [AD](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/03-context-engineering/01-four-strategies.mdx` | Context Engineering 기초 | 수정: 직접 인용 귀속과 근거 없는 컨텍스트 크기 배수 제거 | [C](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| `src/content/docs/03-context-engineering/02-prompt-composition-kv-cache.mdx` | 프롬프트 조합과 KV-Cache 최적화 | 수정: 총비용 10배 보장 제거; 캐시 TTL·쓰기·접두사 변화 설명 | [D](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) |
| `src/content/docs/03-context-engineering/03-adaptive-context-management.mdx` | 적응형 컨텍스트 관리 | 수정: JavaScript 위치 인수 오류; 압축 임계값을 학습 예제로 한정 | [C](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| `src/content/docs/03-context-engineering/04-memory-system-design.mdx` | 메모리 시스템 설계 | 수정: OpenDev 귀속·무한 메모리 보장 제거; 외부 저장소 제약 명시 | [C](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| `src/content/docs/03-context-engineering/05-few-shot-vulnerability.mdx` | Few-shot 취약성과 대응 | 수정: 예시 3~5개 최적이라는 일반화 제거; 오염 분류 유지; 퀴즈 연결 | [C](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) |
| `src/content/docs/04-tool-system-mcp/01-tool-architecture.mdx` | Tool 등록·발견·실행 아키텍처 | 수정: 승인 처리기 없으면 차단; 임의 패키지 자동 설치 제거 | [AF](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [K](https://openai.github.io/openai-agents-python/guardrails/) |
| `src/content/docs/04-tool-system-mcp/02-mcp-overview.mdx` | Model Context Protocol (MCP) 개요 | 수정: 이전 initialize와 2026 무상태 코어 구분; roots 권한 경계 아님 | [E](https://blog.modelcontextprotocol.io/posts/2026-07-28/), [F](https://github.com/modelcontextprotocol/typescript-sdk) |
| `src/content/docs/04-tool-system-mcp/03-mcp-implementation.mdx` | MCP 실전 구현 | 수정: v2 안정 패키지·등록 API로 전환; 읽기 전용 경로 검사; 불완전 인증 골격 제거 | [F](https://github.com/modelcontextprotocol/typescript-sdk), [G](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server.html), [AG](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-client.html) |
| `src/content/docs/04-tool-system-mcp/04-function-calling-comparison.mdx` | Function Calling 비교 | 수정: GoogleGenAI; 도구 요청과 응답 히스토리 보존; thought signature 보존 | [U](https://ai.google.dev/gemini-api/docs/migrate), [AF](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) |
| `src/content/docs/04-tool-system-mcp/05-lazy-discovery.mdx` | Lazy Discovery와 Progressive Disclosure | 수정: 전역 토큰 마스킹 의사코드 제거; 상태·문법 인식 필요; 퀴즈 연결 | [AF](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [E](https://blog.modelcontextprotocol.io/posts/2026-07-28/) |
| `src/content/docs/05-safety-guardrails/01-defense-in-depth.mdx` | Defense-in-Depth 안전 아키텍처 | 수정: PreToolUse exit2·tool_input; 정책 서버 장애 차단; 사후 훅은 예방 아님 | [H](https://code.claude.com/docs/en/hooks), [K](https://openai.github.io/openai-agents-python/guardrails/) |
| `src/content/docs/05-safety-guardrails/02-permission-system.mdx` | Permission 시스템 설계 | 핵심 유지: 최소 권한·권한 정책; 공식 참조 정리 | [K](https://openai.github.io/openai-agents-python/guardrails/), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/05-safety-guardrails/03-sandboxing-isolation.mdx` | 샌드박싱과 격리 | 수정: realpath+commonpath로 접두사·심볼릭 링크 이탈 차단; TOCTOU와 격리 한계 | [AB](https://nodejs.org/api/fs.html), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/05-safety-guardrails/04-human-in-the-loop.mdx` | Human-in-the-Loop 패턴 | 수정: 시간 초과를 기본 거부로 처리; 섹션 퀴즈 연결 | [K](https://openai.github.io/openai-agents-python/guardrails/), [H](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/06-agent-sdk-comparison/01-anthropic-claude.mdx` | Anthropic Claude Agent SDK & Claude Code | 수정: 실제 claude_agent_sdk.query/AgentDefinition; 훅 stdin·차단 코드·인수 인용 | [I](https://code.claude.com/docs/en/agent-sdk/python), [H](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/06-agent-sdk-comparison/02-openai-agents-sdk.mdx` | OpenAI Agents SDK & Codex | 수정: starting_agent; context와 히스토리 구분; 차단 guardrail; handoff/as_tool 구분 | [J](https://openai.github.io/openai-agents-python/running_agents/), [K](https://openai.github.io/openai-agents-python/guardrails/) |
| `src/content/docs/06-agent-sdk-comparison/03-langgraph.mdx` | LangGraph | 수정: AsyncSqliteSaver; 노드 재실행과 부작용; 그래프는 DAG로 제한 안 됨 | [L](https://docs.langchain.com/oss/python/langgraph/interrupts) |
| `src/content/docs/06-agent-sdk-comparison/04-autogen-semantic-kernel.mdx` | Microsoft Agent Framework, AutoGen & Semantic Kernel | 수정: Agent Framework 현재 방향·AutoGen 유지보수·플래너 폐기 | [M](https://github.com/microsoft/autogen), [N](https://learn.microsoft.com/en-us/agent-framework/overview/), [O](https://learn.microsoft.com/en-us/semantic-kernel/concepts/planning) |
| `src/content/docs/06-agent-sdk-comparison/05-crewai-mastra.mdx` | CrewAI & Mastra | 수정: Mastra id·모델 문자열·도구/워크플로우 입력 API; CrewAI 개념 유지 | [AE](https://docs.crewai.com/en/concepts/agents), [P](https://mastra.ai/docs/agents/overview), [Q](https://mastra.ai/docs/workflows/overview) |
| `src/content/docs/06-agent-sdk-comparison/06-cloud-native-agents.mdx` | Google ADK & AWS Bedrock Agents | 수정: ADK 실제 배포 CLI와 세션 수명; useChat/sendMessage/parts와 UI 스트림 | [R](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot), [T](https://adk.dev/deploy/cloud-run/) |
| `src/content/docs/07-building-harness/01-architecture-design.mdx` | 아키텍처 설계 | 핵심 유지: 4계층·의존성 주입은 학습용 아키텍처; 공식 참조 정리 | [A](https://openai.com/index/harness-engineering/), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/07-building-harness/02-agent-core.mdx` | Agent Core 구현 | 수정: 독립 완료 판정기·명시적 타입·부작용 도구 직렬 실행 | [B](https://www.anthropic.com/engineering/building-effective-agents), [K](https://openai.github.io/openai-agents-python/guardrails/) |
| `src/content/docs/07-building-harness/03-tool-registry.mdx` | Tool Registry 구현 | 수정: 유일한 정확 일치만 자동 적용; 사용하지 않는 퍼지 매칭 코드 제거; MCP 최초 목록과 최신 목록 구분 | [AF](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [AB](https://nodejs.org/api/fs.html) |
| `src/content/docs/07-building-harness/04-context-manager.mdx` | Context Manager 구현 | 수정: 필수 섹션 초과 시 차단; 이벤트 리마인더 호출 횟수 갱신 | [C](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), [D](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) |
| `src/content/docs/07-building-harness/05-persistence-layer.mdx` | Persistence Layer 구현 | 수정: 셸 보간·git add -A·훅 우회 제거; 전용 worktree·검증 경로·롤백 검토 | [AB](https://nodejs.org/api/fs.html), [Z](https://docs.github.com/en/actions/reference/security/secure-use) |
| `src/content/docs/07-building-harness/06-integration-testing.mdx` | 통합과 테스트 | 수정: 판정기 계약 연결; 모의 판정은 테스트 한정; 퀴즈 연결 | [B](https://www.anthropic.com/engineering/building-effective-agents), [K](https://openai.github.io/openai-agents-python/guardrails/) |
| `src/content/docs/08-evaluation-benchmarks/01-benchmark-overview.mdx` | Agent 벤치마크 개요 | 수정: Pro V2 642/11; GAIA 466; 오염 없음·표본 충분성 일반 보장 제거 | [V](https://www.swebench.com/), [W](https://github.com/scaleapi/SWE-bench_Pro-os), [X](https://arxiv.org/abs/2601.11868), [Y](https://arxiv.org/abs/2311.12983) |
| `src/content/docs/08-evaluation-benchmarks/02-harness-performance.mdx` | Harness 성능 측정 | 수정: 두 사례 귀속·가상 대시보드 구분; 비교는 각각 초기 샌드박스 | [V](https://www.swebench.com/), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/08-evaluation-benchmarks/03-observability-tracing.mdx` | Observability와 Tracing | 유지: 지표·로그·트레이스와 민감 데이터 최소 기록; 공식 관측 API 확인 | [AA](https://opentelemetry.io/docs/languages/python/instrumentation/) |
| `src/content/docs/08-evaluation-benchmarks/04-ab-testing.mdx` | A/B 테스트와 반복 개선 | 수정: 200개면 5pp 유의하다는 보장 제거; 통계 미구현 판정은 inconclusive | [V](https://www.swebench.com/), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/09-production-best-practices/01-implementation-roadmap.mdx` | 구현 수준별 로드맵 | 수정: 오류율·온보딩 개선 수치 제거; 목표는 자체 측정 기준 | [A](https://openai.com/index/harness-engineering/) |
| `src/content/docs/09-production-best-practices/02-agents-md-documentation.mdx` | AGENTS.md와 문서화 전략 | 수정: 짧은 AGENTS.md와 문서 지도; 외부 문서 접근·규칙 위치 구분 | [A](https://openai.com/index/harness-engineering/) |
| `src/content/docs/09-production-best-practices/03-cicd-integration.mdx` | CI/CD 통합 | 수정: PR 본문을 env로 전달; grep 역전 게이트·Node22·명시 권한 | [Z](https://docs.github.com/en/actions/reference/security/secure-use), [H](https://code.claude.com/docs/en/hooks) |
| `src/content/docs/09-production-best-practices/04-cost-optimization.mdx` | 비용 최적화와 모델 라우팅 | 수정: 오래된 모델 단가 제거; cache write/read/output 포함; 미지 단가 0원 처리 제거 | [D](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) |
| `src/content/docs/09-production-best-practices/05-common-mistakes.mdx` | 흔한 실수와 안티패턴 | 수정: AgentRun timestamp·빈 측정 방어; 퀴즈 연결 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/10-future-advanced/01-evolution-direction.mdx` | Harness Engineering의 진화 방향 | 수정: 산업 자율성 수치·3년 예측을 학습용 시나리오로 구분 | [A](https://openai.com/index/harness-engineering/), [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/10-future-advanced/02-multimodal-agents.mdx` | 멀티모달 Agent Harness | 수정: 재귀 시각 검증을 제한된 재시도로 전환; 구 모델 권장 제거 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/10-future-advanced/03-distributed-agents.mdx` | 분산 Agent 시스템 | 수정: 타임아웃은 취소 아님; 인스턴스 재사용 경쟁·큐 거부 전파·의존성 성공 확인 | [B](https://www.anthropic.com/engineering/building-effective-agents) |
| `src/content/docs/10-future-advanced/04-career-organization.mdx` | 커리어와 조직 변화 | 수정: OpenTelemetry import·직무를 학습 정의로 구분; 퀴즈 연결 | [AA](https://opentelemetry.io/docs/languages/python/instrumentation/), [A](https://openai.com/index/harness-engineering/) |

홈 문서 `src/content/docs/index.mdx`: 10개 섹션 이동 링크 유지, SDK 소개를 현재 Agent Framework 방향에 맞춤. Astro `base`와 사이트 경로 유지.

## 실제 확인한 자료

아래 자료는 이번 작업에서 2026-10-05에 웹 도구로 내용을 가져와 읽었다. 일부 기존 참고 링크는 역사적 자료로 남았으며 모든 외부 URL의 응답 코드를 재검사한 것은 아니다. v2 HTTP 문서는 초기 조회 성공 뒤 재조회 때 웹 도구 접근 오류가 있었다. 따라서 HTTP 예제 전체 실행을 주장하지 않고 공식 구현 가이드와 경계 설명으로 대체했다.

| ID | 공식 자료 | 확인일 |
|---|---|---|
| A | [OpenAI Harness engineering](https://openai.com/index/harness-engineering/) | 2026-10-05 |
| B | [Anthropic Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | 2026-10-05 |
| C | [Anthropic context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | 2026-10-05 |
| D | [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | 2026-10-05 |
| E | [MCP 2026-07-28 core change](https://blog.modelcontextprotocol.io/posts/2026-07-28/) | 2026-10-05 |
| F | [MCP TypeScript SDK v2](https://github.com/modelcontextprotocol/typescript-sdk) | 2026-10-05 |
| G | [MCP v2 first server](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-server.html) | 2026-10-05 |
| H | [Claude hooks](https://code.claude.com/docs/en/hooks) | 2026-10-05 |
| I | [Claude Agent SDK Python](https://code.claude.com/docs/en/agent-sdk/python) | 2026-10-05 |
| J | [OpenAI Agents SDK running agents](https://openai.github.io/openai-agents-python/running_agents/) | 2026-10-05 |
| K | [OpenAI Agents SDK guardrails](https://openai.github.io/openai-agents-python/guardrails/) | 2026-10-05 |
| L | [LangGraph interrupts](https://docs.langchain.com/oss/python/langgraph/interrupts) | 2026-10-05 |
| M | [AutoGen maintenance notice](https://github.com/microsoft/autogen) | 2026-10-05 |
| N | [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) | 2026-10-05 |
| O | [Semantic Kernel planning](https://learn.microsoft.com/en-us/semantic-kernel/concepts/planning) | 2026-10-05 |
| P | [Mastra agents](https://mastra.ai/docs/agents/overview) | 2026-10-05 |
| Q | [Mastra workflows](https://mastra.ai/docs/workflows/overview) | 2026-10-05 |
| R | [Vercel AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot) | 2026-10-05 |
| T | [Google ADK Cloud Run](https://adk.dev/deploy/cloud-run/) | 2026-10-05 |
| U | [Google GenAI migration](https://ai.google.dev/gemini-api/docs/migrate) | 2026-10-05 |
| V | [SWE-bench leaderboards](https://www.swebench.com/) | 2026-10-05 |
| W | [SWE-bench Pro V2](https://github.com/scaleapi/SWE-bench_Pro-os) | 2026-10-05 |
| X | [Terminal-Bench paper](https://arxiv.org/abs/2601.11868) | 2026-10-05 |
| Y | [GAIA paper](https://arxiv.org/abs/2311.12983) | 2026-10-05 |
| Z | [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) | 2026-10-05 |
| AA | [OpenTelemetry Python instrumentation](https://opentelemetry.io/docs/languages/python/instrumentation/) | 2026-10-05 |
| AB | [Node File System](https://nodejs.org/api/fs.html) | 2026-10-05 |
| AC | [A2A specification](https://a2a-protocol.org/latest/specification/) | 2026-10-05 |
| AD | [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) | 2026-10-05 |
| AE | [CrewAI agents](https://docs.crewai.com/en/concepts/agents) | 2026-10-05 |
| AF | [Claude tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview) | 2026-10-05 |
| AG | [MCP v2 first client](https://ts.sdk.modelcontextprotocol.io/v2/get-started/first-client.html) | 2026-10-05 |

## 용어와 퀴즈

요청된 PoC 용어집 주소의 404와 공식 현재 주소 `terms.kr/llms.txt`의 200은 같은 작업의 부모 작업에서 확인했다. 공유 받은 전체 23개 JSON·263개 항목 스냅샷을 대소문자·기호·약어 확장 이름으로 대조했다. 공식 수록 MCP는 추가 용어 표에서 제외했고 새 보안 용어 Fail-closed·TOCTOU를 추가했다. 학습 문서의 에이전트는 한국어 기술 문맥의 표기를 유지한다.

102문항을 읽고 정답 범위·보기 수·해설을 검사했다. 개론 사례, 캐시 전체 비용, 새 MCP 코어, Docker 격리 한계, Microsoft 유지보수 상태, 오류율 수치, 산업 자율성 수치와 수정된 본문을 맞췄다. 07·08 퀴즈는 데이터 핵심 내용을 유지했다.

## 검증과 한계

- `pnpm build`: 성공, 50 HTML 페이지와 검색 인덱스 생성.
- `git diff --check`: 성공.
- 퀴즈 JSON 10개·102문항: 고유 ID, 4개 보기, 정답 인덱스, 해설, 섹션 연결 검사 통과.
- 본문에서 추출한 Python 경로 검사를 격리 임시 디렉토리에서 실행: 정상 파일 허용, 형제 접두사·`../`·심볼릭 링크 이탈 거부.
- 본문에서 추출한 MCP TypeScript 경로 검사 실행: 정상 파일 허용, 형제 디렉토리 및 심볼릭 링크 이탈 거부.
- 본문에서 추출한 ToolRegistry 실행: 승인 처리기 누락·거부·오류 때 핸들러 호출 0회, 명시 승인 때 1회.
- PostToolUse 포맷터 명령 추출 실행: 공백·옵션 모양 파일명이 `--` 뒤 한 인수로 전달됨.
- 빌드는 MDX 렌더링 검증이다. 외부 모델 API·유료 호출·클라우드 배포·벤치마크 실행은 하지 않았다. 구현 장의 코드 조각은 어댑터·저장소·판정기가 필요한 학습용 골격이다. 경로 검사는 검사 후 파일 교체 경쟁을 제거하지 않으며 운영체제 격리를 대체하지 않는다.
- 커밋·푸시·배포는 이 저장소 담당 작업에서 하지 않았다.

## 총괄 렌더링 검증

- 브라우저에서 섹션 퀴즈 40개 선택지 로딩, 정답 선택 후 해설·선택 잠금 확인.
- Astro 6과 MDX 5 연결에서 GFM 기본값이 전달되지 않아 기존 비교표가 문장으로 렌더링됐다. `markdown.gfm: true`를 명시해 복구했다. 현재 Astro 6 호환 설정이며 다음 주 버전 업그레이드에서는 Markdown processor 설정으로 옮겨야 한다.
- 설정 수정 뒤 `pnpm build` 성공(50페이지), 렌더링 내부 링크 4,178개 검사에서 경로·앵커 오류 0개. 브라우저에서 대표 페이지의 실제 표 2개, 원시 표 문장 0개, 퀴즈 선택지 40개 확인.
- GitHub topic `agent-skills`, `education`을 기존 topic에 추가하고 GitHub API 재조회로 반영을 확인했다.
