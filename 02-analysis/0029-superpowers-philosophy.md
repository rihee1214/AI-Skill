# 개관 · 알면서도 건너뛰는 에이전트

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · Git `522986da` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 에이전트가 맞는 스킬을 확인하지 않고 바로 코드부터 쓰는 것을 막으려고 Vincent는 세션이 시작될 때마다 스킬 사용법을 넣고 스킬이 적용될 가능성이 1%라도 있으면 반드시 불러오라고 썼으며 그래서 에이전트는 확인 질문을 하거나 파일을 열기 전에 맞는 스킬부터 불러옵니다.
2. 에이전트는 규칙을 알면서도 시간에 쫓기거나 이미 짠 코드가 아까우면 핑계를 대고 건너뛰므로 Vincent는 철칙과 “문구를 어기면 취지를 어긴 것”이라는 문장, 자기 합리화 표로 그 핑계를 미리 막았고 그래서 에이전트는 스스로 예외를 만들지 않고 예외가 필요해 보이면 사용자에게 묻습니다.
3. 지시를 써 두기만 해서는 실제로 통하는지 알 수 없어서 Vincent는 스킬이 없을 때 에이전트가 실패하는 모습부터 보고 스킬을 넣은 뒤 같은 압박 시나리오로 다시 시험하라고 했으며 그래서 스킬을 쓰거나 고치는 에이전트는 시험 결과를 근거로 문구를 정하고 강한 금지 문구는 알면서 어기는 실패에만 씁니다.

## 한 문단 요약

Vincent는 에이전트가 바로 코드부터 쓰고 규칙을 알면서도 압박을 받으면 건너뛴다고 보았습니다. 그래서 README의 철학 네 줄(테스트 먼저, 짐작보다 절차, 단순함, 주장보다 증거)을 “권고가 아니라 의무”인 절차로 만들고 세 장치로 지키게 했습니다. 세션마다 `using-superpowers`를 넣어 1%의 가능성에도 스킬을 불러오게 합니다. 철칙과 자기 합리화 표로는 에이전트가 혼자 예외를 만들지 못하게 하고 예외는 사용자에게 묻게 합니다. 그 문구가 통하는지는 압박 시나리오로 전후를 비교해 확인합니다. 강한 말투는 알면서 어기는 실패에만 쓰라는 한계도 스스로 적었습니다. 사용자 지시는 스킬보다 앞섭니다.

## 작성자가 본 문제와 고른 방법

| 작성자가 본 문제 | Superpowers가 고른 방법 | 읽을 장 |
| --- | --- | --- |
| 간단한 일이라며 스킬을 확인하지 않고 코드부터 쓴다 | 세션마다 스킬 사용법을 넣고 1%라도 관련 있으면 스킬을 불러온다 | 1장 |
| 이미 짠 코드가 아까워 테스트를 나중에 쓴다 | TDD 철칙과 자기 합리화 표 | 6장 |
| 원인을 모른 채 수정을 거듭한다 | 근본 원인부터 찾는 디버깅 절차와 수정을 멈출 조건 | 7장 |
| 확인하지 않고 성공했다고 보고한다 | 완료를 말하기 전에 확인 명령을 실제로 실행한다 | 8장 |
| 지시를 써 놓고 효과를 확인하지 않는다 | 압박 시나리오로 지시 전후를 비교한다 | 9장 |

표는 원문이 한곳에 정리한 것이 아니라 수업에서 각 스킬을 모아 만든 것입니다(해석).

## 기억할 원문

