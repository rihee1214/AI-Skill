# 1장 · 스킬부터 확인하기: 1% 규칙, 맞지 않으면 버리기, 위험 신호

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 사용자가 스킬 이름을 대도 에이전트가 “무슨 뜻인지 안다”며 스킬 없이 일을 시작하거나 대답 없이 먼저 움직이는 일이 있어서, 작성자는 적용될 가능성이 1%라도 있으면 확인 질문·코드 탐색·파일 확인을 포함한 어떤 응답이나 행동보다 먼저 스킬을 불러오라고 썼고, 에이전트는 파일을 열기 전에 스킬부터 불러옵니다. [[#참고문헌 4|4)]] [[#참고문헌 5|5)]] [[#참고문헌 6|6)]]
2. 기준을 이만큼 낮추면 맞지 않는 스킬까지 불러오게 되므로 작성자는 상황에 맞지 않는 것으로 드러나면 쓰지 않아도 된다는 단서를 같은 문단에 붙였고, 에이전트는 먼저 확인하되 맞지 않는 스킬은 내려놓고 일을 계속합니다. [[#참고문헌 5|5)]]
3. 지시가 분명해도 에이전트가 핑계를 만들어 스킬을 피해 가는 것을 보고 작성자는 그런 생각 열두 가지와 반박을 위험 신호 표로 미리 적어 두었고, 에이전트는 “간단하다”, “파일만 빨리 보자” 같은 생각이 들면 그것을 스킬을 확인하라는 신호로 읽습니다. [[#참고문헌 10|10)]] [[#참고문헌 11|11)]]

using-superpowers는 세션 시작 훅이 대화 맨 앞에 넣는 65줄, 492단어의 스킬로, 다른 스킬을 언제 불러올지 정합니다. [[#참고문헌 1|1)]] 사용자가 분명히 지시하거나 작업을 맡은 보조 에이전트일 때는 이 규칙이 물러섭니다.

## 기억할 원문

**지금 하는 일에 스킬이 적용될 가능성이 1%라도 있다고 생각되면 반드시 그 스킬을 불러와야 한다.** [[#참고문헌 4|4)]]

“이 스킬이 맞을지 모르겠다”는 망설임이 들면 오히려 그 스킬을 불러오게 합니다.

**관련 있거나 요청받은 스킬은 어떤 응답이나 행동보다 먼저 불러오라.** [[#참고문헌 5|5)]]

확인 질문, 코드베이스 탐색, 파일 확인도 여기에 듭니다. 4.0.3에서 이름을 대도 “안다”며 스킬 없이 일하던 실패를 보고 “확인”을 “불러오기”로, “응답”을 “응답이나 행동”으로 고쳤습니다. [[#참고문헌 6|6)]]

**상황에 맞지 않는 것으로 드러나면 쓰지 않아도 된다.** [[#참고문헌 5|5)]]

잘못 불러와도 괜찮다는 안심 문구로 4.0.3에 넣었습니다. 확인은 언제나 먼저 하고 맞지 않으면 내려놓게 합니다.

**파일에는 대화의 맥락이 없다. 스킬을 확인하라.** [[#참고문헌 10|10)]]

“I can check git/files quickly”(파일만 빨리 보자)라는 생각에 미리 답해 둔 위험 신호입니다.

## 배운 개념

- **위험 신호 열두 행**: 일을 낮춰 보는 생각(“This is just a simple question”, “This doesn't need a formal skill”, “This doesn't count as a task”, “The skill is overkill”), 먼저 움직이려는 생각(“I need more context first”, “Let me explore the codebase first”, “I can check git/files quickly”, “Let me gather information first”, “I'll just do this one thing first”, “This feels productive”), 이미 안다는 생각(“I remember this skill”, “I know what that means”). 3.2.2, 4.0.0, 4.0.3에 걸쳐 관찰한 실패에서 모았습니다. [[#참고문헌 10|10)]] [[#참고문헌 11|11)]] [[#참고문헌 18|18)]]
- **The Rule의 나머지**: 계획 모드에 들어가기 전에 brainstorming을 먼저 부릅니다. “Using [스킬] to [목적]”이라고 알린 뒤 그대로 따르고 점검 목록은 항목마다 할 일로 만듭니다. [[#참고문헌 5|5)]] [[#참고문헌 17|17)]]
- **규칙이 물러서는 때(선택 복습)**: 사용자 지시(CLAUDE.md, AGENTS.md, GEMINI.md, 직접 요청) > 스킬 > 기본 동작. 다만 스킬 절차는 사용자가 분명히 말했을 때만 건너뜁니다. [[#참고문헌 8|8)]] [[#참고문헌 9|9)]] 특정 작업을 맡은 보조 에이전트는 SUBAGENT-STOP에 따라 이 스킬을 무시합니다. 이 한 줄은 모델이 따라 주기에 달려 있어서 OpenCode와 Hermes는 코드로 보조 에이전트 세션에 안내를 넣지 않습니다. [[#참고문헌 2|2)]] [[#참고문헌 3|3)]]
- **스킬끼리의 순서(심화)**: 과정 스킬이 먼저이고 구현 스킬(예: frontend-design)은 그다음입니다. 만들기는 brainstorming, 버그는 systematic-debugging부터입니다. [[#참고문헌 7|7)]]
- **도구 대응표 일곱 개(심화)**: claude-code(기준 하네스, 지휘 세션을 한 층 내리기), codex(보조 에이전트 띄우기와 기다리기, 모델 지정, 워크트리 감지), gemini(행동별 도구 이름, GEMINI.md가 직접 끌어옴), antigravity(할 일을 작업 문서로), hermes, muse, pi. 스킬은 행동으로 쓰고 도구 이름은 이 표가 옮깁니다. [[#참고문헌 12|12)]]

## 판단의 근거와 비용

- **원문** 문장마다 실패를 보고 넣은 이력이 릴리스 노트에 있습니다. 3.2.2의 핑계 여덟 개, 4.0.0의 과정 스킬 순서, 4.0.3의 “응답이나 행동”, 4.3.0의 계획 모드, 5.0.0의 우선순위와 SUBAGENT-STOP입니다. [[#참고문헌 6|6)]] [[#참고문헌 9|9)]] [[#참고문헌 11|11)]] [[#참고문헌 17|17)]] [[#참고문헌 18|18)]]
- **원문** 6.1.0은 모든 세션에 들어가는 크기를 줄이면서도 위험 신호 표 전체와 사용자 지시 우선 규칙은 남겼습니다. 매 세션 스킬은 500단어 아래가 목표입니다. [[#참고문헌 13|13)]] [[#참고문헌 14|14)]]
- **해석** 세션마다 시작 안내가 입력 분량과 비용을 차지하고, 짧은 사실 확인에도 스킬을 불러오는 단계가 낍니다. 맞지 않으면 버려도 되지만 맞는지 판단하는 일은 다시 에이전트가 합니다.
- **배경지식**: Anthropic의 Agent Skills 문서에 따르면 시작할 때는 이름과 description만 컨텍스트에 있고 본문은 적용될 때 들어옵니다. Vincent가 참고했다는 뜻은 아닙니다. [[#참고문헌 15|15)]]
- **다른 과정과**: Matt의 ask-matt도 스킬을 말하기 전에 SKILL.md를 읽으라 하지만 사람이 부르는 스킬입니다. [[#참고문헌 16|16)]]
- **원문끼리 어긋나는 곳**: 이식 안내서는 SKILL.md가 스킬 파일을 직접 읽지 말라고 한다고 적지만 7.1.0 본문에는 그 문장이 없습니다. 이식 안내서는 스킬이 도구 이름을 쓰지 않는다고 하지만 claude-code-tools.md는 스킬이 Claude Code의 말로 쓰였다고 합니다. [[#참고문헌 12|12)]]

[수업 질문](../lessons/0031-superpowers-using-superpowers.html#recall) · [수업](../lessons/0031-superpowers-using-superpowers.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0031-superpowers-using-superpowers.html)

## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 `7.1.0` · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md). 원본 링크는 보관본과 고정 커밋 522986dabe61efd8bee711a6ffe30df679cf6195를 가리킵니다.

### 참고문헌 1

**using-superpowers의 적용 조건과 분량** · “Use when starting any conversation - establishes how to find and use skills, requiring skill invocation before ANY response including clarifying questions” · 모든 대화를 시작할 때 쓴다. 스킬을 찾고 쓰는 법을 정하며, 확인 질문을 포함한 어떤 응답보다 먼저 스킬을 불러오게 한다.  
3번째 줄의 description. 머리말은 1번째 줄부터 4번째 줄까지. 파일은 65줄이고 `wc -w`로 492단어입니다. 덩어리별 줄 범위는 본문 표와 같습니다. [skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L1-L4)

### 참고문헌 2

**SUBAGENT-STOP** · “If you were dispatched as a subagent to execute a specific task, ignore this skill.” · 특정 작업을 실행하라고 보내진 보조 에이전트라면 이 스킬을 무시하라.  
7번째 줄. 6번째 줄과 8번째 줄은 여닫는 태그. [skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L6-L8)

### 참고문헌 3

**SUBAGENT-STOP은 믿을 수 없다: 코드로 보조 에이전트를 가린다** · “Injecting it into task subagent sessions makes workers restart design/approval cycles for work the parent already authorised; the <SUBAGENT-STOP> note inside the bootstrap relies on model compliance, which is not reliable. Detect child sessions structurally instead” · 작업용 보조 에이전트 세션에 시작 안내를 넣으면 부모가 이미 승인한 일에 대해 작업자가 설계·승인 과정을 다시 시작한다. 시작 안내 안의 SUBAGENT-STOP 메모는 모델이 따라 주기에 달려 있고 그것은 믿을 만하지 않다. 대신 자식 세션을 구조로 알아내라. (OpenCode 플러그인 151번째 줄부터 155번째 줄까지, 이슈 #2160. 155번째 줄부터 158번째 줄까지는 세션에 parentID가 있으면 안내를 넣지 않는다고 적는다. [.opencode/plugins/superpowers.js](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/.opencode/plugins/superpowers.js) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/.opencode/plugins/superpowers.js#L148-L158))  
“`delegate_task` subagents no longer get the controller's bootstrap.” · delegate_task로 띄운 보조 에이전트는 이제 지휘 세션의 시작 안내를 받지 않는다. (RELEASE-NOTES.md 164번째 줄 첫 문장, v7.0.2 Hermes Agent 절. 같은 줄은 일부 자식이 작업 대신 using-superpowers부터 불러왔다고 적는다. OpenCode 쪽 조치는 331번째 줄, v6.4.1. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L164))

### 참고문헌 4

**1% 규칙** · “If you think there is even a 1% chance a skill might apply to what you are doing, you ABSOLUTELY MUST invoke the skill.” · 지금 하는 일에 스킬이 적용될 가능성이 1%라도 있다고 생각되면 반드시 그 스킬을 불러와야 한다. (11번째 줄)  
“IF A SKILL APPLIES TO YOUR TASK, YOU DO NOT HAVE A CHOICE. YOU MUST USE IT.” · 스킬이 작업에 적용되면 선택의 여지가 없다. 반드시 써야 한다. (13번째 줄)  
“This is not negotiable. You cannot rationalize your way out of this.” · 이것은 협상할 수 없다. 핑계를 대서 빠져나갈 수 없다. (15번째 줄)  
10번째 줄부터 16번째 줄까지의 EXTREMELY-IMPORTANT 블록. [skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L10-L16)

### 참고문헌 5

**The Rule** · “**Invoke relevant or requested skills BEFORE any response or action** — including clarifying questions, exploring the codebase, or checking files. If it turns out wrong for the situation, you don't have to use it.” · 관련 있거나 요청받은 스킬은 어떤 응답이나 행동보다 먼저 불러오라. 확인 질문, 코드베이스 탐색, 파일 확인도 포함한다. 상황에 맞지 않는 것으로 드러나면 쓰지 않아도 된다. (20번째 줄 전체)  
“**Before entering plan mode:** if you haven't already brainstormed, invoke the brainstorming skill first.” · 계획 모드에 들어가기 전에: 아직 brainstorming을 하지 않았으면 그 스킬부터 불러오라. (22번째 줄)  
“Then announce "Using [skill] to [purpose]" and follow the skill exactly. If it has a checklist, create a todo per item.” · 그다음 “Using [스킬] to [목적]”이라고 알리고 스킬을 그대로 따르라. 점검 목록이 있으면 항목마다 할 일을 하나씩 만들라. (24번째 줄)  
[skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L18-L24)

### 참고문헌 6

**4.0.3: 이름을 불러도 스킬을 건너뛰던 실패** · “Addressed a failure mode where Claude would skip invoking a skill even when the user explicitly requested it by name (e.g., "subagent-driven-development, please"). Claude would think "I know what that means" and start working directly instead of loading the skill.” · 사용자가 이름으로 분명히 요청해도 Claude가 스킬을 불러오지 않는 실패를 다뤘다. Claude는 “그게 뭔지 안다”고 생각하고 스킬을 불러오는 대신 바로 일을 시작했다. (1115번째 줄)  
“Added "BEFORE any response or action" - the original wording only mentioned "response" but Claude would sometimes take action without responding first” · “어떤 응답이나 행동보다 먼저”를 넣었다. 원래 문구는 “응답”만 말했는데 Claude가 때로 먼저 응답하지 않고 행동했다. (1119번째 줄)  
“Check for skills”를 “Invoke relevant or requested skills”로 바꾼 일 1118번째 줄, 잘못 불러와도 괜찮다는 안심 문구 1120번째 줄, 위험 신호 “I know what that means” 추가 1121번째 줄, `tests/explicit-skill-requests/` 추가 1125번째 줄. v4.0.3(2025-12-26)의 1113번째 줄부터 1125번째 줄까지. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L1113-L1125)

### 참고문헌 7

**Skill Priority** · “When multiple skills apply, process skills come first — they set the approach, then implementation skills (frontend-design, etc.) carry it out. Brainstorming and systematic-debugging are Superpowers' most common process skills, but the rule holds for any of them.” · 여러 스킬이 맞으면 과정 스킬이 먼저다. 과정 스킬이 접근 방식을 정하고 구현 스킬(frontend-design 등)이 그것을 실행한다. brainstorming과 systematic-debugging이 Superpowers의 가장 흔한 과정 스킬이지만 규칙은 어느 과정 스킬에나 통한다. (28번째 줄 전체)  
“"Let's build X" → superpowers:brainstorming first, then implementation skills.” · “X를 만들자” → brainstorming 먼저, 그다음 구현 스킬. (30번째 줄)  
“"Fix this bug" → superpowers:systematic-debugging first, then domain skills.” · “이 버그 고쳐” → systematic-debugging 먼저, 그다음 해당 분야 스킬. (31번째 줄)  
[skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L26-L31)

### 참고문헌 8

**User Instructions** · “User instructions (CLAUDE.md, AGENTS.md, GEMINI.md, etc, direct requests) take precedence over skills, which in turn override default behavior. Only skip skill workflows or instructions when your human partner has explicitly told you to.” · 사용자 지시(CLAUDE.md, AGENTS.md, GEMINI.md 등과 직접 요청)는 스킬보다 앞서고 스킬은 기본 동작보다 앞선다. 사용자가 분명히 말했을 때만 스킬의 절차나 지시를 건너뛴다. (65번째 줄 전체)  
[skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L63-L65)

### 참고문헌 9

**5.0.0: 지시 우선순위와 SUBAGENT-STOP** · “If CLAUDE.md or AGENTS.md says "don't use TDD" and a skill says "always use TDD," the user's instructions win.” · CLAUDE.md나 AGENTS.md가 “TDD를 쓰지 마라”라고 하고 스킬이 “언제나 TDD를 써라”라고 하면 사용자 지시가 이긴다. (925번째 줄)  
“Subagents dispatched for specific tasks now skip the skill instead of activating the 1% rule and invoking full skill workflows.” · 특정 작업을 맡아 보내진 보조 에이전트는 이제 1% 규칙을 적용해 스킬 절차 전체를 부르는 대신 이 스킬을 건너뛴다. (929번째 줄의 둘째 문장)  
v5.0.0(2026-03-09) Improvements 절의 917번째 줄부터 929번째 줄까지. 919번째 줄부터 923번째 줄까지는 사용자 지시, 스킬, 기본 시스템 프롬프트의 세 단계 순서입니다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L917-L929)

### 참고문헌 10

**Red Flags** · “These thoughts mean STOP—you're rationalizing:” · 이런 생각이 들면 멈춰라. 너는 자기 합리화를 하고 있다. (35번째 줄)  
표 머리 37번째 줄부터 38번째 줄까지, 열두 행 39번째 줄부터 50번째 줄까지. 예: “| "I remember this skill" | Skills evolve. Read current version. |” · “이 스킬은 기억한다” → 스킬은 바뀐다. 지금 설치된 버전을 읽어라. (45번째 줄) “| "I can check git/files quickly" | Files lack conversation context. Check for skills. |” · “git이나 파일은 빨리 확인할 수 있다” → 파일에는 대화의 맥락이 없다. 스킬을 확인하라. (42번째 줄) 열두 행 전체는 본문 표에 원문 순서대로 옮겼습니다. [skills/using-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-superpowers/SKILL.md#L33-L50)

### 참고문헌 11

**3.2.2: 관찰한 핑계 여덟 개** · “These changes address observed agent behavior where they rationalize around skill usage despite clear instructions. The forceful language and pre-emptive counter-arguments aim to make non-compliance harder.” · 이 변경은 분명한 지시에도 에이전트가 스킬 사용을 핑계로 피해 가는, 관찰된 행동을 다룬다. 강한 말투와 미리 준비한 반박은 지시를 따르지 않기 어렵게 만들려는 것이다. (1379번째 줄)  
EXTREMELY-IMPORTANT 블록 추가 1367번째 줄부터 1369번째 줄까지, 당시의 MANDATORY FIRST RESPONSE PROTOCOL 1370번째 줄부터 1372번째 줄까지, 흔한 핑계 여덟 개 1373번째 줄부터 1377번째 줄까지. v3.2.2(2025-10-21). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L1366-L1382)

### 참고문헌 12

**이식 안내서: 행동으로 쓴 스킬, 하네스별 대응표** · “Skills are written to describe *actions* — "invoke a skill", "read a file", "dispatch a subagent", "create a todo" — and never name a specific tool.” · 스킬은 행동(스킬 불러오기, 파일 읽기, 보조 에이전트 띄우기, 할 일 만들기)을 적도록 쓰였고 특정 도구 이름은 결코 쓰지 않는다. (Part 1, 37번째 줄부터 39번째 줄까지. 대응표 설명 42번째 줄부터 46번째 줄까지)  
“(The list is a convenience pointer, not an exhaustive registry — not every harness is listed.)” · (그 목록은 편의용 안내일 뿐 빠짐없는 등록부가 아니다. 모든 하네스가 들어 있지는 않다.) (505번째 줄부터 506번째 줄까지)  
“`using-superpowers/SKILL.md` tells the model to *never read skill files manually with file tools — always use your platform's skill-loading mechanism.*” · using-superpowers SKILL.md는 모델에게 스킬 파일을 파일 도구로 직접 읽지 말고 언제나 플랫폼의 스킬 불러오기 방식을 쓰라고 한다. (Step 5, 510번째 줄부터 511번째 줄까지. 850번째 줄부터 853번째 줄까지도 같은 문장을 다룬다. 7.1.0 SKILL.md에는 이 문장이 없다)  
[docs/porting-to-a-new-harness.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/porting-to-a-new-harness.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/porting-to-a-new-harness.md#L30-L55)  
SKILL.md 52번째 줄부터 61번째 줄까지의 Platform Adaptation은 Claude Code, Codex, Pi, Antigravity, Hermes Agent, Muse의 대응표를 가리킵니다. 대응표 일곱 개는 [skills/using-superpowers/references/](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-superpowers/references/)에 있습니다.

### 참고문헌 13

**6.1.0: 세션마다 치르는 크기를 줄였다** · “The `using-superpowers` bootstrap is injected into every session, so its size is paid for constantly.” · using-superpowers 시작 안내는 모든 세션에 들어가므로 그 크기를 계속 치른다. (434번째 줄 첫 문장)  
“The full Red Flags rationalization table and the user-instruction precedence rules are unchanged.” · 위험 신호 자기 합리화 표 전체와 사용자 지시 우선 규칙은 바꾸지 않았다. (436번째 줄 마지막 문장. 같은 줄은 그래프를 산문으로 바꾸고, 하네스별 “How to Access Skills” 설명을 빼고, Platform Adaptation을 참고 파일이 남은 하네스로 줄였다고 적는다)  
“The verbose action-to-tool tables restated guidance modern agents already follow.” · 장황한 행동·도구 대응표는 요즘 에이전트가 이미 따르는 지침을 되풀이했다. (437번째 줄 둘째 문장. claude-code-tools.md와 copilot-tools.md를 지웠다는 내용도 같은 줄)  
v6.1.0(2026-06-30). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L432-L437)

### 참고문헌 14

**매 세션 스킬은 500단어 아래로** · “**Every-session / bootstrap skills:** Aim for `<500 words` (`wc -w path/to/skill/SKILL.md`) — they load into every conversation, so every line pays rent on every session.” · 매 세션 들어가는 시작 안내 스킬은 500단어 아래를 목표로 하라. 모든 대화에 들어가므로 모든 줄이 세션마다 입력 분량과 비용을 차지한다. (130번째 줄)  
[skills/writing-skills/references/discovery.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/discovery.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/discovery.md#L130)

### 참고문헌 15

**[배경지식] Anthropic, “Agent Skills” 개요 문서** · “This lightweight approach means you can install many Skills without context penalty: until a Skill is triggered, only its name and description occupy context.” · 이 가벼운 방식 덕에 스킬을 많이 설치해도 컨텍스트 부담이 없다. 스킬이 적용되기 전까지는 이름과 description만 컨텍스트를 차지한다. (Level 1: Metadata 절)  
“When you request something that matches a Skill’s description, Claude reads `SKILL.md` from the filesystem using bash. Only then does this content enter the context window.” · 스킬의 description과 맞는 요청을 하면 Claude는 bash로 SKILL.md를 읽는다. 그때에야 이 내용이 컨텍스트 창에 들어간다. (Level 2: Instructions 절)  
같은 문서의 표: 1층 메타데이터는 시작할 때 항상, 스킬마다 약 100토큰. 2층 지시는 적용될 때, 5천 토큰 아래. 3층 자원은 필요할 때, 읽기 전까지 0토큰. description은 Claude가 요청과 견주어 스킬을 적용할지 정하는 기준이라고 적습니다. 2026-12-14 열어 확인. [platform.claude.com/docs/en/agents-and-tools/agent-skills/overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)

### 참고문헌 16

**Matt Pocock Skills의 ask-matt** · “You don't remember every skill, so ask.” · 너는 모든 스킬을 기억하지 못한다. 그러니 물어라. (8번째 줄)  
“Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.” · 스킬이 무엇을 하는지 말하거나 단계를 건너뛰라고 권하기 전에 그 스킬의 SKILL.md를 읽어라. 여기의 요약은 방향을 잡는 용도일 뿐이다. (10번째 줄)  
머리말의 `disable-model-invocation: true`(4번째 줄)로 사용자 호출 스킬입니다. Matt Pocock Skills 1.3.2, 2026-12-02 수집, 커밋 fe3b143d. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L1-L10)

### 참고문헌 17

**4.3.0: 구현 스킬로 건너뛰던 일과 계획 모드** · “Models were skipping the design phase and jumping straight to implementation skills like frontend-design, or collapsing the entire brainstorming process into a single text block.” · 모델이 설계 단계를 건너뛰고 frontend-design 같은 구현 스킬로 바로 넘어가거나, brainstorming 과정 전체를 글 한 덩어리로 뭉뚱그렸다. (975번째 줄 첫 문장)  
“When the model is about to enter Claude's native plan mode, it checks whether brainstorming has happened and routes through the brainstorming skill instead.” · 모델이 Claude 고유의 계획 모드에 들어가려 할 때 brainstorming을 했는지 확인하고 대신 brainstorming 스킬로 보낸다. (985번째 줄 둘째 문장. 당시에는 그래프였고 6.1.0에서 지금의 22번째 줄 산문이 되었다)  
v4.3.0(2026-02-12). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L971-L985)

### 참고문헌 18

**4.0.0: 스킬 순서와 자기 합리화 표** · “When multiple skills apply, process skills (brainstorming, debugging) now explicitly come before implementation skills.” · 여러 스킬이 맞으면 이제 과정 스킬(brainstorming, 디버깅)이 구현 스킬보다 먼저라고 분명히 적는다. (1221번째 줄 첫 문장)  
“**Rationalizations table** in using-superpowers - Scannable format including new entries: "I need more context first", "Let me explore first", "This feels productive"” · using-superpowers의 자기 합리화 표: 훑어보기 쉬운 형식, “I need more context first”, “Let me explore first”, “This feels productive” 같은 새 항목 포함. (1238번째 줄)  
v4.0.0(2025-12-17). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L1219-L1238)
