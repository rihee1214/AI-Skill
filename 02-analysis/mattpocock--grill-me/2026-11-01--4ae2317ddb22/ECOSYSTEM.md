# Matt Pocock 전체 스킬 개괄 조사

기준 커밋: 4ae2317ddb22b046e26455e4f9c9b3aaaf62212d. 저장소 트리의 SKILL.md 39개에서 이름과 설명을 확인했다. 전체 스킬을 상세 검증하거나 보조 파일까지 모두 다운로드했다는 뜻은 아니다.

## 목차

- [전체를 확인할 가치](#전체를-확인할-가치)
- [전체 목록](#전체-목록)
- [추가 학습 우선 후보](#추가-학습-우선-후보)
- [조사와 추적 범위](#조사와-추적-범위)

## 전체를 확인할 가치

사용자의 목적은 여러 출처에서 필요한 원칙만 선별하는 것이다. 그러므로 Grill Me만 고립해서 보기보다 전체 목록에서 겹치는 역할과 보완 관계를 먼저 파악하는 것이 유용하다. 반면 39개를 모두 같은 깊이로 공부하면 기존 7단계 학습 순서와 중복이 커진다.

권장 방식은 전체 목록 개괄 → Grill Me와 grilling 상세 학습 → 가까운 보완 스킬만 추가 선별이다. 아래 우선순위는 개인 학습 제안이며 기존 학습 계획을 바꾸거나 채택을 확정한 것은 아니다.

## 전체 목록

engineering 20개, productivity 7개, in-progress 8개, misc 4개다. in-progress는 저장소의 분류명으로, 안정성이 검증되었다는 뜻이 아니다.

| 공식 스킬 원문 | 저장소 분류 | 역할 요약 |
| --- | --- | --- |
| [ask-matt](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/ask-matt/SKILL.md) | engineering | 상황에 맞는 스킬 안내 |
| [code-review](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/code-review/SKILL.md) | engineering | 규칙 준수와 명세 충족 리뷰 |
| [codebase-design](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/codebase-design/SKILL.md) | engineering | 모듈 경계와 인터페이스 설계 |
| [diagnosing-bugs](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/diagnosing-bugs/SKILL.md) | engineering | 버그와 성능 문제 진단 |
| [domain-modeling](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/domain-modeling/SKILL.md) | engineering | 용어집과 설계 결정 기록 |
| [grill-with-docs](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/grill-with-docs/SKILL.md) | engineering | 질문과 용어·결정 문서화 |
| [implement-spec](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/implement-spec/SKILL.md) | engineering | 명세와 티켓을 구현 |
| [implement](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/implement/SKILL.md) | engineering | 개별 작업 구현 |
| [improve-codebase-architecture](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/improve-codebase-architecture/SKILL.md) | engineering | 구조 개선 후보 조사 |
| [pr](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/pr/SKILL.md) | engineering | PR 본문 구성 |
| [prototype](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/prototype/SKILL.md) | engineering | 설계 질문용 시제품 |
| [research](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/research/SKILL.md) | engineering | 일차 자료 조사와 기록 |
| [retro](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/retro/SKILL.md) | engineering | 작업 과정 회고 |
| [setup-matt-pocock-skills](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/setup-matt-pocock-skills/SKILL.md) | engineering | 추적기·라벨·문서 위치 설정 |
| [tdd](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/tdd/SKILL.md) | engineering | 테스트 우선 개발 |
| [to-spec](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/to-spec/SKILL.md) | engineering | 대화를 명세로 정리 |
| [to-tickets](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/to-tickets/SKILL.md) | engineering | 계획을 의존관계 있는 티켓으로 분해 |
| [triage](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/triage/SKILL.md) | engineering | 이슈와 PR 분류·검증 |
| [wayfinder](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/wayfinder/SKILL.md) | engineering | 장기 작업의 결정 지도 |
| [wizard](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/engineering/wizard/SKILL.md) | engineering | 사람이 수행할 단계 안내 |
| [chief-of-staff](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/chief-of-staff/SKILL.md) | in-progress | 장기 목표와 하위 에이전트 조정 |
| [claude-handoff](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/claude-handoff/SKILL.md) | in-progress | 새 에이전트에 대화 인계 |
| [loop-me](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/loop-me/SKILL.md) | in-progress | 워크플로 설계 질문 |
| [setup-ts-deep-modules](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/setup-ts-deep-modules/SKILL.md) | in-progress | TypeScript 모듈 경계 검사 설정 |
| [software-factory](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/software-factory/SKILL.md) | in-progress | 작업 자동화 설계 용어 |
| [writing-beats](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/writing-beats/SKILL.md) | in-progress | 글의 전개 구성 |
| [writing-fragments](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/writing-fragments/SKILL.md) | in-progress | 글의 소재 수집 |
| [writing-shape](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/in-progress/writing-shape/SKILL.md) | in-progress | 글의 문단 구조화 |
| [git-guardrails-claude-code](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/misc/git-guardrails-claude-code/SKILL.md) | misc | 위험한 Git 명령의 훅 제어 |
| [migrate-to-shoehorn](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/misc/migrate-to-shoehorn/SKILL.md) | misc | 테스트 타입 단언 교체 |
| [scaffold-exercises](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/misc/scaffold-exercises/SKILL.md) | misc | 교육용 연습 폴더 구성 |
| [setup-pre-commit](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/misc/setup-pre-commit/SKILL.md) | misc | 커밋 전 검사 설정 |
| [grill-me](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/grill-me/SKILL.md) | productivity | 사용자 호출 인터뷰 진입점 |
| [grilling](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/grilling/SKILL.md) | productivity | 의존관계 기반 질문 절차 |
| [handoff](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/handoff/SKILL.md) | productivity | 다음 에이전트용 인계 문서 |
| [teach](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/teach/SKILL.md) | productivity | 상태를 유지하며 개념 교육 |
| [to-questionnaire](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/to-questionnaire/SKILL.md) | productivity | 다른 사람이 답할 질문지 |
| [wait-what](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/wait-what/SKILL.md) | productivity | 이해되지 않은 설명 다시 전달 |
| [writing-for-agents](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/skills/productivity/writing-for-agents/SKILL.md) | productivity | AI가 읽는 지시·문서 작성 |

## 추가 학습 우선 후보

| 우선도 | 대상 | 이 프로젝트에서 공부할 이유 |
| --- | --- | --- |
| 높음 | grill-with-docs + domain-modeling | 질문의 결과를 용어와 결정 이유로 남겨 이후 작업에 재사용 |
| 높음 | to-spec | 대화에서 정리된 요구를 명세로 넘기는 연결점. 외부 게시 동작은 별도 검토 |
| 높음 | writing-for-agents | 나만의 스킬과 AGENTS.md를 읽기 쉽게 작성하는 방법 |
| 필요할 때 | prototype | 질문만으로 해결되지 않는 설계·사용감 확인 |
| 비교 학습 | tdd, diagnosing-bugs, code-review | Superpowers와 같은 목적을 다른 방식으로 다루는지 비교 |
| 뒤 단계와 비교 | wayfinder, handoff | OpenGoal·GSD 학습 때 상태 유지·장기 작업 관리와 비교 |
| 우선 보류 | 나머지 구현 도구, misc, in-progress | 현재 요구사항 점검 목적과 직접 관련되거나 안정성을 확인할 필요가 생겼을 때 검토 |

직접 연결을 확인한 예는 grill-me → grilling, grill-with-docs → grilling + domain-modeling이다. prototype과 to-spec은 선택 가능한 후속 도구이며 Grill Me 자체의 필수 의존은 아니다. 모든 스킬의 재귀 의존관계를 조사한 것은 아니다.

## 조사와 추적 범위

공식 [저장소 README](https://github.com/mattpocock/skills/blob/4ae2317ddb22b046e26455e4f9c9b3aaaf62212d/README.md)와 각 고정 커밋의 SKILL.md를 기준으로 개괄했다. [조사 색인](ECOSYSTEM.json)에 파일 경로, blob SHA, 원문 기본 정보와 한국어 역할 요약을 남겼다. 이 JSON은 파생 조사 자료이며 원본 스냅샷이 아니다.

sources.json의 Grill Me 자동 비교 범위는 grill-me·grilling 및 관련 설명·README·LICENSE다. 나머지 37개 스킬은 상세 추적 대상이 아니므로 이 목록을 최신화하려면 저장소 트리를 다시 조사한다. 단순히 이번 목록을 읽고 최신 전체 목록이라고 주장하지 않는다.