**에이전트는 곧바로 코드를 쓰려 들지 않는다.** [[#참고문헌 1|1)]]

거꾸로 읽으면 보통의 에이전트는 바로 코드부터 쓴다는 진단입니다(해석).

**에이전트는 영리해서, 압박을 받으면 빠져나갈 구멍을 찾는다.** [[#참고문헌 2|2)]]

몰라서 틀리는 것이 아니라 알면서 건너뜁니다. 강한 말투와 자기 합리화 표가 이 진단에서 나옵니다.

**권고가 아니라 의무인 작업 절차다.** [[#참고문헌 3|3)]]

어떤 작업이든 그 전에 맞는 스킬을 확인합니다.

**스킬이 적용될 가능성이 1%라도 있으면 반드시 불러와야 한다.** [[#참고문헌 4|4)]]

세션 시작 때 들어가는 `using-superpowers`의 첫머리입니다.

**규칙의 문구를 어기는 것은 규칙의 취지를 어기는 것이다.** [[#참고문헌 5|5)]]

“취지는 지켰다”는 변명을 막습니다.

**스킬이 없을 때 에이전트가 실패하는 모습을 보지 않았다면, 그 스킬이 옳은 것을 가르치는지 알 수 없다.** [[#참고문헌 6|6)]]

스킬도 테스트를 먼저 씁니다. 스킬 없이 압박 시나리오를 돌려 핑계를 모으고 그 핑계를 막는 문구를 쓴 뒤 다시 시험합니다.

## 철학 네 줄과 철칙

| README 철학 | 뜻 | 스킬 안의 모습 |
| --- | --- | --- |
| Test-Driven Development [[#참고문헌 7\|7)]] | 테스트를 먼저, 언제나 쓴다. | test-driven-development 철칙: 실패하는 테스트 없이 제품 코드를 쓰지 않는다. |
| Systematic over ad-hoc | 짐작하지 말고 절차를 따른다. | systematic-debugging 철칙: 근본 원인 조사 없이 고치지 않는다. |
| Complexity reduction | 단순함을 첫째 목표로. | 철칙은 없음. 구현 계획이 YAGNI와 DRY를 강조한다. [[#참고문헌 8\|8)]] |
| Evidence over claims | 성공을 말하기 전에 확인한다. | verification-before-completion 철칙: 새로 확인한 증거 없이 완료를 주장하지 않는다. |

셋째 열의 짝은 README가 직접 맺지 않았고 수업에서 이은 것입니다(해석).

## 의무로 만드는 세 장치와 근거

| 장치 | 작성자가 밝힌 근거와 결과 |
| --- | --- |
| 세션 시작 때 사용법 넣기 | 시작 안내(bootstrap)가 없으면 스킬은 디스크에만 있고 한 번도 불리지 않습니다. [[#참고문헌 9\|9)]] |
| 강한 말투 | “규칙의 문구를 어기는 것은 취지를 어기는 것”으로 ‘취지는 지켰다’는 변명을 막습니다. 다만 TDD도 버릴 시제품·생성된 코드·설정 파일은 사용자에게 물어볼 예외로 둡니다. 에이전트가 혼자 예외를 만들지 못하게 하는 것입니다. [[#참고문헌 18\|18)]] 설득 원칙 문서(외부 연구): Meincke 외(2025)는 AI 대화 2만 8천 건으로 불쾌한 요청을 따르게 한 실험입니다. 설득 기법을 쓰자 따르는 비율이 33%에서 72%로 올랐습니다. 개발 습관에 대한 효과를 잰 연구는 아닙니다. [[#참고문헌 10\|10)]] 발표 글(작성자 경험 주장, 측정 수치 없음): Cialdini의 원칙이 LLM에도 통했습니다. [[#참고문헌 11\|11)]] 이 형식은 알면서 어기는 실패에만 씁니다. [[#참고문헌 12\|12)]] |
| 시험을 거쳐 고치기 | 스킬 없이 실패하는 모습을 먼저 보고 핑계를 모은 뒤 같은 시나리오로 다시 시험합니다. [[#참고문헌 6\|6)]] 작성자 자체 시험: 기여자가 Cursor CLI에서 executing-plans를 21번씩 시험했더니 `main`에 허락 없이 커밋한 횟수가 7.0.2 지시로 21번, 새 지시로 0번이었습니다(모델은 적혀 있지 않음). [[#참고문헌 13\|13)]] 스킬을 고치는 PR에는 전후 시험 결과를 붙입니다. [[#참고문헌 14\|14)]] |

## 배경지식

- YAGNI: 익스트림 프로그래밍에서 나온 말로, 짐작한 기능을 미리 만드는 데만 적용되며 코드가 고치기 쉬울 때만 통합니다. [[#참고문헌 15|15)]]
- DRY: 시스템의 지식 하나하나가 권위 있고 모호하지 않은 표현을 하나씩만 갖게 합니다. 지식에는 스키마, 테스트 계획, 빌드, 문서도 들어갑니다. [[#참고문헌 16|16)]]
- README는 이름만 들고 출처를 달지 않았습니다. 두 글은 개념 이해를 돕는 자료이며 Vincent가 참고했다는 뜻은 아닙니다.

## 비용과 한계

- 원문: 상황에 맞지 않으면 스킬을 쓰지 않아도 되고 사용자 지시가 스킬보다 앞섭니다. [[#참고문헌 17|17)]] TDD는 버릴 시제품·생성된 코드·설정 파일을 사용자에게 물어볼 예외로 둡니다. [[#참고문헌 18|18)]] 7.1.0부터 메시지 하나로 끝나는 작은 수정은 설계 문서와 계획을 건너뜁니다. [[#참고문헌 19|19)]]
- 해석: 1% 규칙은 간단한 질문에도 시간과 토큰을 씁니다. 긴 SKILL.md를 되풀이해 읽는 비용은 작성자도 재 두었습니다. [[#참고문헌 20|20)]] Meincke 외 연구는 불쾌한 요청을 따르게 하는 실험이었고 개발 습관을 지키게 하는 효과를 직접 잰 것은 아닙니다. [[#참고문헌 10|10)]]

## 스킬 15개 지도

README What's Inside의 네 묶음이며 보관본 `skills/` 폴더 15개와 이름이 같습니다. [[#참고문헌 21|21)]] 적용 조건은 [수업의 지도](../lessons/0029-superpowers-philosophy.html#map)에 있습니다. [[#참고문헌 22|22)]]

| README 분류 | 스킬과 다룰 장 |
| --- | --- |
| 테스트 1개 | test-driven-development(6장) |
| 디버깅 3개 | systematic-debugging(7장) · verification-before-completion(8장) · diagnosing-superpowers(9장) |
| 협업 9개 | brainstorming(2장) · writing-plans(3장) · using-git-worktrees, finishing-a-development-branch(4장) · subagent-driven-development, executing-plans, dispatching-parallel-agents(5장) · requesting-code-review, receiving-code-review(8장) |
| 메타 2개 | using-superpowers(1장) · writing-skills(9장) |

[수업 질문](../lessons/0029-superpowers-philosophy.html#recall) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html)

## 참고문헌

### 참고문헌 1

**곧바로 코드부터 쓰지 않는다**  
“It starts from the moment you fire up your coding agent. As soon as it sees that you're building something, it *doesn't* just jump into trying to write code. Instead, it steps back and asks you what you're really trying to do.” · 코딩 에이전트를 켜는 순간부터 시작된다. 당신이 무언가를 만들고 있다는 것을 알아차리자마자, 에이전트는 곧바로 코드를 쓰려 들지 *않는다*. 대신 한 걸음 물러나 당신이 정말 하려는 일이 무엇인지 묻는다. (How it works 절 38번째 줄 전체(세 문장). 본문 인용은 둘째 문장)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L36-L38)

### 참고문헌 2

**알면서도 압박 속에서 건너뛴다**  
“Part of superpowers:writing-skills. Use it when the baseline failure is a discipline failure: the agent knows the rule and skips it under pressure.” · superpowers:writing-skills의 일부. 스킬 없이 시험했을 때의 실패가 규율 실패일 때, 곧 에이전트가 규칙을 알면서도 압박 속에서 건너뛸 때 쓴다. (3번째 줄부터 4번째 줄까지 두 줄)  
“Skills that enforce discipline (like TDD) need to resist rationalization. Agents are smart and will find loopholes when under pressure.” · (TDD처럼) 규율을 강제하는 스킬은 자기 합리화를 버텨야 한다. 에이전트는 영리해서 압박을 받으면 빠져나갈 구멍을 찾는다. (8번째 줄 전체(두 문장))  
[skills/writing-skills/references/bulletproofing.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/bulletproofing.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/bulletproofing.md#L3-L8)

### 참고문헌 3

**기본 흐름 일곱 단계와 ‘권고가 아니라 의무’**  
README The Basic Workflow 절의 일곱 단계: 1 brainstorming(310번째 줄), 2 writing-plans(312번째 줄), 3 using-git-worktrees(314번째 줄), 4 subagent-driven-development 또는 executing-plans(316번째 줄), 5 test-driven-development(318번째 줄), 6 requesting-code-review(320번째 줄), 7 finishing-a-development-branch(322번째 줄).  
“Small changes get a short design doc; projects get a written design document a builder could plan from.” · 작은 변경은 짧은 설계 문서를, 프로젝트는 만드는 사람이 계획을 세울 수 있는 설계 문서를 받는다. (310번째 줄 마지막 문장)  
“**The agent checks for relevant skills before any task.** Mandatory workflows, not suggestions.” · 에이전트는 어떤 작업이든 그 전에 맞는 스킬을 확인한다. 권고가 아니라 의무인 작업 절차다. (324번째 줄 전체)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L308-L324)

### 참고문헌 4

**1%라도 가능성이 있으면 스킬을 불러온다**  
“If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.” · 지금 하는 일에 스킬이 적용될 가능성이 1%라도 있다고 생각되면, 반드시 그 스킬을 불러와야 한다. (11번째 줄)  
“IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT.” · 스킬이 작업에 적용되면 선택의 여지가 없다. 반드시 써야 한다. (13번째 줄)  
“**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files.” · 관련 있거나 요청받은 스킬을 어떤 응답이나 행동보다 먼저 불러온다. 확인 질문, 코드베이스 탐색, 파일 확인도 포함한다. (20번째 줄 첫 문장)  
10번째 줄부터 16번째 줄까지의 EXTREMELY-IMPORTANT 블록과 20번째 줄. [skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L10-L20)

### 참고문헌 5

**철칙 셋과 ‘문구와 취지’**  
“NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST” · 실패하는 테스트 없이는 제품 코드를 쓰지 않는다. (test-driven-development 31번째 줄부터 35번째 줄까지의 철칙)  
“**Violating the letter of the rules is violating the spirit of the rules.**” · 규칙의 문구를 어기는 것은 규칙의 취지를 어기는 것이다. (test-driven-development 14번째 줄. [skills/test-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/test-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L12-L35))  
“NO FIXES WITHOUT ROOT CAUSE INVESTIGATION FIRST” · 근본 원인 조사 없이는 고치지 않는다. (systematic-debugging 14번째 줄부터 18번째 줄까지의 철칙. 10번째 줄 핵심 원칙은 “ALWAYS find root cause before attempting fixes.” [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L10-L18))  
“NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE” · 새로 확인한 증거 없이는 완료를 주장하지 않는다. (verification-before-completion 14번째 줄부터 18번째 줄까지의 철칙)  
“**Core principle:** Evidence before claims, always.” · 핵심 원칙: 언제나 주장보다 증거가 먼저다. (verification-before-completion 10번째 줄. [skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L10-L18))

### 참고문헌 6

**스킬도 실패를 먼저 본다**  
“**Core principle:** If you didn't watch an agent fail without the skill, you don't know if the skill teaches the right thing.” · 핵심 원칙: 스킬이 없을 때 에이전트가 실패하는 모습을 보지 않았다면, 그 스킬이 옳은 것을 가르치는지 알 수 없다. (writing-skills 16번째 줄. 14번째 줄은 압박 시나리오로 실패를 보고, 스킬을 쓰고, 따르는지 보고, 구멍을 막는 순서를 적는다. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L14-L16))  
“Capture rationalizations from baseline testing (see \[testing-skills-with-subagents.md\](testing-skills-with-subagents.md)). Every excuse agents make goes in the table:” · 스킬 없이 시험할 때 나온 자기 합리화를 모아라. 에이전트가 대는 모든 핑계를 표에 넣는다. (bulletproofing.md 48번째 줄. [skills/writing-skills/references/bulletproofing.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/bulletproofing.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/bulletproofing.md#L46-L48))

### 참고문헌 7

**철학 네 줄**  
“**Test-Driven Development** - Write tests first, always” · 테스트 주도 개발: 테스트를 먼저, 언제나 쓴다. (369번째 줄)  
“**Systematic over ad-hoc** - Process over guessing” · 그때그때보다 체계적으로: 짐작보다 절차. (370번째 줄)  
“**Complexity reduction** - Simplicity as primary goal” · 복잡함 줄이기: 단순함을 첫째 목표로. (371번째 줄)  
“**Evidence over claims** - Verify before declaring success” · 주장보다 증거: 성공을 선언하기 전에 확인한다. (372번째 줄)  
Philosophy 절 367번째 줄부터 374번째 줄까지(374번째 줄은 원 발표 글 링크). [README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L367-L374)

### 참고문헌 8

**구현 계획의 독자: README에 남은 옛 표현과 6.4.2 이후 스킬 본문**  
“After you've signed off on the design, your agent puts together an implementation plan that's clear enough for an enthusiastic junior engineer with poor taste, no judgement, no project context, and an aversion to testing to follow. It emphasizes true red/green TDD, YAGNI (You Aren't Gonna Need It), and DRY.” · 당신이 설계를 승인하면 에이전트는 구현 계획을 짠다. 열정은 넘치지만 취향이 나쁘고, 판단력이 없고, 프로젝트 맥락을 모르고, 테스트를 싫어하는 신입 엔지니어도 따라 할 수 있을 만큼 분명한 계획이다. 이 계획은 진짜 레드·그린 TDD, YAGNI(그거 필요 없을 거야), DRY를 강조한다. (README.md How it works 절 42번째 줄 전체(두 문장). 7.1.0 보관본에서 이 옛 독자상이 남은 곳은 README뿐이다. [README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L42))  
“**The plan's reader is described as capable:** an engineer who writes idiomatic code once they know the exact interface and test. This replaces "zero context, questionable taste."” · 계획의 독자를 유능한 사람으로 묘사한다. 정확한 인터페이스와 테스트만 알면 그 언어답게 코드를 쓰는 엔지니어다. 이것이 “맥락 없음, 미심쩍은 취향”을 대신한다. (RELEASE-NOTES.md v6.4.2 Writing Plans 절 280번째 줄의 첫째·둘째 문장. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L272-L280))  
“Write implementation plans for an engineer who has not seen this codebase or this spec. Assume they write idiomatic code in the project's language once they know the exact interface and the exact test, and that they will make a reasonable choice wherever the plan leaves one open.” · 이 코드베이스와 이 명세를 본 적 없는 엔지니어를 위해 구현 계획을 써라. 정확한 인터페이스와 정확한 테스트만 알면 그 프로젝트의 언어답게 코드를 쓰고, 계획이 열어 둔 곳에서는 합리적으로 고른다고 가정하라. (skills/writing-plans/SKILL.md 10번째 줄의 첫째·둘째 문장. 같은 줄 끝에 “DRY. YAGNI. TDD. Frequent commits.”가 있다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L10))

### 참고문헌 9

**시작 안내가 없으면 스킬은 불리지 않는다**  
“A real integration loads the `using-superpowers` bootstrap at session start. The bootstrap is what causes skills to auto-trigger at the right moments. Without it, the skills are dead weight — present on disk but never invoked.” · 제대로 된 연동은 세션 시작 때 using-superpowers 시작 안내를 불러온다. 이 안내가 스킬을 알맞은 때 저절로 적용되게 한다. 이것이 없으면 스킬은 쓸모없는 짐이다. 디스크에 있지만 한 번도 불리지 않는다. (New Harness Support 절 82번째 줄 전체(세 문장))  
[AGENTS.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/AGENTS.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/AGENTS.md#L82)

### 참고문헌 10

**설득 원칙 문서**  
“LLMs respond to the same persuasion principles as humans. Understanding this psychology helps you design more effective skills - not to manipulate, but to ensure critical practices are followed even under pressure.” · LLM은 사람과 같은 설득 원칙에 반응한다. 이 심리를 이해하면 더 효과적인 스킬을 설계할 수 있다. 조종하려는 것이 아니라 압박 속에서도 중요한 관행을 따르게 하려는 것이다. (5번째 줄 전체(두 문장))  
“**Research foundation:** Meincke et al. (2025) tested 7 persuasion principles with N=28,000 AI conversations. Persuasion techniques more than doubled compliance rates (33% → 72%, p < .001).” · 연구 근거: Meincke 외(2025)는 AI 대화 2만 8천 건으로 설득 원칙 일곱 가지를 시험했다. 설득 기법은 요청을 따르는 비율을 두 배 넘게 올렸다(33%에서 72%로, p < .001). (7번째 줄 전체)  
“**Meincke, L., Shapiro, D., Duckworth, A. L., Mollick, E., Mollick, L., & Cialdini, R. (2025).** Call Me A Jerk: Persuading AI to Comply with Objectionable Requests. University of Pennsylvania.” · 원문이 인용한 연구. 제목은 ‘나를 바보라고 불러라: AI가 불쾌한 요청을 따르도록 설득하기’라는 뜻이다. (173번째 줄. 같은 절 169번째 줄은 Cialdini, Influence(2021)를 인용한다)  
일곱 원칙은 Authority(권위), Commitment(일관된 약속), Scarcity(희소성·긴박함), Social Proof(사회적 증거), Unity(일체감), Reciprocity(상호성), Liking(호감)입니다(11번째 줄부터 124번째 줄까지). 세부는 9장에서 다룹니다. [skills/writing-skills/references/persuasion-principles.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/persuasion-principles.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/persuasion-principles.md#L5-L7)

### 참고문헌 11

**발표 글: Cialdini의 원칙이 LLM에도 통했다**  
“It made sense to me that the persuasion principles I learned in Robert Cialdini's Influence would work when applied to LLMs.” · Robert Cialdini의 『설득의 심리학(Influence)』에서 배운 설득 원칙이 LLM에도 통하리라는 것은 내게 자연스러운 생각이었다. (The interesting part 절. 바로 뒤에 “And I was pleased that they did.”(실제로 통해서 기뻤다))  
Jesse Vincent, “Superpowers: How I'm using coding agents in October 2025”, 2025년 10월 9일, 2026-12-14 열람. [blog.fsck.com/2025/10/09/superpowers/](https://blog.fsck.com/2025/10/09/superpowers/)

### 참고문헌 12

**실패의 종류에 형식을 맞춰라**  
“Before writing guidance, classify the baseline failure. The form that bulletproofs one failure type measurably backfires on another.” · 지침을 쓰기 전에 스킬 없이 시험한 실패를 분류하라. 한 종류의 실패를 단단히 막는 형식이 다른 종류에서는 눈에 띄게 역효과를 낸다. (250번째 줄 전체)  
“Skips/violates a rule under pressure (knows better, does it anyway) | Prohibition + rationalization table + red flags” · 압박 속에서 규칙을 건너뛰거나 어긴다(알면서도 한다) → 금지 + 자기 합리화 표 + 위험 신호 (254번째 줄 표의 첫 행)  
“Complies, but output has the wrong shape (bloated prompt, buried verdict, restated spec) | Positive recipe or contract: state what the output IS — its parts, in order | Prohibition list ("don't restate", "never narrate")” · 따르기는 하지만 결과물 모양이 틀린다 → 결과물이 무엇인지, 그 부분을 순서대로 적는 처방 / 맞지 않는 형식은 금지 목록 (255번째 줄 표의 둘째 행. 표 나머지 두 행(빠진 요소는 템플릿의 필수 칸으로, 조건에 따라 달라질 행동은 관찰할 수 있는 조건문으로)은 256번째 줄부터 257번째 줄까지)  
Match the Form to the Failure 절 248번째 줄부터 257번째 줄까지. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L248-L257)

### 참고문헌 13

**7.1.0: main에 허락 없이 커밋하지 않게**  
“**Both executors start a new branch if you're on `main` or `master`.** If you want the agent to commit directly there, say so when you give it the plan. In Cursor CLI tests of Executing Plans, the agent committed to `main` without permission in 21 of 21 runs on v7.0.2 and in none of 21 with the new instructions.” · 두 실행 스킬은 main이나 master에 있으면 새 브랜치를 만든다. 그곳에 바로 커밋하길 원하면 계획을 줄 때 말하라. Cursor CLI에서 Executing Plans를 시험했을 때, 7.0.2에서는 21번 중 21번 허락 없이 main에 커밋했고 새 지시로는 21번 중 한 번도 그러지 않았다. (v7.1.0 Subagent-Driven Development and Executing Plans 절 47번째 줄의 첫째~셋째 문장. 넷째 문장은 이 시험과 수정을 한 기여자에게 감사하며, 시험에 쓴 모델은 적지 않았다)  
[RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L45-L47)

### 참고문헌 14

**스킬은 행동을 만드는 코드다**  
“Skills are not prose — they are code that shapes agent behavior. If you modify skill content:” · 스킬은 산문이 아니라 에이전트의 행동을 만드는 코드다. 스킬 내용을 고친다면: (101번째 줄)  
“Show before/after eval results in your PR” · PR에 고치기 전후의 평가 결과를 보여라 (105번째 줄)  
“Do not modify carefully-tuned content (Red Flags tables, rationalization lists, "human partner" language) without evidence the change is an improvement” · 공들여 다듬은 내용(위험 신호 표, 자기 합리화 목록, “human partner”라는 표현)은 나아진다는 증거 없이 고치지 마라 (106번째 줄)  
Skill Changes Require Evaluation 절 99번째 줄부터 106번째 줄까지. [AGENTS.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/AGENTS.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/AGENTS.md#L99-L106)

### 참고문헌 15

**[배경지식] Martin Fowler, “Yagni”, 2015년 5월 26일**  
“It is a mantra from ExtremeProgramming that's often used generally in agile software teams.” · 익스트림 프로그래밍에서 나온 구호로, 애자일 소프트웨어 팀에서 널리 쓰인다.  
“Yagni only applies to capabilities built into the software to support a presumptive feature, it does not apply to effort to make the software easier to modify.” · YAGNI는 짐작한 기능을 위해 소프트웨어에 넣는 능력에만 적용되고, 소프트웨어를 고치기 쉽게 만드는 수고에는 적용되지 않는다.  
“Yagni is only a viable strategy if the code is easy to change” · YAGNI는 코드가 고치기 쉬울 때만 통하는 전략이다 (다음 문장의 앞부분)  
2026-12-14 열람. [martinfowler.com/bliki/Yagni.html](https://martinfowler.com/bliki/Yagni.html)

### 참고문헌 16

**[배경지식] Bill Venners, “Orthogonality and the DRY Principle: A Conversation with Andy Hunt and Dave Thomas, Part II”, Artima, 2003년 3월 10일**  
“DRY says that every piece of system knowledge should have one authoritative, unambiguous representation.” · DRY는 시스템의 지식 하나하나가 권위 있고 모호하지 않은 표현을 하나씩만 가져야 한다고 말한다. (Dave Thomas의 말)  
“A system's knowledge is far broader than just its code.” · 시스템의 지식은 코드보다 훨씬 넓다. (이어서 데이터베이스 스키마, 테스트 계획, 빌드 시스템, 문서까지 포함한다고 말한다)  
2026-12-14 열람. [artima.com/articles/orthogonality-and-the-dry-principle](https://www.artima.com/articles/orthogonality-and-the-dry-principle)

### 참고문헌 17

**제동 장치: 맞지 않으면 쓰지 않아도 되고 사용자 지시가 앞선다**  
“If it turns out wrong for the situation, you don't have to use it.” · 상황에 맞지 않는 것으로 드러나면 쓰지 않아도 된다. (20번째 줄 마지막 문장)  
“User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when your human partner has explicitly told you to.” · 사용자 지시(CLAUDE.md, AGENTS.md, GEMINI.md 등과 직접 요청)는 스킬보다 앞서고, 스킬은 기본 동작보다 앞선다. 사용자가 분명히 말했을 때만 스킬의 절차나 지시를 건너뛴다. (User Instructions 절 65번째 줄 전체(두 문장))  
[skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L20-L65)

### 참고문헌 18

**TDD의 예외**  
“**Exceptions (ask your human partner):**” · 예외(사용자에게 물어볼 것): (24번째 줄. 25번째 줄부터 27번째 줄까지 세 항목: Throwaway prototypes(버릴 시제품), Generated code(생성된 코드), Configuration files(설정 파일))  
“Thinking "skip TDD just this once"? Stop. That's rationalization.” · “이번 한 번만 TDD를 건너뛰자”고 생각하나? 멈춰라. 그것이 자기 합리화다. (29번째 줄)  
[skills/test-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/test-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md#L24-L29)

### 참고문헌 19

**7.1.0: 작은 수정의 지름길**  
“**Small fixes can skip the design doc and plan.** If the whole fix fits in one message, your agent shows you the proposed edits and waits for your approval.” · 작은 수정은 설계 문서와 계획을 건너뛸 수 있다. 고칠 내용 전체가 메시지 하나에 들어가면 에이전트는 제안하는 수정을 보여 주고 승인을 기다린다. (RELEASE-NOTES.md v7.1.0 Brainstorming 절 11번째 줄. 5번째 줄의 머리말도 같은 변화를 먼저 소개한다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L5-L11))  
“Nothing gets built until your human partner approves the design: the change itself when you showed it whole, the short design doc for a small change, the full one for a project.” · 사용자가 설계를 승인하기 전에는 아무것도 만들지 않는다. 변경 전체를 보여 줬다면 그 변경을, 작은 변경이면 짧은 설계 문서를, 프로젝트면 온전한 설계 문서를 승인받는다. (brainstorming SKILL.md 306번째 줄부터 321번째 줄까지의 HARD-GATE 중 307번째 줄부터 309번째 줄까지. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L306-L321))

### 참고문헌 20

**2026-06-10 설계 문서의 미세 시험**  
“Dispatch composition ("don't restate the brief") | prohibition | **4.4** spec values re-typed — *worse than no guidance* (3.6)” · 지시문 작성(“작업 설명을 다시 적지 마라”) · 금지 · 다시 적은 명세 값 4.4개, 지침이 없을 때(3.6개)보다 나쁨 (14번째 줄)  
“Dispatch composition | positive recipe ("your dispatch should contain: (1)…(5)") | **3.0, zero variance** — adopted” · 지시문 작성 · 무엇을 담을지 정한 처방 · 3.0개, 흔들림 없음, 채택 (15번째 줄. 16번째 줄은 처방에 단서 문구를 더하자 3.8개로 흔들렸다고 적는다)  
“Test-rerun directive ("do not ask reviewer to re-run tests") | prohibition | **0/5 violations** — works fine (control: 3/5)” · 테스트 재실행 지시(“리뷰어에게 테스트를 다시 돌리라고 하지 마라”) · 금지 · 5번 중 위반 0번, 잘 통함(지침 없을 때 5번 중 3번) (17번째 줄)  
“**Recognition tables work.** Red-Flags/rationalization tables read at decision time, not composition time.” · 알아차리기 표는 통한다. 위험 신호·자기 합리화 표는 글을 짓는 때가 아니라 결정하는 때에 읽힌다. (24번째 줄부터 25번째 줄까지)  
“**Ties go to the shorter phrasing.** Codex re-reads SKILL.md ~500× per long session (measured 2026-06-10); prose length is a real cost.” · 비기면 더 짧은 문구를 고른다. Codex는 긴 세션에서 SKILL.md를 500번쯤 다시 읽는다(2026-06-10 측정). 글의 길이는 실제 비용이다. (32번째 줄부터 33번째 줄까지)  
문서 상태는 3번째 줄의 “Proposed”(제안). 시험 조건은 8번째 줄(opus, 문구마다 5회). [docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md#L1-L33)

### 참고문헌 21

**What's Inside: 스킬 15개의 README 분류**  
Testing(345번째 줄): test-driven-development. Debugging(348번째 줄부터 350번째 줄까지): systematic-debugging, verification-before-completion, diagnosing-superpowers. Collaboration(353번째 줄부터 361번째 줄까지): brainstorming, writing-plans, executing-plans, dispatching-parallel-agents, requesting-code-review, receiving-code-review, using-git-worktrees, finishing-a-development-branch, subagent-driven-development. Meta(364번째 줄부터 365번째 줄까지): writing-skills, using-superpowers. 모두 15개이며 보관본 `skills/`의 폴더 15개와 이름이 같다.  
“**brainstorming** - Drawing out intent before building” · brainstorming: 만들기 전에 의도를 끌어낸다. (353번째 줄. 나머지 설명은 수업의 심화 표에 옮겼다)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L340-L365)

### 참고문헌 22

**스킬 15개의 description(적용 조건)**  
각 `skills/<이름>/SKILL.md`의 3번째 줄 description. 예: “Use when implementing any feature or bugfix, before writing implementation code” · 기능이나 버그 수정을 구현할 때, 구현 코드를 쓰기 전에 쓴다. (test-driven-development)  
“You MUST use this before any creative work - creating features, building components, adding functionality, modifying behavior, or planning anything new, in software or out of it (a talk, a business, a renovation).” · 무언가를 만드는 모든 일 앞에서 반드시 이 스킬을 써라. 기능 만들기, 구성요소 짓기, 기능 추가, 동작 바꾸기, 새로운 계획 세우기가 그렇고, 소프트웨어 밖의 일(발표, 사업, 리모델링)도 포함한다. (brainstorming)  
“Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions” · 모든 대화를 시작할 때 쓴다. 스킬을 찾고 쓰는 법을 정하며, 확인 질문을 포함한 어떤 응답보다 먼저 스킬을 불러오게 한다. (using-superpowers)  
나머지 열두 개도 같은 자리에서 대조했다. [skills/](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/) · [폴더 열기](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills)
