# 구조 개관 · 세션마다 넣는 안내, 일곱 단계, 다음 스킬을 적어 잇는 흐름

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 스킬 파일을 설치해 두기만 해서는 에이전트가 그 스킬을 불러오지 않기 때문에 Vincent는 세션 시작 훅이 새 세션과 /clear, 대화 압축 때마다 using-superpowers 전체를 대화 맨 앞에 넣게 했고 그래서 에이전트는 사용자가 스킬 이름을 말하지 않아도 첫 응답 전에 적용할 스킬부터 확인합니다. [[#참고문헌 1|1)]] [[#참고문헌 15|15)]]
2. 만들기 요청을 받은 에이전트가 무엇을 만들지 정하기 전에 코드부터 쓰지 않도록 README는 일곱 단계를 권고가 아닌 반드시 따르는 흐름으로 정했고 그래서 에이전트는 메시지 하나로 보여 줄 수 없는 변경이면 설계 문서와 구현 계획을 파일로 남기고 사용자의 승인과 선택을 받은 뒤 다음 단계로 넘어갑니다. [[#참고문헌 4|4)]] [[#참고문헌 5|5)]]
3. 다른 스킬 파일을 통째로 끌어오는 표기는 컨텍스트를 차지하므로 writing-skills는 다음 스킬을 이름과 필수 표시(REQUIRED SUB-SKILL)로만 적게 했고 그래서 에이전트는 한 스킬을 마치면 본문에 적힌 다음 스킬을 그때 불러와 사용자가 스킬 이름을 입력하지 않아도 흐름을 잇습니다. [[#참고문헌 17|17)]]

## 한 문단 요약

세션 시작 훅이 새 세션, /clear, 압축 때마다 using-superpowers 전체를 대화 맨 앞에 넣으므로 만들기 요청은 스킬 이름을 말하지 않아도 brainstorming부터 거칩니다. Claude Code에서는 `hooks/hooks.json`(matcher `startup|clear|compact`)이 run-hook.cmd와 session-start를 거쳐 이 일을 합니다. 그 뒤 설계 문서, 구현 계획, 작업마다의 커밋이 차례로 남고 각 스킬 본문이 다음 스킬 이름을 적어 두어 흐름이 이어집니다. 사람은 설계 승인, 실행 방식 선택, 마무리 선택지에서 끼어듭니다.

## 기억할 원문

**시작 안내를 넣는 일이 연동의 전부다. 그것이 없으면 스킬 파일은 디스크에 있어도 불리지 않는다.** [[#참고문헌 1|1)]]

스킬 파일은 어디서나 같고 하네스마다 다른 것은 시작 안내를 넣는 방식뿐입니다. 스킬이 불리지 않으면 먼저 시작 안내가 들어갔는지 봅니다. Claude Code에서는 run-hook.cmd가 bash를 찾지 못하면 조용히 끝나 안내가 빠집니다.

**에이전트는 어떤 일이든 하기 전에 관련 스킬을 확인한다. 권고가 아니라 반드시 따르는 흐름이다.** [[#참고문헌 4|4)]]

다만 7.1.0의 brainstorming은 바뀔 줄 전체를 메시지 하나로 보여 줄 수 있으면 설계 문서와 계획을 건너뜁니다. [[#참고문헌 5|5)]]

**스킬 이름만 쓰고 꼭 불러야 하는지를 드러내는 표시를 붙여라.** [[#참고문헌 17|17)]]

다음 스킬은 이름과 REQUIRED SUB-SKILL 같은 필수 표시로만 적습니다. `@`로 파일을 강제로 불러오는 표기는 컨텍스트를 차지한다며 나쁜 예로 듭니다.

## 흐름 한눈에

| 단계 · 스킬 | 받는 것 | 남기는 것 |
| --- | --- | --- |
| 1. brainstorming | 요청과 관련 코드 | 설계 문서 `docs/superpowers/specs/날짜-주제-design.md` [[#참고문헌 7|7)]] |
| 2. writing-plans | 승인된 설계 문서 | 구현 계획 `docs/superpowers/plans/날짜-기능.md`, 실행 방식 질문 [[#참고문헌 8|8)]] |
| 3. using-git-worktrees | 실행 시작 | 격리된 작업 공간(기본 `.worktrees/`)과 기준 테스트 [[#참고문헌 9|9)]] |
| 4. subagent-driven-development 또는 executing-plans | 계획과 설계 문서 | 작업마다 커밋, 진행 기록 `.superpowers/sdd/` [[#참고문헌 10|10)]] [[#참고문헌 11|11)]] |
| 5. test-driven-development | 작업 하나 | 실패하는 테스트와 통과시키는 코드. 필수로 부르는 것은 executing-plans뿐 [[#참고문헌 12|12)]] |
| 6. requesting-code-review | 브랜치 전체 변경 | 실행 스킬의 마지막 전체 리뷰가 code-reviewer.md를 씀 [[#참고문헌 13|13)]] |
| 7. finishing-a-development-branch | 통과한 전체 테스트 | 병합, PR, 보존 중 사용자가 고른 결과 [[#참고문헌 14|14)]] |

- 시작 안내(Claude Code): `hooks/hooks.json` → `run-hook.cmd` → `session-start` → `hookSpecificOutput.additionalContext`. Cursor는 `additional_context`, Copilot CLI는 맨 위의 `additionalContext`. [[#참고문헌 15|15)]] [[#참고문헌 16|16)]]
- 실행 방식: 사용자가 현재 세션에서 직접 실행을 골랐거나 보조 에이전트 도구가 없으면 executing-plans, 아니면 subagent-driven-development. [[#참고문헌 10|10)]]

## 호출 관계 전수 조사 요약

using-superpowers→brainstorming·systematic-debugging, brainstorming→writing-plans, writing-plans→subagent-driven-development 또는 executing-plans, subagent-driven-development→using-git-worktrees·finishing-a-development-branch, executing-plans→using-git-worktrees·test-driven-development·systematic-debugging·verification-before-completion·finishing-a-development-branch, systematic-debugging→test-driven-development·verification-before-completion, writing-skills→test-driven-development(필수 배경). 다른 스킬이 부르지 않는 스킬은 receiving-code-review, dispatching-parallel-agents, diagnosing-superpowers입니다. [[#참고문헌 17|17)]] [[#참고문헌 18|18)]]

## 원문끼리 어긋나는 곳

- README는 작은 변경도 짧은 설계 문서를 받는다고 적지만 brainstorming과 릴리스 노트는 문서와 계획을 건너뛰는 경우를 둡니다. [[#참고문헌 5|5)]]
- SDD 스크립트 주석은 계획이 커밋되지 않는다고 적는데 릴리스 노트는 “방금 커밋한 계획”이라고 적습니다. [[#참고문헌 19|19)]]
- 이식 안내서는 session-start가 `cat`과 `dirname`을 쓰고 출력 모양이 세 가지라고 적지만 실제 스크립트는 두 명령을 쓰지 않고 네 갈래로 나눕니다. [[#참고문헌 20|20)]]

## 배경지식

Vincent가 참고했다는 뜻이 아니라 이해를 돕는 1차 자료입니다. 원문은 이 문서를 인용하지 않습니다.

- Claude Code의 SessionStart 훅은 matcher로 startup, resume, clear, compact, fork를 고릅니다. `additionalContext`는 화면에 보이지 않은 채 첫 요청 전 대화 맨 앞에 들어갑니다. [[#참고문헌 21|21)]]

## 하네스별 차이(수업의 심화)

- 훅이 없는 하네스는 코드 플러그인(OpenCode, pi)이나 문맥 파일(Gemini CLI)로 같은 글을 넣습니다. Antigravity의 스킬 설명 방식에는 이식 안내서 스스로 구조적 보장이 없다고 적습니다. [[#참고문헌 2|2)]]
- Hermes는 압축 뒤에 실행되는 훅이 없어 아주 긴 세션이 첫 턴까지 압축하면 안내를 잃습니다. 그때 스킬이 불리지 않으면 새 세션을 열라고 합니다. [[#참고문헌 3|3)]]

## 비용과 한계

- **원문** 세션마다 들어가는 스킬은 모든 줄이 세션마다 입력 분량과 비용을 차지하므로 500단어 아래로 쓰라고 합니다. using-superpowers는 492단어입니다. 스킬 문구를 바꾸려면 바꾸기 전과 후의 평가 결과를 내라고도 합니다. [[#참고문헌 6|6)]] [[#참고문헌 22|22)]]
- **해석** 짧은 질문 하나만 하는 세션도 같은 분량의 시작 안내를 씁니다. 다음 스킬을 사람이 고르지 않으니 무엇이 왜 불렸는지 따라가기 어렵습니다.
- 판단 단계에서 다룰 질문: 세션마다 시작 안내를 넣는 비용은 어떤 작업 길이와 빈도에서 이득보다 커질까요? 7.1.0이 늘린 지름길은 “반드시 따르는 흐름”이라는 말과 부딪치지 않을까요?

[수업 질문](../lessons/0030-superpowers-architecture.html#recall) · [수업](../lessons/0030-superpowers-architecture.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0030-superpowers-architecture.html)


## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 `7.1.0` · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md). 원본 링크는 보관본과 고정 커밋 522986dabe61efd8bee711a6ffe30df679cf6195를 가리킵니다.

### 참고문헌 1

**세 구성요소와 시작 안내** · “Superpowers is the same content everywhere. What changes per harness is the thin layer that delivers that content to the model and translates its instructions into the harness's native tools.” · Superpowers는 어디서나 같은 내용이다. 하네스마다 달라지는 것은 그 내용을 모델에게 전하고 지시를 하네스의 실제 도구로 옮기는 얇은 층이다. (33번째 줄부터 35번째 줄까지)  
“**The bootstrap is the entire integration.** Without it, the skill files are inert — present on disk, never invoked.” · 시작 안내가 연동의 전부다. 그것이 없으면 스킬 파일은 움직이지 않는다. 디스크에 있지만 불리지 않는다. (53번째 줄부터 55번째 줄까지에 걸친 두 문장)  
37번째 줄부터 41번째 줄까지는 skills/가 모든 하네스가 그대로 같이 쓰는 원본이며 스킬은 특정 도구 이름 대신 동작(스킬 불러오기, 파일 읽기, 보조 에이전트 보내기)을 적는다고 하고, 43번째 줄부터 47번째 줄까지는 하네스별 도구 대응표가 `references/<harness>-tools.md`에 있다고 한다. 49번째 줄부터 52번째 줄까지는 세션마다 using-superpowers 전체를 <EXTREMELY_IMPORTANT> 태그로 감싸 넣는다고 적는다.  
[docs/porting-to-a-new-harness.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/porting-to-a-new-harness.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/porting-to-a-new-harness.md#L31-L55)

### 참고문헌 2

**Antigravity는 스킬 설명으로 시작한다** · “Antigravity lists each installed skill's description, and the description of the `using-superpowers` skill prompts the model to load that skill at the start of a conversation.” · Antigravity는 설치된 스킬마다 설명을 보여 주고, using-superpowers 스킬의 설명이 대화를 시작할 때 모델이 그 스킬을 불러오게 한다. (README 92번째 줄부터 94번째 줄까지의 첫 문장)  
“**There's no structural guarantee the trigger fires.**” · 이 방식이 실제로 스킬을 불러온다는 구조적 보장은 없다. (porting 564번째 줄) 같은 항목은 <EXTREMELY_IMPORTANT> 감싸기도, 압축 뒤 다시 넣기도 없고 모델이 설명을 보고 움직이기로 하느냐에 달렸다고 적는다(565번째 줄부터 569번째 줄까지).  
[docs/porting-to-a-new-harness.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/porting-to-a-new-harness.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/porting-to-a-new-harness.md#L549-L569)

### 참고문헌 3

**Hermes와 pi** · “Note: Hermes has no post-compaction hook, so a very long session that compacts over its first turn loses the bootstrap — start a fresh session if skills stop triggering.” · Hermes에는 압축 뒤에 실행되는 훅이 없다. 그래서 아주 긴 세션이 첫 턴까지 압축해 버리면 시작 안내를 잃는다. 스킬이 더 불리지 않으면 새 세션을 시작하라. (277번째 줄부터 279번째 줄까지의 둘째 문장)  
251번째 줄은 pi 확장이 압축 뒤를 포함해 모든 요청에 using-superpowers 시작 안내를 넣는다고 적는다.  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L251-L279)

### 참고문헌 4

**README의 기본 흐름** · 310번째 줄부터 322번째 줄까지 일곱 단계: brainstorming(무엇이든 만들기 전), writing-plans(승인된 설계와 함께), using-git-worktrees(계획 승인 뒤 실행 시작 때), subagent-driven-development 또는 executing-plans(계획과 함께), test-driven-development(구현하는 동안), requesting-code-review(브랜치 전체, 중요한 지점, 병합 전), finishing-a-development-branch(작업이 끝났을 때).  
“**The agent checks for relevant skills before any task.** Mandatory workflows, not suggestions.” · 에이전트는 어떤 일이든 하기 전에 관련 스킬을 확인한다. 권고가 아니라 반드시 따르는 흐름이다. (324번째 줄 전체)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L308-L324)

### 참고문헌 5

**brainstorming의 첫 판단과 7.1.0의 변화** · “If the whole change fits in a message (the actual lines you'd add or edit, a fix or a tweak), showing it is the design.” · 바뀔 줄 전체가 메시지 하나에 들어가면(더하거나 고칠 실제 줄, 수정이나 손질), 그것을 보여 주는 일이 곧 설계다. (42번째 줄부터 43번째 줄까지의 첫 문장) 45번째 줄부터 46번째 줄까지는 한 번에 보여 준 변경에는 설계 문서도 계획도 없다고 한다.  
22번째 줄부터 28번째 줄까지의 세 경우: 요청에 중요한 것이 다 있으면 하고 알린다. 한 파일에 들어가는 새 도구이고 빠진 것에 뻔한 기본값이 있으면 만들고 고른 기본값을 알린다. 중요한 것이 빠졌으면 대화를 시작한다.  
릴리스 노트 7.1.0의 11번째 줄은 “Small fixes can skip the design doc and plan.”(작은 수정은 설계 문서와 계획을 건너뛸 수 있다)라고 적는다. 같은 날 README 310번째 줄은 아직 “Small changes get a short design doc”(작은 변경은 짧은 설계 문서를 받는다)라고만 적는다.  
[skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L17-L46) [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L11)

### 참고문헌 6

**세션마다 들어가는 스킬의 크기** · “**Every-session / bootstrap skills:** Aim for `<500 words` (`wc -w path/to/skill/SKILL.md`) — they load into every conversation, so every line pays rent on every session.” · 세션마다 들어가는 시작 안내 스킬은 500단어 아래를 목표로 하라. 모든 대화에 들어가므로 모든 줄이 세션마다 입력 분량과 비용을 차지한다. (130번째 줄 전체)  
2026-12-14 보관본의 using-superpowers/SKILL.md는 `wc -w` 기준 492단어, 3,192바이트다.  
[skills/writing-skills/references/discovery.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/discovery.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/discovery.md#L130)

### 참고문헌 7

**설계 문서가 남는 곳** · “**Where it goes:** in a software repo, `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed by path so nothing else already staged goes in with it” · 둘 곳: 소프트웨어 저장소라면 docs/superpowers/specs/YYYY-MM-DD-<주제>-design.md에 두고, 이미 스테이징된 다른 것이 함께 들어가지 않게 경로를 지정해 커밋한다. (280번째 줄부터 282번째 줄까지) 284번째 줄부터 285번째 줄까지는 저장소가 아니면 알맞은 곳을 골라 말하고, 사용자의 선호가 둘 다보다 앞선다고 한다.  
30번째 줄부터 36번째 줄까지는 구현 전에 차례로 접근법 고르기, 설계 문서 쓰기, 승인 받기, writing-plans 불러오기를 하라고 하고, 248번째 줄부터 252번째 줄까지의 표는 한 번에 보여 준 변경은 설계 문서 없음, 작은 변경은 짧은 문서, 프로젝트는 전체 문서로 나눈다.  
[skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L30-L285)

### 참고문헌 8

**구현 계획이 남는 곳과 실행 방식 질문** · “**Save plans to:** `docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md`” · 계획은 docs/superpowers/plans/YYYY-MM-DD-<기능 이름>.md에 저장하라. (16번째 줄) 17번째 줄은 사용자의 위치 선호가 이 기본값보다 앞선다고 한다.  
67번째 줄부터 68번째 줄까지는 계획 머리말의 Spec 칸에 설계 문서 경로를 적어 실행하는 쪽이 둘 다 읽게 한다. 181번째 줄부터 185번째 줄까지는 사용자가 이미 실행 방식을 정했으면 검토만 묻고 그 방식을 쓰며, 아니면 검토와 함께 실행 방식을 고르게 하라고 한다. 191번째·192번째 줄의 두 선택지는 작업마다 새 보조 에이전트와 리뷰를 쓰는 Subagent-driven(가장 꼼꼼, 비쌈)과 이 세션에서 직접 하고 끝에 한 번 리뷰하는 Native(가장 싸고 빠름)다. 200번째 줄부터 204번째 줄까지는 각각 subagent-driven-development와 executing-plans를 필수 하위 스킬로 적는다.  
[skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L14-L204)

### 참고문헌 9

**작업 공간 격리** · “**If `GIT_DIR != GIT_COMMON` (and not a submodule):** You are already in a linked worktree. Skip to Step 2 (Project Setup). Do NOT create another worktree.” · 이미 연결된 워크트리 안이면 2단계(프로젝트 준비)로 건너뛰고 워크트리를 또 만들지 마라. (37번째 줄)  
45번째 줄부터 49번째 줄까지는 일반 저장소라면 사용자의 지시에 워크트리 선호가 있는지 보고, 없으면 만들기 전에 동의를 구하며, 거절하면 그 자리에서 작업하라고 한다. 96번째 줄은 다른 지침이 없으면 프로젝트 맨 위의 .worktrees/를 기본으로 쓴다고 하고, 143번째 줄부터 152번째 줄까지는 테스트를 돌려 깨끗한 기준을 확인하고 실패하면 보고한 뒤 계속할지 묻게 한다. executing-plans 114번째 줄부터 127번째 줄까지와 SDD 103번째 줄부터 109번째 줄까지는 두 실행 스킬이 준비 단계에서 이 스킬을 쓰고, main이나 master 위라면 첫 수정 전에 새 브랜치를 만들라고 한다.  
[skills/using-git-worktrees/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-git-worktrees/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md#L37-L152)

### 참고문헌 10

**subagent-driven-development를 쓰는 조건** · When to Use 흐름도(35번째 줄부터 50번째 줄까지): 구현 계획이 있고, 작업이 대체로 독립적이고, 사용자가 현재 세션에서 직접 실행을 고르지 않았고 보조 에이전트 도구도 있으면 subagent-driven-development, 사용자가 직접 실행을 골랐거나 보조 에이전트 도구가 없으면 executing-plans로 간다. 작업이 서로 강하게 얽혀 있으면 직접 하거나 brainstorming부터 하라고 한다.  
“Execute plan by dispatching a fresh implementer subagent per task, a task review (spec compliance + code quality) after each, and a broad whole-branch review at the end.” · 작업마다 새 구현 보조 에이전트를 보내고, 작업마다 리뷰(명세 준수와 코드 품질)를 하고, 끝에 브랜치 전체를 넓게 리뷰하는 방식으로 계획을 실행하라. (8번째 줄) 116번째 줄부터 126번째 줄까지는 계획마다 `<repo-root>/.superpowers/sdd/` 아래 git이 무시하는 작업 폴더를 두고 진행 기록 progress.md를 남기라고 한다.  
[skills/subagent-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L8-L126)

### 참고문헌 11

**executing-plans를 쓰는 조건** · “Execute the plan yourself, task by task, in this session: no implementer subagent per task, no reviewer per task. One fresh-context review of the whole branch at the end.” · 이 세션에서 계획을 작업 하나씩 직접 실행하라. 작업마다 구현 보조 에이전트도, 작업마다 리뷰어도 없다. 끝에 새 컨텍스트에서 브랜치 전체를 한 번 리뷰한다. (8번째 줄부터 10번째 줄까지)  
49번째 줄부터 58번째 줄까지의 When to Use: writing-plans의 계획이 있고 사용자가 현재 세션에서 직접 실행을 골랐을 때, 하네스에 보조 에이전트 도구가 없을 때(지어낸 호출 금지), 작업이 대체로 독립적일 때. 64번째 줄부터 68번째 줄까지는 작업마다 리뷰를 원하거나 계획이 길어 뒤쪽 작업이 압축된 컨텍스트에서 돌 때는 subagent-driven-development가 낫다고 한다.  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L8-L68)

### 참고문헌 12

**실행 단계의 TDD** · “**REQUIRED SUB-SKILL:** load superpowers:test-driven-development now, before Task 1.” · 필수 하위 스킬: 첫 작업 전에 지금 superpowers:test-driven-development를 불러오라. (executing-plans 165번째 줄부터 166번째 줄까지)  
SDD의 구현 보조 에이전트 지시문은 “Write tests (following TDD if task says to)”(테스트를 써라. 작업이 TDD를 요구하면 따라서)라고만 적는다(implementer-prompt.md 38번째 줄). SDD의 SKILL.md에는 test-driven-development라는 이름이 나오지 않는다. 2026-12-14 보관본에서 grep으로 확인.  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L165-L168) [skills/subagent-driven-development/implementer-prompt.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/implementer-prompt.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/implementer-prompt.md#L36-L40)

### 참고문헌 13

**리뷰는 실행 스킬 안에서** · “**Executing a plan?** superpowers:subagent-driven-development reviews each task with its own task reviewer, and both it and superpowers:executing-plans end with one whole-branch review using code-reviewer.md. Follow their review steps; don't add a review of your own after each task.” · 계획을 실행 중인가? subagent-driven-development는 작업마다 자기 리뷰어로 리뷰하고, 그것과 executing-plans 둘 다 code-reviewer.md로 브랜치 전체를 한 번 리뷰하며 끝난다. 그들의 리뷰 단계를 따르고 작업마다 따로 리뷰를 덧붙이지 마라. (23번째 줄 전체)  
SDD의 references/final-review.md 14번째 줄부터 24번째 줄까지는 리뷰 꾸러미를 만들어 가장 성능 좋은 모델에게 requesting-code-review의 code-reviewer.md로 보내라고 한다. 44번째 줄부터 46번째 줄까지는 Critical은 바로, Important는 다음으로 가기 전에 고치고 Minor는 기록해 두라고 한다.  
[skills/requesting-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md#L23-L46)

### 참고문헌 14

**마무리의 선택지** · 29번째 줄부터 41번째 줄까지: 전체 테스트를 돌리고 실패하면 보고하고 멈춘다. 선택지는 테스트가 통과한 뒤에 보여 준다.  
“1. Merge back to <base-branch> locally” “2. Push and create a Pull Request” “3. Keep the branch as-is (I'll handle it later)” · 로컬에서 기준 브랜치로 병합, 푸시하고 PR 만들기, 브랜치를 그대로 두기(나중에 처리). (99번째 줄부터 101번째 줄까지) 117번째 줄부터 121번째 줄까지는 작업을 버리는 일은 사용자가 명시적으로 요청할 때만 하고 통합 결정은 사용자의 몫이라고 한다. 165번째 줄부터 168번째 줄까지는 실행 스킬이 남긴 보류 항목을 PR 본문의 “Deferred items”에 옮기라고 한다.  
[skills/finishing-a-development-branch/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/finishing-a-development-branch/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch/SKILL.md#L29-L170)

### 참고문헌 15

**session-start가 출력하는 글** · “session_context="<EXTREMELY_IMPORTANT>\nYou have superpowers.\n\n**Below is the full content of your 'superpowers:using-superpowers' skill - your introduction to using skills. For all other skills, use the 'Skill' tool:**\n\n${using_superpowers_escaped}\n</EXTREMELY_IMPORTANT>"” · “<EXTREMELY_IMPORTANT> 너에게는 슈퍼파워가 있다. 아래는 너의 superpowers:using-superpowers 스킬 전체 내용이다. 스킬 사용법을 소개하는 스킬이다. 다른 모든 스킬은 Skill 도구로 불러라: (본문) </EXTREMELY_IMPORTANT>” (110번째 줄 전체)  
36번째 줄부터 38번째 줄까지는 `skills/using-superpowers/SKILL.md`를 읽을 파일로 정하고 읽지 못하면 “Error reading using-superpowers skill”을 대신 넣는다. 39번째 줄부터 60번째 줄까지는 파일 전체(머리말 포함)를 셸 내장 명령으로 읽고, 62번째 줄부터 109번째 줄까지는 역슬래시, 따옴표, 줄바꿈, 탭을 JSON 문자열에 맞게 바꾼다.  
[hooks/session-start](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/hooks/session-start) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/hooks/session-start#L36-L110)

### 참고문헌 16

**하네스마다 다른 JSON 필드** · “Claude Code reads BOTH additional_context and hookSpecificOutput without deduplication, so we must emit only the field the current platform consumes.” · Claude Code는 additional_context와 hookSpecificOutput을 둘 다 읽고 중복을 없애지 않는다. 그래서 지금 하네스가 읽는 필드 하나만 내보내야 한다. (116번째 줄부터 117번째 줄까지)  
137번째 줄부터 149번째 줄까지의 네 갈래: `CURSOR_PLUGIN_ROOT`가 있으면 `additional_context`, `CLAUDE_PLUGIN_ROOT`만 있으면(Copilot·Muse 아님) `hookSpecificOutput.additionalContext`, `MUSE_PLUGIN_ROOT`가 있으면 같은 중첩 형식, 나머지(Copilot CLI 등)는 맨 위의 `additionalContext`. 151번째 줄은 `exit 0`.  
[hooks/session-start](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/hooks/session-start) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/hooks/session-start#L112-L151)

### 참고문헌 17

**다른 스킬을 적는 표기** · “Use skill name only, with explicit requirement markers:” · 스킬 이름만 쓰고 필수 여부를 드러내는 표시를 붙여라. (200번째 줄)  
201번째 줄과 202번째 줄의 좋은 예는 `**REQUIRED SUB-SKILL:** Use superpowers:test-driven-development`와 `**REQUIRED BACKGROUND:** You MUST understand superpowers:systematic-debugging`다. 204번째 줄은 `@`로 SKILL.md를 강제로 불러오는 표기는 컨텍스트를 태운다며 나쁜 예로 든다. writing-skills가 딸린 문서로 두는 지침이다.  
[skills/writing-skills/references/discovery.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/discovery.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/discovery.md#L198-L204)

### 참고문헌 18

**흐름 밖 스킬을 부르는 곳** · executing-plans 211번째 줄부터 213번째 줄까지: 단계의 출력이 계획의 Expected와 다르고 코드가 틀렸으면 superpowers:systematic-debugging을 써서 원인을 찾으라고 한다. 236번째 줄은 superpowers:verification-before-completion이 작업 완료 주장을 다스린다고 적는다(필수 하위 스킬). systematic-debugging 177번째 줄은 실패하는 테스트를 쓸 때 test-driven-development를, 189번째 줄은 성공을 주장하기 전에 verification-before-completion을 쓰라고 한다.  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L203-L237) [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L177-L189)

### 참고문헌 19

**계획 파일은 커밋되나** · “An executor working in a linked worktree commonly holds an absolute path to the plan in the main checkout (writing-plans leaves the plan uncommitted there)” · 연결된 워크트리에서 일하는 실행 쪽은 흔히 원래 체크아웃에 있는 계획의 절대 경로를 갖고 있다(writing-plans는 계획을 그곳에 커밋하지 않은 채 둔다). (sdd-repo 7번째 줄부터 9번째 줄까지)  
릴리스 노트 7.1.0의 27번째 줄은 “Some tools start from the remote default branch, leaving behind the plan you just committed.”(어떤 도구는 원격 기본 브랜치에서 시작해 방금 커밋한 계획을 두고 간다)라고 적는다. writing-plans/SKILL.md에는 계획 파일 자체를 커밋하라는 지시가 없고, 계획 템플릿 안의 작업 단계에만 커밋이 있다(132번째 줄부터 136번째 줄까지).  
[skills/subagent-driven-development/scripts/sdd-repo](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/scripts/sdd-repo) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/scripts/sdd-repo#L7-L9) [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L27)

### 참고문헌 20

**이식 안내와 실제 스크립트의 차이** · “The dispatched script (`hooks/session-start`) `cat`s the whole `SKILL.md`” · 실행되는 스크립트(hooks/session-start)는 SKILL.md 전체를 cat으로 읽는다. (porting 359번째 줄부터 360번째 줄까지)  
“(The `session-start` script re-derives the root itself via `dirname`, so the script body doesn't depend on this” · session-start 스크립트는 dirname으로 플러그인 위치를 스스로 다시 구한다. (398번째 줄부터 399번째 줄까지)  
366번째 줄은 출력 모양을 “세 가지”라고 적는다. 실제 hooks/session-start는 6번째 줄부터 15번째 줄까지에서 PATH가 깨진 시작 훅에서도 돌도록 dirname과 cat을 일부러 쓰지 않는다고 적고, 137번째 줄부터 149번째 줄까지 Muse 갈래를 더한 네 갈래를 둔다. porting 17번째 줄은 “When this guide and the code disagree, the code wins; fix the guide.”(안내와 코드가 다르면 코드가 맞다. 안내를 고쳐라)라고 적는다.  
[docs/porting-to-a-new-harness.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/porting-to-a-new-harness.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/porting-to-a-new-harness.md#L358-L399) [hooks/session-start](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/hooks/session-start) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/hooks/session-start#L6-L20)

### 참고문헌 21

**배경지식: Claude Code의 훅** · “Hooks are user-defined shell commands, HTTP endpoints, MCP tool calls, LLM prompts, or subagents that execute automatically at specific points in Claude Code's lifecycle.” · 훅은 Claude Code의 생애 주기 특정 시점에 자동으로 실행되는, 사용자가 정의한 셸 명령, HTTP 엔드포인트, MCP 도구 호출, LLM 프롬프트, 보조 에이전트다.  
“Runs when Claude Code starts a new session or resumes an existing session.” · Claude Code가 새 세션을 시작하거나 기존 세션을 다시 열 때 실행된다. (SessionStart 절) matcher 표는 `startup`(새 세션), `resume`(--resume, --continue, /resume), `clear`(/clear), `compact`(자동·수동 압축), `fork`(갈라진 새 세션)를 둔다.  
“Claude Code wraps the string in a system reminder and inserts it into the conversation at the point where the hook fired. Claude reads the reminder on the next model request, but it doesn't appear as a chat message in the interface.” · Claude Code는 그 문자열을 시스템 알림으로 감싸 훅이 실행된 지점에 끼워 넣는다. Claude는 다음 모델 요청에서 그것을 읽지만 화면에 채팅 메시지로 나타나지는 않는다. SessionStart의 additionalContext는 첫 요청 전, 대화 맨 앞에 들어간다고 적는다.  
Anthropic, “Hooks reference”, Claude Code 문서. 2026-12-14 열어 확인. [code.claude.com/docs/en/hooks](https://code.claude.com/docs/en/hooks)

### 참고문헌 22

**스킬 문구는 시험으로 바꾼다** · “Skills are not prose — they are code that shapes agent behavior.” · 스킬은 산문이 아니다. 에이전트의 행동을 만드는 코드다. (101번째 줄)  
102번째 줄부터 106번째 줄까지는 스킬을 고치려면 writing-skills로 개발·시험하고, 여러 세션에 걸친 압박 시험과 전후 평가 결과를 보이며, 위험 신호 표와 자기 합리화 목록과 “human partner”라는 말을 근거 없이 바꾸지 말라고 한다. 릴리스 노트 7.1.0의 9번째 줄은 brainstorming이 첫 답에서 이유를 묻는 비율이 Sonnet 5.5 시험에서 35번 중 15번에서 6번으로 줄었다고 적는다.  
[AGENTS.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/AGENTS.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/AGENTS.md#L99-L106)
