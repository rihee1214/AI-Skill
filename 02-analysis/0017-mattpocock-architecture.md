# 구조 개관 · 설정 한 번, 두 종류의 스킬, 사람이 잇는 흐름

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

저장소마다 setup을 한 번 실행하면 이슈 트래커, triage 라벨, 도메인 문서 위치가 `docs/agents/` 파일과 CLAUDE.md(또는 AGENTS.md)의 안내 블록으로 남습니다. 스킬 파일은 어디서나 같습니다. 플러그인의 27개 스킬은 사람이 입력해야 실행되는 사용자 호출 스킬 16개와 모델도 부를 수 있는 모델 호출 스킬 11개로 나뉩니다. 사용자 호출 스킬은 Skill 도구로 모델 호출 스킬만 부릅니다. 이 과정에서 살펴보는 대표 흐름(질문 → 명세·티켓 → 구현 → 리뷰·PR → 돌아보기)은 사람이 단계마다 다음 스킬을 입력해야 이어집니다. 모든 일이 이 흐름을 다 거치지도 않습니다. to-spec은 다시 묻지 않고 지금까지 합의한 내용과 코드를 바탕으로 명세를 작성하므로 질문부터 티켓까지는 한 컨텍스트 창에서 이어 갑니다.

## 이 장에서 기억할 판단

1. 이슈 트래커·라벨·문서 위치가 저장소마다 달라 Pocock은 setup을 한 번씩 실행해 각 저장소의 설정을 docs/agents/ 파일에 모으도록 했으며 스킬은 어느 저장소에서나 같은 방식으로 파일을 읽되 설정이 없으면 사용자에게 setup 실행을 요청합니다.
2. Pocock은 과정을 통째로 맡는 도구가 사용자의 통제권을 빼앗는다고 보고 사용자 호출 스킬끼리는 서로 부르지 못하게 해 사람이 다음 스킬을 입력해야만 에이전트가 다음 단계로 넘어가게 했습니다. (두 판단을 잇는 것은 우리의 해석입니다.)
3. 질문을 주고받으며 합의한 내용이 명세와 티켓에 그대로 반영돼야 해서 ask-matt는 질문부터 티켓 작성까지 한 컨텍스트 창에서 이어 가도록 했고 이에 따라 to-spec은 다시 묻지 않고 대화로 명세를 쓰며 구현은 티켓마다 새로 시작합니다.

## 기억할 원문

