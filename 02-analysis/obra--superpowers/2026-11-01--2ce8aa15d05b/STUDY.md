# Superpowers 개발 과정 학습

2026-11-01 수집본, 선언 버전 7.0.1, 커밋 2ce8aa15d05bd57213e6f746f953aafb7ded7a8b. 전체 개발 과정의 스킬과 단계 간 연결을 공부하고 개인 절차로 선별하기 위한 자료다.

## 목차

- [자료와 읽는 순서](#자료와-읽는-순서)
- [전체 스킬 지도](#전체-스킬-지도)
- [핵심 흐름](#핵심-흐름)
- [선별할 때 주의할 차이](#선별할-때-주의할-차이)
- [학습 점검](#학습-점검)

## 자료와 읽는 순서

[수집 정보](../../../01-originals/obra--superpowers/2026-12-14--522986dabe61/SOURCE.md) · [공식 README](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/README.md) · [변경 이력](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/RELEASE-NOTES.md) · [선별 후보](DECISIONS.md)

먼저 brainstorming → writing-plans → executing-plans를 읽어 단일 흐름을 이해한다. 다음으로 test-driven-development, systematic-debugging, verification-before-completion을 읽는다. 이후 리뷰·마무리와 분담 실행, 마지막으로 writing-skills와 diagnosing-superpowers를 읽는다. using-superpowers는 스킬을 연결하는 진입 규칙으로 함께 살핀다.

## 전체 스킬 지도

이 표는 보관한 15개 SKILL.md의 역할을 정리한 입문 지도다. 보조 파일과 실행 스크립트 전체의 동작 검증을 완료했다는 뜻은 아니다.

| 원본 스킬 | 개발 단계 | 주요 지시 | 공부할 관점 |
| --- | --- | --- | --- |
| [brainstorming](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/brainstorming/SKILL.md) | 의도와 설계 | 기존 자료 확인 → 질문 → 접근 방법 비교 → 설계 문서와 확인 | 사용자가 말한 요구와 AI가 제안한 선택을 구분한다. |
| [diagnosing-superpowers](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/diagnosing-superpowers/SKILL.md) | 워크플로 회고 | 세션 기록에서 문제·비용·반복·계획 준수의 증거 수집 | 제품 버그 디버깅과 에이전트 작업 과정 조사를 구분한다. |
| [dispatching-parallel-agents](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/dispatching-parallel-agents/SKILL.md) | 병렬 처리 | 공유 상태와 순서 의존성이 없는 문제를 분리 | 분담 실행이 언제나 동시 실행을 뜻하지는 않는다. |
| [executing-plans](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/executing-plans/SKILL.md) | 직접 실행 | 현재 에이전트가 작업별 실행·검증·판단 기록, 마지막 전체 리뷰 | 작업마다 별도 구현자를 만드는 방식과 비용·검토 시점이 다르다. |
| [finishing-a-development-branch](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/finishing-a-development-branch/SKILL.md) | 개발 마무리 | 테스트와 환경 확인 → 통합 방식 선택 → 해당 작업과 정리 | 브랜치·작업 공간의 상태와 소유 관계를 확인한다. |
| [receiving-code-review](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/receiving-code-review/SKILL.md) | 리뷰 수용 | 피드백 이해 → 실제 코드와 대조 → 기술적 판단 → 수정 | 모든 제안을 무조건 수용하지 않는다. |
| [requesting-code-review](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/requesting-code-review/SKILL.md) | 리뷰 요청 | 요구사항과 비교할 커밋 범위를 전달하고 문제를 분류 | 리뷰어에게 무엇을 만들었고 무엇과 비교할지 알려준다. |
| [subagent-driven-development](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/subagent-driven-development/SKILL.md) | 분담 실행 | 작업마다 새 구현자와 작업 리뷰, 마지막 전체 변경 리뷰 | 작업별 요구사항과 품질을 확인하며 전달할 맥락을 제한한다. |
| [systematic-debugging](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/systematic-debugging/SKILL.md) | 문제 원인 조사 | 원인 조사 → 패턴 분석 → 가설 검증 → 수정 | 추측으로 여러 수정을 겹치지 않는다. |
| [test-driven-development](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/test-driven-development/SKILL.md) | 구현과 테스트 | 실패 확인 → 최소 구현 → 성공 확인 → 정리 | 테스트가 실제 결함을 잡는지 실패 단계에서 확인한다. |
| [using-git-worktrees](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/using-git-worktrees/SKILL.md) | 작업 환경 | 기존 격리 상태 확인 후 필요한 작업 공간 구성 | 이미 분리된 공간을 중복 생성하지 않는다. |
| [using-superpowers](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/using-superpowers/SKILL.md) | 스킬 선택 | 적용할 스킬 탐색과 환경별 도구 지침 연결 | 강한 호출 규칙을 그대로 개인 정책으로 옮길지 검토한다. |
| [verification-before-completion](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/verification-before-completion/SKILL.md) | 완료 검증 | 주장에 필요한 검사 실행과 결과 확인 | 성공 보고와 실제 검증 근거를 구분한다. |
| [writing-plans](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/writing-plans/SKILL.md) | 실행 계획 | 설계에서 파일·인터페이스·시험·작업 단위 도출 | 계획은 구현자가 혼자 결정할 수 없는 선택을 전달한다. |
| [writing-skills](https://github.com/obra/superpowers/blob/2ce8aa15d05bd57213e6f746f953aafb7ded7a8b/skills/writing-skills/SKILL.md) | 절차의 재사용 | 스킬 없는 기준 실행과 스킬 적용 실행 비교 | 설명서의 그럴듯함보다 실제 행동 개선을 확인한다. |

## 핵심 흐름

의도와 범위 확인 → 접근 방식과 설계 정리 → 검증 가능한 작업 계획 → 작업 환경 확인 → 구현과 테스트 → 리뷰 → 완료 증거 확인 → 통합 및 정리로 연결된다. 문제를 만나면 systematic-debugging으로 돌아가 원인을 조사한다. 이 흐름은 이해를 위한 요약이며 모든 작업에 같은 순서의 전체 스킬을 호출하라는 새 정책은 아니다.

brainstorming은 이미 알 수 있는 내용을 조사한 뒤 사용자에게 남은 선택을 묻는다. 사용자가 밝힌 요구와 에이전트가 채운 가정을 구분하며 접근 방식의 비교와 설계 확인을 중요하게 다룬다.

writing-plans는 파일, 인터페이스, 정확한 요구값, 시험을 다음 구현자에게 전달한다. 이 버전은 모든 구현 코드를 계획에 미리 쓰기보다 구현자가 혼자 결정할 수 없는 사항을 명확히 하도록 설명한다. 루트 README의 짧은 소개보다 실제 SKILL.md의 상세 절차를 기준으로 읽는다.

executing-plans는 현재 에이전트가 직접 구현하며 판단과 진행 기록을 유지한다. subagent-driven-development는 작업별 구현자와 리뷰를 분리한다. dispatching-parallel-agents는 독립적인 문제를 동시에 처리할 조건을 다루므로 세 개를 같은 기능으로 보지 않는다.

test-driven-development는 실패하는 시험을 먼저 확인한다. verification-before-completion은 완료 주장에 맞는 최신 근거를 요구한다. 테스트 성공이 모든 요구사항 충족을 자동으로 증명하지는 않는다는 구분이 핵심이다.

## 선별할 때 주의할 차이

원본은 스킬 선택, 설계 확인, TDD 등에 강한 의무 표현을 사용한다. 개인 스킬셋에서는 원칙의 가치와 그 원칙을 항상 적용하는 비용을 구분해 판단해야 한다.

writing-skills는 description에 호출 조건만 쓰고 작업 흐름 요약을 넣지 말라고 한다. 1순위 Agent Skills는 기능과 적용 상황을 설명하도록 한다. 개인화할 때 기능·사용 조건은 명확히 유지하고 긴 절차를 description에 넣지 않는 방향을 검토할 수 있다. 이는 통합 제안이지 이미 채택한 규칙은 아니다.

brainstorming은 기본적으로 질문을 하나씩 진행한다. Grill Me의 현재 grilling은 선행 조건이 해결된 질문들을 라운드로 묶는다. 동시에 두 질문 형식을 강제하지 말고 작업에 맞는 대화 방식을 선택해야 한다.

보관한 hooks와 플러그인 메타데이터는 시작 시 스킬 연결 방식을 이해하는 참고 자료다. 수집은 설치가 아니며 스크립트, 서버, 훅은 실행하지 않았다.

## 학습 점검

- 요구사항 이해, 설계, 구현 계획은 각각 어떤 결정을 담는가?
- 직접 실행과 분담 실행의 검토 시점·비용 차이는 무엇인가?
- 같은 원인에서 나온 문제들을 병렬 작업으로 나누면 어떤 문제가 생기는가?
- 완료 보고에 필요한 근거와 단순한 자신감을 구분할 수 있는가?
