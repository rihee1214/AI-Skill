# 6장 · 테스트 먼저 쓰기

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · Git `522986da` · [원본 이력](수업별-원본-이력.md)

수업: [6장 테스트 먼저 쓰기](../lessons/0036-superpowers-tdd.html) · 복습 노트: [HTML](../reference/0036-superpowers-tdd.html)

## 이 장에서 기억할 판단

1. 코드를 먼저 쓰고 붙인 테스트는 곧바로 통과해서 버그를 잡을 수 있는지 한 번도 보여 주지 못하기 때문에 Vincent는 실패하는 테스트 없이는 제품 코드를 쓰지 말고 먼저 쓴 코드는 참고용으로도 남기지 말고 지우라고 썼고, 그래서 에이전트는 작동하는 코드가 이미 있어도 테스트를 덧붙이지 않고 코드를 지운 뒤 실패하는 테스트부터 다시 씁니다.
2. 압박 시나리오에서 에이전트가 “취지는 지켰다”며 규칙을 피해 가자 Vincent는 우회로를 하나씩 금지하고 핑계마다 반박을 표의 행으로 적어 두었고, 그래서 에이전트는 “이번 한 번만”이나 “이미 손으로 시험했다” 같은 생각이 들면 그것을 멈추고 다시 시작하라는 신호로 읽습니다.
3. 버릴 시제품이나 설정 파일처럼 TDD가 맞지 않는 경우도 있지만 그 판단을 에이전트에게 맡기면 또 하나의 핑계가 되기 때문에 원문은 예외 셋에 “사용자에게 물어볼 것”을 붙였고, 그래서 에이전트는 예외에 해당해 보여도 혼자 건너뛰지 않고 사용자에게 묻습니다.

## 한 문단 요약

`test-driven-development`는 기본 흐름 5단계에서 작업 하나를 실패하는 테스트와 그것을 통과시키는 코드로 바꿉니다. 코드를 먼저 쓰고 붙인 테스트는 버그를 잡을 수 있는지 보여 주지 못하므로, 실패하는 테스트 없이는 제품 코드를 쓰지 않고 먼저 쓴 코드는 참고용으로도 남기지 말고 지웁니다. 이 문구는 압박 시나리오에서 에이전트가 찾은 우회로를 하나씩 막으며 다듬은 것이고, 자기 합리화 표 11행과 위험 신호 13개가 그 핑계를 모아 둡니다. 예외 셋(버릴 시제품, 생성된 코드, 설정 파일)이 있지만 그것을 쓸지는 사용자에게 묻고 정합니다.

## 기억할 원문