**저장소마다 달라지는 것은 이 파일들뿐이다. 스킬 자체는 어디서나 똑같다.** [[#참고문헌 1|1)]]

저장소마다 다른 사실(이슈 위치, 라벨 이름, 문서 위치)은 `docs/agents/` 파일에만 두고 스킬은 고치지 않습니다.

**사용자 호출 스킬은 모델 호출 스킬을 부를 수 있지만 다른 사용자 호출 스킬은 절대 부르지 않는다.** [[#참고문헌 2|2)]]

주 흐름의 단계들은 모두 사용자 호출 스킬이라 서로 부르지 못합니다. 다음 단계는 사람이 입력합니다.

**사용자를 인터뷰하지 마라. 이미 아는 것을 모아 정리하기만 하라.** [[#참고문헌 3|3)]]

to-spec은 다시 묻지 않고 같은 창의 대화와 코드를 바탕으로 명세를 작성합니다. 그래서 to-tickets가 끝날 때까지 창을 비우지 않습니다. [[#참고문헌 4|4)]]

**설정은 이미 주어졌어야 한다. 아니라면 사용자에게 setup을 실행하라고 말하라.** [[#참고문헌 5|5)]]

setup도 사용자 호출 스킬이라 다른 스킬이 대신 부르지 못하고 사람에게 실행하라고 말합니다.

## 구조 한눈에

- 설정 층: setup-matt-pocock-skills → `## Agent skills` 블록(CLAUDE.md 우선, 없으면 AGENTS.md) + `docs/agents/issue-tracker.md`, `domain.md`, `triage-labels.md`(triage 설치 시만). [[#참고문헌 6|6)]]
- 사용자 호출 16개: ask-matt, grill-me, grill-with-docs, to-spec, to-tickets, implement, implement-spec, triage, wayfinder, improve-codebase-architecture, retro, handoff, teach, to-questionnaire, wait-what, setup-matt-pocock-skills.
- 모델 호출 11개: grilling, domain-modeling, codebase-design, tdd, code-review, research, prototype, diagnosing-bugs, pr, wizard, writing-for-agents. [[#참고문헌 7|7)]]
- 공유 기록: 이슈 트래커, GLOSSARY.md와 `docs/adr/`(domain-modeling이 필요할 때 만들고 여러 스킬이 읽음), 브랜치와 커밋. [[#참고문헌 8|8)]]
- 대표 흐름: 이 과정은 ask-matt의 주 흐름에 맞춰 장을 배치했습니다. grilling → domain-modeling(1·2장) → prototype·research(3장) → to-spec·to-tickets(4장) → implement·tdd(6장) → code-review·pr(8장) → retro·handoff(10장). 모든 일이 이 순서를 다 거치지는 않습니다. 한 세션 일이면 질문 뒤 바로 /implement로 가고, 들어온 버그 보고는 triage에서, 너무 큰 일은 wayfinder에서 시작해 중간에 합류합니다. 단계는 저절로 이어지지 않고 다음 스킬은 사람이 입력합니다. 사람이 정하는 것: 질문이 끝났는지 확인, 테스트 경계 확인, 티켓 승인, implement와 implement-spec 중 선택, PR 여부, 단계 경계에서 계속·창 비우기·넘기기. 단계별 근거는 [수업의 대표 흐름 표](../lessons/0017-mattpocock-architecture.html#flow)에 있습니다. [[#참고문헌 9|9)]] [[#참고문헌 14|14)]] [[#참고문헌 15|15)]]

## 호출 관계 전수 조사 요약

Skill 도구 호출 18건: grill-me→grilling, grill-with-docs→grilling·domain-modeling, triage→grilling·domain-modeling, improve-codebase-architecture→codebase-design·grilling·domain-modeling, wayfinder→grilling·domain-modeling·research·prototype, implement→tdd·code-review, implement-spec→tdd·code-review, retro→writing-for-agents, tdd→codebase-design. 사용자 호출 스킬끼리의 호출은 없습니다. diagnosing-bugs, pr, wizard는 어느 스킬도 부르지 않습니다. setup 안내는 원문 여섯 스킬(to-spec, to-tickets, triage, wayfinder, implement-spec, code-review)에 있지만 ADR 0001은 앞의 셋만 꼽습니다. [[#참고문헌 10|10)]]

## 배경지식

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. 원문은 Nygard를 인용하지 않습니다.

- Nygard의 ADR: 결정의 동기를 번호 붙인 짧은 문서로 남기고 뒤집힌 결정도 “대체됨”으로 남긴다. [[#참고문헌 11|11)]] Pocock의 형식은 한 문단이면 되고 옛 ADR은 지운다(Git이 보관). [[#참고문헌 12|12)]]

## 비용과 한계

- **원문** 단계 사이의 판단을 “가장 흐릿한 결정”이라 부르고 객관적이지 않다고 인정합니다. [[#참고문헌 13|13)]]
- **해석** 사람이 다음 스킬과 창을 비울 시점을 기억해야 합니다. 질문 뒤 창을 비우면 to-spec이 명세를 쓸 재료를 잃습니다. ADR 0001과 실제 원문의 setup 의존 목록이 어긋난 것은 손으로 관리하는 연결이 문서와 어긋나기 쉽다는 신호입니다.
- 판단 단계에서 다룰 질문: 다음 스킬을 사람이 입력하게 한 설계는 어떤 일에서 통제력이 되고 어떤 일에서 단계를 빠뜨리는 원인이 되나? 대화가 길어져 to-tickets 전에 압축해야 할 때도 “to-spec은 다시 묻지 않고 지금까지의 대화로 명세를 쓴다”는 전제가 성립하나?

## 복습 질문

동료가 /to-tickets로 티켓 다섯 개를 이슈 트래커에 올린 뒤 이렇게 말합니다. “이제 에이전트가 알아서 /implement를 이어 부르겠지. 기다리면 되겠다.” (가) 이 기대가 왜 맞지 않는지 원문의 어느 구절을 근거로 설명하세요. (나) 그렇다면 동료가 다음에 직접 정해야 할 것은 무엇인가요?

- **원문이 정한 것.** to-tickets와 implement는 둘 다 사용자 호출 스킬이고, 사용자 호출 스킬은 모델 호출 스킬은 불러도 다른 사용자 호출 스킬은 절대 부르지 않습니다. 기다려도 implement는 시작되지 않습니다.
- **원문이 사람에게 맡긴 선택.** 티켓마다 /implement를 부르며 그 사이 /clear로 창을 비우거나, /implement-spec으로 명세 전체를 한 번에 처리합니다. 그 안의 tdd와 code-review는 구현 스킬이 불러 줍니다.
- **답하는 사람이 덧붙이는 확인.** 티켓에 적힌 막는 관계를 보고 어느 티켓부터 시작할 수 있는지 살펴봅니다. 구현 스킬이 이 순서를 어떻게 다루는지는 6장에서 확인합니다.

선택 복습: /grill-with-docs 뒤 /clear하고 /to-spec을 부르면 왜 문제인지 to-spec이 무엇을 바탕으로 명세를 쓰는지로 설명하기, setup을 실행하지 않은 저장소에서 to-spec이 하는 일 설명하기.

[수업에서 답 써 보기](../lessons/0017-mattpocock-architecture.html#recall) · [수업](../lessons/0017-mattpocock-architecture.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0017-mattpocock-architecture.html)


## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**저장소마다 다른 것은 이 파일들뿐** · “Those files are the only thing that varies between repos. The skills themselves are identical everywhere. They read `docs/agents/issue-tracker.md` at run time and do what it says.” · 저장소마다 달라지는 것은 이 파일들뿐이다. 스킬 자체는 어디서나 똑같다. 스킬은 실행할 때 docs/agents/issue-tracker.md를 읽고 거기 적힌 대로 한다.  
5번째 줄의 첫째·둘째·셋째 문장. 사람이 읽도록 쓴 문서 페이지다. [docs/engineering/setup-matt-pocock-skills.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/setup-matt-pocock-skills.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/setup-matt-pocock-skills.md#L5)

### 참고문헌 2

**사용자 호출 스킬과 모델 호출 스킬** · “**User-invoked** skills are reachable only when you type them (e.g. `/grill-me`); their job is to orchestrate. **Model-invoked** skills can be invoked by you _or_ reached for automatically by the agent when the task fits; they hold the reusable discipline. A user-invoked skill may invoke model-invoked skills, but never another user-invoked one.” · 사용자 호출 스킬은 사람이 이름을 입력할 때만 불리고 일의 순서를 지휘한다. 모델 호출 스킬은 사람이 부를 수도 있고 일이 맞으면 에이전트가 스스로 꺼내 쓸 수도 있으며, 되풀이해 쓰는 규율을 담는다. 사용자 호출 스킬은 모델 호출 스킬을 부를 수 있지만 다른 사용자 호출 스킬은 절대 부르지 않는다.  
211번째 줄의 둘째·셋째·넷째 문장. [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L211)

### 참고문헌 3

**to-spec은 다시 묻지 않고 명세를 작성한다** · “This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.” · 이 스킬은 지금 대화의 맥락과 코드 이해를 받아 명세를 만든다. 사용자를 인터뷰하지 마라. 이미 아는 것을 모아 정리하기만 하라. (7번째 줄)  
15번째 줄부터 17번째 줄까지는 테스트할 경계(seam)를 그려 사용자와 맞는지 확인하라고 하고, 19번째 줄은 명세를 이슈 트래커에 게시하고 ready-for-agent 라벨을 붙이라고 한다. [skills/engineering/to-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec/SKILL.md#L7-L19)

### 참고문헌 4

**한 컨텍스트 창에서 이어 가기** · “Keep steps 1–3 in **one unbroken context window** (don't compact or clear until after `/to-tickets`) so the grilling, spec, and tickets all build on the same thinking. Each `/implement` then starts fresh, working from the ticket.” · 1~3단계는 끊기지 않은 컨텍스트 창 하나에서 진행하라(/to-tickets가 끝날 때까지 compact나 clear를 하지 마라). 그래야 질문, 명세, 티켓이 모두 같은 생각 위에 쌓인다. 그 뒤 /implement는 각자 티켓을 보고 새로 시작한다.  
38번째 줄의 첫째·둘째 문장. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L38)

### 참고문헌 5

**설정은 이미 받았어야 한다** · “The issue tracker and triage label vocabulary should have been provided to you. If not, tell the user to run `/setup-matt-pocock-skills`.” · 이슈 트래커와 triage 라벨 어휘는 이미 너에게 주어졌어야 한다. 아니라면 사용자에게 /setup-matt-pocock-skills를 실행하라고 말하라.  
9번째 줄 전체. to-tickets 11번째 줄에도 같은 문장이 있다. [skills/engineering/to-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec/SKILL.md#L9)

### 참고문헌 6

**어느 파일에 블록을 쓰나** · “If `CLAUDE.md` exists, edit it.” · “Else if `AGENTS.md` exists, edit it.” · “If neither exists, ask the user which one to create; don't pick for them.” · CLAUDE.md가 있으면 그것을 고쳐라. 없고 AGENTS.md가 있으면 그것을 고쳐라. 둘 다 없으면 무엇을 만들지 사용자에게 묻고 대신 고르지 마라.  
78번째 줄부터 80번째 줄까지 세 줄. 89번째 줄부터 101번째 줄까지의 블록은 소제목마다 한 줄 요약과 `See `docs/agents/…``만 담는다. 104번째 줄은 triage가 설치되지 않았으면 Triage labels 소제목과 triage-labels.md를 둘 다 빼라고 한다. [skills/engineering/setup-matt-pocock-skills/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/setup-matt-pocock-skills/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/setup-matt-pocock-skills/SKILL.md#L76-L104)

### 참고문헌 7

**플러그인에 등록된 27개** · plugin.json의 `skills` 배열은 22번째 줄부터 48번째 줄까지 27개 경로를 적는다. engineering 20개, productivity 7개다. 이 가운데 머리말에 `disable-model-invocation: true`가 있는 사용자 호출 스킬은 16개(ask-matt, grill-with-docs, triage, improve-codebase-architecture, setup-matt-pocock-skills, to-spec, to-tickets, wayfinder, implement, implement-spec, retro, grill-me, handoff, teach, to-questionnaire, wait-what), 없는 모델 호출 스킬은 11개(diagnosing-bugs, tdd, prototype, research, domain-modeling, codebase-design, code-review, pr, wizard, grilling, writing-for-agents)다. 2026-12-13 보관본에서 grep으로 확인. [.claude-plugin/plugin.json](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.claude-plugin/plugin.json) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.claude-plugin/plugin.json#L22-L48)

### 참고문헌 8

**읽되 없으면 조용히 넘어간다** · “If any of these files don't exist, **proceed silently**. Don't flag their absence; don't suggest creating them upfront.” · 이 파일들이 없으면 조용히 진행하라. 없다고 알리지도 말고 미리 만들자고 제안하지도 마라.  
11번째 줄의 첫째·둘째 문장. 5번째 줄부터 9번째 줄까지는 탐색하기 전에 GLOSSARY.md(또는 GLOSSARY-MAP.md)와 docs/adr/를 읽으라고 한다. setup이 docs/agents/domain.md의 씨앗으로 쓰는 파일이다. [skills/engineering/setup-matt-pocock-skills/domain.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/setup-matt-pocock-skills/domain.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/setup-matt-pocock-skills/domain.md#L5-L11)

### 참고문헌 9

**주 흐름의 갈림길** · “Branch: is this a multi-session build?” · 갈림길: 여러 세션이 걸리는 일인가? (24번째 줄)  
25번째 줄은 그렇다면 /to-spec 다음 /to-tickets로, 26번째 줄은 티켓마다 /implement하고 사이사이 /clear하는 길을, 27번째 줄은 /implement-spec으로 한 번에 처리하는 길을, 28번째 줄은 아니면 같은 컨텍스트 창에서 바로 /implement하는 길을 적는다. 20번째 줄부터 23번째 줄까지는 말로 못 정하는 질문이면 /handoff, /prototype, /handoff로 돌아오는 우회로를, 34번째 줄은 /retro로 마무리하는 단계를 적는다. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L19-L34)

### 참고문헌 10

**setup 안내는 꼭 필요한 스킬에만** · “**Hard dependency** (`to-tickets`, `to-spec`, `triage`): include an explicit one-liner” · 강한 의존(to-tickets, to-spec, triage)에는 한 줄 안내를 명시한다. (7번째 줄 앞부분)  
“**Soft dependency** (`diagnose`, `tdd`, `improve-codebase-architecture`): reference "the project's domain glossary" and "ADRs in the area you're touching" in vague prose only. If the docs aren't there, the skill still works; output is just less sharp.” · 약한 의존(diagnose, tdd, improve-codebase-architecture)은 “프로젝트의 도메인 용어집”과 “건드리는 영역의 ADR”을 느슨한 문장으로만 언급한다. 문서가 없어도 스킬은 작동하고 결과가 덜 날카로울 뿐이다. (8번째 줄)  
저장소 관리용 결정 기록이다. `diagnose`는 지금의 diagnosing-bugs를 옛 이름으로 부른 것으로 보인다. [.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md#L5-L8)

### 참고문헌 11

**배경지식: ADR** · “One of the hardest things to track during the life of a project is the motivation behind certain decisions.” · 프로젝트를 진행하는 동안 가장 추적하기 어려운 것 가운데 하나는 어떤 결정의 동기다.  
“We will keep a collection of records for "architecturally significant" decisions” · 아키텍처에 중요한 결정들의 기록을 모아 둔다.  
“ADRs will be numbered sequentially and monotonically. Numbers will not be reused.” · ADR에는 차례대로 번호를 매기고 번호를 다시 쓰지 않는다. 같은 글은 뒤집힌 결정도 지우지 않고 “대체됨”으로 표시해 남긴다고 적는다.  
Michael Nygard, “Documenting Architecture Decisions”, 2011년 11월 15일. 2026-12-13 열어 확인. [Cognitect 블로그](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

### 참고문헌 12

**Pocock의 ADR 형식** · “That's it. An ADR can be a single paragraph. The value is in recording *that* a decision was made and *why*, not in filling out sections.” · 그게 전부다. ADR은 한 문단이어도 된다. 가치는 결정을 했다는 사실과 이유를 남기는 데 있지, 절을 채우는 데 있지 않다. (15번째 줄)  
“When the code moves on from an ADR, write a new ADR for the new decision, list the old approach in its Considered Options ("we did this, and dropped it, because..."), and delete the old ADR. Git keeps it.” · 코드가 ADR에서 멀어지면 새 결정으로 새 ADR을 쓰고, 옛 방식은 고려한 대안에 적은 뒤 옛 ADR은 지워라. Git이 보관한다. (26번째 줄의 셋째·넷째 문장) [skills/engineering/domain-modeling/ADR-FORMAT.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/ADR-FORMAT.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/ADR-FORMAT.md#L15-L26)

### 참고문헌 13

**단계 경계의 판단** · “picking between them is the fuzziest decision in this whole map” · 그중에서 고르는 일이 이 지도 전체에서 가장 흐릿한 결정이다. (ask-matt 71번째 줄 둘째 문장 끝부분) [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L71)  
“The questions are not objective: each has taste in it, and the same boundary can go two ways on two days.” · 이 질문들은 객관적이지 않다. 저마다 취향이 들어 있고, 같은 경계라도 날에 따라 다르게 갈 수 있다. (PHASE-BOUNDARIES 55번째 줄 첫 문장) [skills/engineering/ask-matt/PHASE-BOUNDARIES.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/PHASE-BOUNDARIES.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/PHASE-BOUNDARIES.md#L55)

### 참고문헌 14

**진입로 두 가지의 규칙** · “Tickets that `/to-tickets` produced are already agent-ready, so **don't triage them**.” · to-tickets가 만든 티켓은 이미 에이전트가 맡을 수 있는 상태이므로 triage하지 마라. (48번째 줄의 둘째 문장)  
“When the map clears, **it hands off, it doesn't build**: merge onto the main flow at **`/to-spec`**” · 지도가 걷히면 직접 만들지 않고 넘긴다. /to-spec에서 주 흐름에 합류하라. (54번째 줄 첫 문장 앞부분) [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L46-L54)

### 참고문헌 15

**주 흐름 밖에서 합류하는 research, 단계 경계의 handoff** · “The file it produces is something to take *into* the main flow at `/grill-with-docs`, since research feeds the thinking rather than replacing it.” · 이 스킬이 만든 파일은 /grill-with-docs에서 주 흐름으로 가져갈 재료다. research는 생각을 대신하지 않고 생각에 재료를 대기 때문이다. (88번째 줄의 마지막 문장)  
“**`/handoff`** writes a portable markdown file. Narrow: only for a **new harness**, a **new directory**, a **colleague**, or forking a side task **mid-phase**. What it buys is portability.” · /handoff는 어디로든 가져갈 수 있는 마크다운 파일을 쓴다. 쓰임은 좁다. 새 하네스, 새 디렉터리, 동료에게 넘길 때, 또는 단계 중간에 곁가지 일을 떼어 낼 때만 쓴다. 얻는 것은 들고 다닐 수 있다는 점이다. (75번째 줄 전체)  
[skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L75-L88)
