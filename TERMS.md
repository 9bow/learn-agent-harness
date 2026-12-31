# 용어 기준

일반 AI/ML 용어는 [AI/ML 용어집](https://terms.kr/llms.txt)의 표기를 우선 사용한다.
모델 컨텍스트 프로토콜(MCP), 에이전트 메모리, 도구 호출은 [용어집 데이터](https://terms.kr/data/index.json)의 표기를 따른다.

아래는 2026-12-26 기준 해당 용어집에 수록되지 않아 이 학습 사이트에서 정의하는 하네스·프로토콜 용어다.

| 용어 | 권장 표기 | 뜻 | 근거 |
|---|---|---|---|
| Agent Harness | 에이전트 하네스 | 모델, 도구, 상태, 권한, 평가를 연결해 에이전트 작업을 실행·검증하는 운영 계층 | [Harness engineering](https://openai.com/index/harness-engineering/) |
| Agentic Loop | 에이전틱 루프 | 관찰, 판단, 행동, 검증을 반복하는 에이전트 실행 흐름 | [OpenAI Agents SDK](https://openai.github.io/openai-agents-js/) |
| Agent Skill | 에이전트 스킬 | 지침·스크립트·자료를 묶어 재사용하는 작업 패키지 | [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) |
| Progressive Disclosure | 점진적 공개 | 필요한 수준의 메타데이터·지침·자료를 단계적으로 불러오는 방식 | [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) |
| Context Engineering | 컨텍스트 엔지니어링 | 작업에 필요한 지침·자료·상태를 선택·구성·감사하는 설계 활동 | [Harness engineering](https://openai.com/index/harness-engineering/) |
| Tool Schema | 도구 스키마 | 도구 입력·출력·오류 계약을 기계가 검증할 수 있게 정의한 형식 | [Tools](https://openai.github.io/openai-agents-js/guides/tools/) |
| Agent2Agent Protocol (A2A) | 에이전트 간 프로토콜(A2A) | 독립 에이전트의 작업·메시지·산출물 교환을 위한 프로토콜 | [A2A specification](https://a2a-protocol.org/latest/specification/) |
| Agent Card | 에이전트 카드 | 에이전트의 기능과 접속 정보를 알리는 A2A 메타데이터 | [A2A specification](https://a2a-protocol.org/latest/specification/) |
| Least Privilege | 최소 권한 | 작업에 필요한 최소한의 권한만 부여하는 보안 원칙 | [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28) |
| Deterministic Fixture | 결정론적 픽스처 | 같은 입력에서 재현 가능한 검증 결과를 만드는 테스트 고정 자료 | [SWE-bench harness](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/harness.md) |
| Evaluation Harness | 평가 하네스 | 고정 환경·입력·판정기로 에이전트의 결과를 반복 평가하는 시스템 | [Terminal-Bench](https://github.com/harbor-framework/terminal-bench-1) |
| Trace / Span | 트레이스 / 스팬 | 작업 전체와 그 안의 모델·도구·승인 이벤트를 나타내는 관측성 단위 | [OpenTelemetry GenAI](https://opentelemetry.io/docs/specs/semconv/registry/attributes/gen-ai/) |
| Prompt Injection | 프롬프트 인젝션 | 신뢰할 수 없는 입력이 모델의 지시 우선순위를 바꾸려는 공격 | [NIST AI RMF GenAI Profile](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) |
| pass@k | k회 중 한 번 이상 성공할 확률 | 여러 후보 중 하나를 검증해 채택할 수 있는 작업의 성공 가능성 | [Anthropic 평가 가이드](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) |
| pass^k | k회 모두 성공할 확률 | 같은 조건에서 반복 실행했을 때 매번 성공하는지 평가하는 지표 | [Anthropic 평가 가이드](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) |
| Fail-closed | 실패 시 차단 | 승인 처리기 누락·오류·시간 초과 때 실행을 허용하지 않는 기본 정책 | [Claude Code hooks](https://code.claude.com/docs/en/hooks) |
| TOCTOU | 검사와 사용 사이의 경쟁 조건 | 경로 검사 후 실제 파일 접근 전 대상이 교체될 수 있는 문제 | [Node.js 파일 시스템](https://nodejs.org/api/fs.html) |