**실패하는 테스트가 먼저 없으면 제품 코드를 쓰지 않는다.** [[#참고문헌 1|1)]]

“NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST”. 스킬의 철칙입니다.

**테스트보다 코드를 먼저 썼나? 지워라. 처음부터 다시 하라.** [[#참고문헌 1|1)]]

참고용으로 남기기, 고쳐 쓰기, 들여다보기를 하나씩 금지합니다. 시험에서 에이전트가 찾은 우회로를 막은 목록입니다.

**테스트가 실패하는 모습을 보지 않았다면 그 테스트가 옳은 것을 시험하는지 알 수 없다.** [[#참고문헌 2|2)]]

지우라는 지시의 이유입니다. 나중에 붙인 테스트는 곧바로 통과해서 버그를 잡을 수 있는지 보여 주지 못합니다.

**예외(사용자에게 물어볼 것).** [[#참고문헌 6|6)]]

예외 셋을 쓸지는 에이전트가 아니라 사용자가 정합니다. 바로 다음 줄은 “이번 한 번만 건너뛰자”는 생각을 자기 합리화라고 합니다.

## 배운 개념

| 개념 | 핵심 |
| --- | --- |
| 레드·그린·리팩터 순환 | RED(최소 테스트 하나) → 실패 확인(오류가 아니라 기능이 없어서 실패) → GREEN(가장 단순한 코드) → 통과 확인 → REFACTOR(그린 뒤에만, 동작 추가 없음). 두 확인 단계는 반드시 합니다. 통과 확인의 “다른 테스트”는 내 파일만이 아니라 프로젝트 전체 테스트입니다. 테스트 파일 하나를 지목하자 세션이 12번 중 11번 그 파일만 실행했다는 결과(작성자 자체 시험)로 들어간 문장입니다. [[#참고문헌 3\|3)]] |
| 흔한 자기 합리화 · 위험 신호 | “나중에 테스트할게”, “이미 손으로 시험했다”, “X시간을 지우는 건 낭비”, “참고용으로 두자” 같은 핑계와 반박입니다. 위험 신호 13개는 모두 “코드를 지우고 TDD로 다시”로 끝납니다. 설명 절을 지우자 “일단 쓰고 테스트는 나중에” 압박에서 테스트를 먼저 쓴 경우가 10번 중 8번에서 5번으로 줄었다고 해서(작성자 자체 시험, Claude와 Codex에서 확인) 반박을 표의 행으로 옮겼습니다. [[#참고문헌 4\|4)]] |
| 좋은 테스트와 목 | 모든 테스트는 자기가 잡아낼 고장을 말할 수 있어야 하고 진짜 코드를 실행해야 합니다. 테스트를 쓰기 전에 어떤 제품 코드 변경이 이 테스트를 실패시키는지 답하고, 기대값은 시험할 코드와 따로 정합니다. 목 자체는 검사하지 않고 느리거나 외부에 있는 층만 목으로 바꿉니다. [[#참고문헌 5\|5)]] |
| 변이 점검 | 제품 코드를 머릿속으로 틀리게 바꿔 보고 그럴듯한 변이마다 테스트 하나는 실패해야 합니다. [[#참고문헌 5\|5)]] |

## 판단 근거와 어긋나는 곳

(원문) 강한 문구의 근거는 `writing-skills`에 있습니다. 압박 시나리오에서 반박 문장만 넣었을 때는 에이전트가 “취지는 지켰다”며 버텼고, “문구를 어기면 취지를 어긴 것”을 넣은 뒤에야 지우기를 골랐습니다. [[#참고문헌 7|7)]] 사용자 지시는 스킬보다 앞섭니다. [[#참고문헌 6|6)]]

(해석) README의 “Write tests first, always”에는 예외 셋이 보이지 않습니다. “에이전트가 스스로 예외를 만들지 않는다”로 읽으면 두 글이 맞습니다. README 5단계는 “커밋”까지 적지만 스킬 본문에는 커밋 단계가 없습니다. 완료 점검표의 “새 함수·메서드마다 테스트”는 `writing-good-tests.md`의 “사소한 코드에는 테스트 없음”과 부딪칩니다. [[#참고문헌 8|8)]]

(해석) pstack의 tdd는 값싼 경로가 있는 버그 수정에만 쓰고, Matt의 tdd는 리팩터링을 code-review로 넘겼습니다. Superpowers는 모든 기능·버그 수정·리팩터링에 쓰고 먼저 쓴 코드를 지우며 리팩터를 순환 안에 둡니다.

판단 단계에서 다룰 질문: 이미 손으로 검증한 큰 변경에서 지우고 다시 쓰는 비용이 얻는 확신보다 큰 때는 언제일까? “모든 함수에 테스트”와 “사소한 코드에는 테스트 없음”이 갈릴 때 누가 어떤 기준으로 정할까?

## 복습 질문

계획의 작업 하나를 맡은 에이전트가 “할인 계산 함수를 먼저 구현하고 손으로 확인한 뒤 테스트 세 개를 붙였는데 모두 처음부터 통과했다, 40분 들인 코드라 지우지 않았다”고 보고했습니다. 원문은 왜 이 테스트들을 증거로 보지 않는지, 에이전트는 이 코드를 어떻게 했어야 하는지 원문 구절을 근거로 설명해 보세요. 예시 답은 [수업](../lessons/0036-superpowers-tdd.html#recall)에 있습니다.

예시 답에서는 원문이 요구한 행동(핵심 원칙에 따라 처음부터 통과한 테스트를 증거로 보지 않음, 먼저 쓴 코드를 지우고 실패 확인부터 다시 함, 40분은 매몰 비용)과 독자가 추론한 대응(보고를 바로잡고, 예외라고 여겨지면 사용자에게 묻기)을 나눕니다.

## 원본 경로

- `skills/test-driven-development/SKILL.md` (330줄)
- `skills/test-driven-development/writing-good-tests.md` (198줄)
- `skills/writing-skills/references/testing-skills-with-subagents.md` (TDD 스킬을 다듬은 예)
- `RELEASE-NOTES.md` (v6.4.1 Test-Driven Development, v6.2.0 Skills)

모두 `01-originals/obra--superpowers/2026-12-14--522986dabe61/files/` 아래에 있습니다.

## 참고문헌

### 참고문헌 1

**철칙과 먼저 쓴 코드 지우기**  
“NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST” · 실패하는 테스트가 먼저 없으면 제품 코드를 쓰지 않는다. (34번째 줄)  
“Write code before the test? Delete it. Start over.” · 테스트보다 코드를 먼저 썼나? 지워라. 처음부터 다시 하라. (37번째 줄. 예외 없음 네 줄은 39번째 줄부터 43번째 줄까지)  
[skills/test-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/test-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L31-L45)

### 참고문헌 2

**핵심 원칙**  
“**Core principle:** If you didn't watch the test fail, you don't know if it tests the right thing.” · 핵심 원칙: 테스트가 실패하는 모습을 보지 않았다면 그 테스트가 옳은 것을 시험하는지 알 수 없다. (12번째 줄)  
[skills/test-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/test-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L8-L14)

### 참고문헌 3

**순환과 프로젝트 전체 테스트**  
“**"Other tests" means the project's suite, not just your file.**” · “다른 테스트”는 내 파일만이 아니라 프로젝트의 테스트 전체를 뜻한다. (SKILL.md 185번째 줄. Red-Green-Refactor 절은 47번째 줄부터 206번째 줄까지. [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L47-L206))  
“When a task named one test file, sessions ran only that file in 11 of 12 probe runs, so a broken test next door went unseen.” · 작업이 테스트 파일 하나를 지목하자 세션은 12번 중 11번 그 파일만 돌렸고 옆의 깨진 테스트를 보지 못했다. (RELEASE-NOTES.md v6.4.1, 321번째 줄. [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L319-L321))

### 참고문헌 4

**자기 합리화 표, 위험 신호, 표의 행으로 옮긴 이유**  
“**All of these mean: Delete code. Start over with TDD.**” · 이 모두가 뜻하는 것: 코드를 지워라. TDD로 다시 시작하라. (SKILL.md 254번째 줄. 표는 222번째 줄부터 236번째 줄까지, 위험 신호는 238번째 줄부터 254번째 줄까지. [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L222-L254))  
“(control 8/10 → treatment 5/10, corroborated on Claude and Codex)” · (대조군 10번 중 8번 → 처치군 5번, Claude와 Codex에서 확인) (RELEASE-NOTES.md v6.2.0, 400번째 줄. [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L400))

### 참고문헌 5

**writing-good-tests**  
“1. Every test names the break it catches 2. Every test exercises the real thing” · 1. 모든 테스트는 자기가 잡는 고장을 댄다. 2. 모든 테스트는 진짜 코드를 실행한다. (12번째 줄부터 13번째 줄까지)  
“**The mock earns no assertions.**” · 목 자체는 검사하지 않는다. (83번째 줄. 원칙 2는 81번째 줄부터 148번째 줄까지, 변이 점검은 157번째 줄부터 169번째 줄까지)  
[skills/test-driven-development/writing-good-tests.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/test-driven-development/writing-good-tests.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/writing-good-tests.md#L1-L198)

### 참고문헌 6

**예외 셋과 사용자 지시**  
“**Exceptions (ask your human partner):** - Throwaway prototypes - Generated code - Configuration files” · 예외(사용자에게 물어볼 것): 버릴 시제품, 생성된 코드, 설정 파일. (SKILL.md 24번째 줄부터 27번째 줄까지. 330번째 줄은 “No exceptions without your human partner's permission.” [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L24-L29))  
“User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills” · 사용자 지시(CLAUDE.md, AGENTS.md, GEMINI.md 등과 직접 요청)는 스킬보다 앞선다. (using-superpowers SKILL.md 65번째 줄. [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L65))

### 참고문헌 7

**TDD 스킬을 다듬은 시험**  
“Added: "Violating letter is violating spirit" Re-tested: Agent chose A (delete it)” · 추가: “문구를 어기면 취지를 어긴 것이다”. 다시 시험: 에이전트는 A(지우기)를 골랐다. (300번째 줄부터 301번째 줄까지. Example: TDD Skill Bulletproofing 절 282번째 줄부터 306번째 줄까지)  
[skills/writing-skills/references/testing-skills-with-subagents.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/testing-skills-with-subagents.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/testing-skills-with-subagents.md#L282-L306)

### 참고문헌 8

**README의 철학과 5단계**  
“**Test-Driven Development** - Write tests first, always” · 테스트 주도 개발: 테스트를 먼저, 언제나 쓴다. (369번째 줄)  
“write failing test, watch it fail, write minimal code, watch it pass, commit. Deletes code written before tests.” · 실패하는 테스트를 쓰고, 실패를 보고, 최소 코드를 쓰고, 통과를 보고, 커밋한다. 테스트보다 먼저 쓴 코드는 지운다. (318번째 줄 뒷부분)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기(318)](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L318) · [인용 위치 열기(369)](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L369)
