# 2장 · 만들기 전에 의도 끌어내기

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · Git `522986da` · [원본 이력](수업별-원본-이력.md)

수업: [2장 · 만들기 전에 의도 끌어내기](../lessons/0032-superpowers-brainstorming.html) · 복습 노트: [HTML](../reference/0032-superpowers-brainstorming.html)

## 이 장에서 기억할 판단

1. 요청이나 프로젝트에 이미 답이 있는 것까지 묻는 질문이 금세 성가셔진다는 의견을 받고 작성자는 먼저 읽은 뒤 답에 따라 만들 것이 달라질 때만 묻게 했고, 그래서 에이전트는 첫 메시지 전에 관련 파일과 코드를 읽고 나머지는 이유를 붙인 제안으로 말하며 질문은 한 번에 하나만 합니다.
2. 에이전트가 사용자의 뜻을 안다고 믿는 정도가 실제 이해보다 크다고 보고 작성자는 이해한 내용을 자기 말로 되돌려 말하게 했고, 그래서 에이전트는 첫 메시지와 대화 중간에 무엇을, 누구를 위해, 왜 만드는지 다시 들려주면서 사용자가 한 말과 자기가 채운 제안을 나눠 적고 틀린 곳을 고쳐 달라고 합니다.
3. 모델이 설계를 건너뛰고 구현으로 가거나 “괜찮다”는 말을 만들어도 된다는 허락으로 받아들이는 일이 되풀이되자 작성자는 일의 크기에 맞는 설계를 승인받기 전에는 아무것도 만들지 말라는 규칙(HARD-GATE)을 두었고, 그래서 에이전트는 한 메시지에 들어가는 변경은 그 변경을, 작은 변경은 짧은 문서를, 프로젝트는 온전한 문서를 보여 주고 승인을 받은 뒤에야 만들기 시작합니다.

## 한 문단 요약

`brainstorming`은 에이전트가 잘 만들지만 사용자가 원하는 것을 얕게 믿고 만든다는 진단에서 출발합니다. 첫째, 묻기 전에 요청과 프로젝트를 읽고 답에 따라 만들 것이 달라질 때만 묻습니다. 나머지는 이유를 붙인 제안으로 말합니다. 둘째, 이해한 것을 자기 말로 되돌려 말하고 사용자의 말과 자기 짐작을 나눠 적어 고칠 기회를 줍니다. 셋째, 일의 크기에 맞는 설계(보여 준 변경, 짧은 문서, 온전한 문서)를 승인받기 전에는 아무것도 만들지 않고, 설계 문서가 승인되면 `writing-plans`만 부릅니다.

## 기억할 원문

**너는 사용자가 원한다고 믿는 것을 만드는데, 그 믿음은 대개 느끼는 것보다 얕다.** [[#참고문헌 1|1)]]

이 스킬이 고치려는 문제입니다. 만드는 능력이 아니라 무엇을 왜 만드는지에 대한 이해가 모자랍니다.

**답에 따라 만들 것이 달라지고, 요청도 프로젝트도 그 답을 주지 않을 때만 질문하라.** [[#참고문헌 2|2)]]

나머지는 이유를 붙인 제안으로 말합니다. 문서 쓰기, 파일 위치 같은 절차는 에이전트가 정하고 알립니다.

**선택지를 먼저 내밀면 사용자의 답이 그 안으로 쏠린다.** [[#참고문헌 3|3)]]

이유를 알기 전에는 예시 답 없는 열린 질문을 합니다.

**사용자가 설계를 승인하기 전에는 아무것도 만들지 않는다.** [[#참고문헌 4|4)]]

예외는 질문을 건너뛰겠다고 한 경우와 동의받은 스파이크 둘입니다. 승인 뒤에는 `writing-plans`만 부릅니다.

**승인은 사용자가 실제로 본 설계에만 적용된다.** [[#참고문헌 3|3)]]

아이디어에 “좋다”고 한 말은 쓰지 않은 설계 문서의 승인이 아닙니다.

## 무엇을 아는가에 따라 달라지는 길

| 상황 | 에이전트가 하는 일과 승인 대상 |
| --- | --- |
| 중요한 것이 요청에 다 있다 | 바로 하고 무엇을 했는지 말한다. [[#참고문헌 5\|5)]] |
| 한 파일짜리 새 도구, 뻔한 기본값 | 만든 뒤 고른 기본값을 말한다(7.1.0). [[#참고문헌 6\|6)]] |
| 바꿀 줄 전체가 메시지 하나에 들어간다 | 그 변경을 보여 주고 이유를 말한 뒤 승인받는다. 설계 문서도 계획도 쓰지 않는다. |
| 작은 변경 | 접근법을 고른 뒤 짧은 설계 문서를 승인받는다. [[#참고문헌 7\|7)]] |
| 프로젝트 | 온전한 설계 문서. 만들 사람 역할의 보조 에이전트가 먼저 읽는다. `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`에 경로를 지정해 커밋한다. [[#참고문헌 8\|8)]] |

되돌려 말하기: 첫 메시지에서는 요청을 200단어 안팎으로 되돌려 말하고, 대화 중에는 한 부분을 이해할 때마다 200~300단어로 들려줍니다. 사용자가 한 말만 사용자의 것으로 적고 에이전트가 채운 것은 이유를 붙인 제안으로 적습니다. [[#참고문헌 9|9)]]

첫 메시지의 끝: 사용자가 brainstorming을 요청했으면 질문에서 멈춥니다. 스킬이 스스로 적용됐으면 질문 뒤에 설계안을 붙여 바로 승인할 수 있게 합니다. [[#참고문헌 9|9)]]

## 판단의 근거: 시험 수치

아래 수치는 모두 **작성자 자체 시험**입니다. 릴리스 노트가 밝힌 조건만 옮겼습니다.

| 판 | 릴리스 노트가 적은 결과와 조건 |
| --- | --- |
| 7.0.1 | 한 시험 시나리오를 24번 돌려 묻지 않고 문서를 건너뛴 경우 24번 → 3번. 모델은 밝히지 않음 [[#참고문헌 10\|10)]] |
| 7.0.2 | 블라인드 채점한 시험 대화 33개에서 빈 질문 41개 → 23개, 이유가 먼저 나온 대화 28개 → 33개, 승인 전 구현 4번 → 0번(7.0.1 대비) [[#참고문헌 10\|10)]] |
| 7.1.0 | Claude Code에서 Sonnet 5.5로 받은 첫 답장 35개 가운데 “왜 원하냐”고 물은 답장 15개 → 6개 [[#참고문헌 6\|6)]] |

4.3.0에서는 모델이 설계를 건너뛰고 구현 스킬로 곧장 가는 일이 있어 HARD-GATE를 넣었습니다. 6.4.1에서는 “그 범위면 괜찮다”를 뼈대를 만들어도 된다는 허락으로 받아들인 세션이 계기였습니다. [[#참고문헌 11|11)]]

## 시각 보조 도구와 텔레메트리

생김새를 사용자가 정해야 하는 순간이 처음 올 때 제안만 담은 메시지로 묻습니다. 모드가 아니라 도구라서 질문마다 보는 편이 나은지 따집니다. [[#참고문헌 12|12)]] 로컬 서버가 가장 새 HTML을 보여 주고 클릭은 `state/events`에 남으며 대화는 터미널에서 합니다. [[#참고문헌 13|13)]] 기본으로 로고를 Prime Radiant 웹사이트에서 버전과 함께 불러오고 `SUPERPOWERS_DISABLE_TELEMETRY`로 끕니다. [[#참고문헌 14|14)]]

## 비용과 판단 단계의 질문

크기를 정하는 판단은 에이전트가 먼저 하고 사용자가 뒤집을 수 있습니다. 사용자가 설계를 읽지 않고 “좋아”라고 하면 그 설계가 그대로 승인됩니다(해석). 크기 판단이 빗나갔을 때 사용자는 어디서 알아챌까요? 질문을 줄이는 길과 승인 전 금지 규칙이 부딪히는 요청은 무엇일까요?

## 복습 질문

“예약 알림 기능 넣고 싶어”에 질문 몇 개를 주고받은 뒤 “좋은 생각이네”라고 했는데 에이전트가 접근법을 보여 주고 짧은 설계 문서를 쓴 뒤 다시 승인을 청합니다. (가) 왜 “좋은 생각이네”는 승인이 아닌가? (나) 버튼 문구 한 줄도 문서가 필요한가, 그 조건은 누가 판단하나?

예시 답에서는 원문이 요구한 행동(접근법 → 문서 → 승인 → writing-plans, 승인은 보여 준 것에만 적용, 바꿀 줄 전체를 보여 주면 그 변경을 승인받고 문서는 쓰지 않음, 크기는 에이전트가 밝히고 사용자가 뒤집을 수 있음, 질문을 건너뛰면 규칙도 끝남)과 독자가 추론한 대응(문서를 읽고 승인하기, 보여 준 줄이 전부인지 확인하기)을 나눕니다.

[수업 질문](../lessons/0032-superpowers-brainstorming.html#recall) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html)

## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 7.1.0 · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md)

### 참고문헌 1

**brainstorming의 적용 조건과 첫 문단**  
“You are very good at building. You build what you believe your human partner wants, and that belief is usually thinner than it feels.” · 너는 만드는 데 아주 뛰어나다. 너는 사용자가 원한다고 믿는 것을 만드는데, 그 믿음은 대개 느끼는 것보다 얕다. (8번째 줄부터 9번째 줄까지 두 문장)  
“When you understand the why, you make the hundred decisions they never mention the way they would have made them.” · 이유를 이해하면, 그들이 한 번도 말하지 않은 백 가지 결정을 그들이 내렸을 방식대로 내린다. (14번째 줄부터 15번째 줄까지. 앞 문장(13~14번째 줄)은 사람들이 원하는 것을 다 정리하지 못한 경우가 많고 좋은 질문이 생각을 돕는다고 쓴다)  
적용 조건(description)은 3번째 줄: “You MUST use this before any creative work …”. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L1-L15)

### 참고문헌 2

**The Conversation**  
“Ask a question only when the answer would change what gets built and neither the request nor the project answers it.” · 답에 따라 만들 것이 달라지고, 요청도 프로젝트도 그 답을 주지 않을 때만 질문하라. (135번째 줄부터 136번째 줄까지)  
“Process steps are always your calls: writing things up, where files go, looking further, how to show something.” · 절차는 언제나 너의 판단이다. 문서로 쓰기, 파일 위치, 더 찾아보기, 무언가를 보여 주는 방식. (138번째 줄부터 139번째 줄까지)  
“Until you know why they want it, ask open questions, with no example answers attached.” · 왜 원하는지 알기 전까지는 예시 답을 붙이지 않은 열린 질문을 하라. (148번째 줄부터 149번째 줄까지)  
“Agentic work is waterfall, but very, very fast.” · 에이전트의 작업은 폭포수지만, 아주아주 빠르다. (216번째 줄)  
한 번에 하나·사용자의 말 140~142번째 줄, 만드는 방식 155~163번째 줄, 다룰 영역 여섯 항목 165~174번째 줄, 투표 예 176~184번째 줄, 조사 186~188번째 줄, 접근법 190~201번째 줄, 보여 주기 203~214번째 줄, 스파이크 216~222번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L133-L222)

### 참고문헌 3

**위험 신호 표**  
“"I'll offer a menu of what they might want" | Options steer. Ask them to describe it first.” · “원할 만한 것을 메뉴로 내밀자” → 선택지는 사람을 끌고 간다. 먼저 설명하게 하라. (327번째 줄)  
“"They said 'sounds good' to the idea" | Approval covers what you showed them. A design doc you haven't written isn't approved.” · “아이디어에 좋다고 했다” → 승인은 보여 준 것에만 미친다. 쓰지 않은 설계 문서는 승인된 것이 아니다. (332번째 줄)  
표 전체 일곱 행은 325번째 줄부터 333번째 줄까지이며 수업의 심화 표에 모두 옮겼다. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L323-L333)

### 참고문헌 4

**HARD-GATE**  
“Building includes writing product code, scaffolding, installing dependencies, creating projects, and invoking an implementation skill. Reading and exploring are fine.” · 만들기에는 제품 코드 쓰기, 뼈대 만들기, 의존성 설치, 프로젝트 생성, 구현 스킬 부르기가 들어간다. 읽고 탐색하는 것은 괜찮다. (310번째 줄부터 312번째 줄까지)  
“After the design doc is approved, the next step is the plan: invoke superpowers:writing-plans and no other skill.” · 설계 문서가 승인되면 다음 단계는 계획이다. superpowers:writing-plans를 부르고 다른 스킬은 부르지 마라. (319번째 줄부터 320번째 줄까지)  
본문 인용은 307~309번째 줄, 두 예외는 314~317번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L306-L321)

### 참고문헌 5

**First: What Do You Actually Know?**  
“Before you reply, ask yourself: what do I know about what they want, and why?” · 답하기 전에 스스로 물어라. 그들이 무엇을, 왜 원하는지에 대해 나는 무엇을 아는가? (19번째 줄부터 20번째 줄까지)  
“If the whole change fits in a message (the actual lines you'd add or edit, a fix or a tweak), showing it is the design.” · 변경 전체가 메시지 하나에 들어가면(실제로 더하거나 고칠 줄, 수정이나 손질), 그것을 보여 주는 것이 곧 설계다. (42번째 줄부터 43번째 줄까지. 이어서 46번째 줄 “There's no design doc and no plan for a change you showed whole.”)  
세 갈래 22~28번째 줄, 구현 전 네 단계 30~36번째 줄, 첫 메시지에서 ①~③ 38~40번째 줄, 구현이 아닌 두 가지 48~50번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L17-L50)

### 참고문헌 6

**7.1.0 릴리스 노트의 Brainstorming**  
“In our Claude Code tests, Sonnet 5.5 asked why you wanted the change in 6 of 35 opening replies, down from 15 of 35.” · 우리의 Claude Code 시험에서 Sonnet 5.5가 첫 답장에서 왜 그 변경을 원하는지 물은 경우는 35번 중 15번에서 6번으로 줄었다. (9번째 줄의 셋째 문장)  
“Small fixes can skip the design doc and plan.” · 작은 수정은 설계 문서와 계획을 건너뛸 수 있다. (11번째 줄)  
“Spec commits leave your other staged changes alone.” · 명세 커밋이 스테이징해 둔 다른 변경을 건드리지 않는다. (13번째 줄. 이어서 Git에 커밋할 파일을 정확히 알려 준다고 쓴다(#2473, #2738))  
머리말 5번째 줄, 첫 답장의 설계안과 요청했을 때 멈추기 10번째 줄, 한 파일 도구 12번째 줄, 이슈 #2530에 기록을 남겨 달라는 부탁 15번째 줄. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L3-L15)

### 참고문헌 7

**Size the Work**  
“Once you understand what they want and they've picked an approach, say how big the work is in plain words. They can override it.” · 무엇을 원하는지 이해하고 그들이 접근법을 골랐으면, 일의 크기를 쉬운 말로 말하라. 그들은 뒤집을 수 있다. (245번째 줄부터 246번째 줄까지)  
크기 표 248~252번째 줄, Approaches 부분 254~257번째 줄, 커지면 올리기 259번째 줄, 여러 프로젝트면 하나씩 261~262번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L243-L262)

### 참고문헌 8

**The Written Design과 저장 위치**  
“Write a plain document a talented builder in the domain could plan from without going back to your human partner.” · 그 분야의 유능한 만드는 사람이 사용자에게 되돌아가지 않고도 계획을 세울 수 있는 평이한 문서를 써라. (266번째 줄부터 267번째 줄까지)  
“committed by path so nothing else already staged goes in with it” · 이미 스테이징된 다른 것이 함께 들어가지 않도록 경로를 지정해 커밋한다 (281번째 줄부터 282번째 줄까지. 명령은 283번째 줄, 사용자 선호가 앞선다는 문장은 284~285번째 줄)  
담을 것 여섯 항목 268~274번째 줄, 작은 변경은 점검 없이 276~278번째 줄, 만들 사람 점검과 세 무더기 287~304번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L264-L304)

### 참고문헌 9

**Your First Message**  
“Echo their request back in your own words, so they can see whether you've got its shape: what they want, who it's for, and why, as far as they've said.” · 그들의 요청을 네 말로 되돌려 말하라. 무엇을, 누구를 위해, 왜 원하는지 그들이 말한 만큼, 네가 그 모양을 잡았는지 그들이 볼 수 있게. (67번째 줄부터 69번째 줄까지. 약 200단어는 66~67번째 줄, “I think” 한 줄은 85~87번째 줄)  
“They asked for it (by name, by invoking it, or by asking for a design discussion): end there.” · 그들이 요청했다(이름으로, 불러서, 또는 설계 이야기를 청해서): 거기서 끝내라. (114번째 줄부터 115번째 줄까지)  
“After your question, end with the design you'd build if it were your call, so they can take it whole” · 질문 뒤에, 네가 정한다면 만들 설계로 끝내서 그들이 통째로 받아들일 수 있게 하라 (116번째 줄부터 118번째 줄까지. 200~300단어 120~121번째 줄, 승인과 질문 건너뛰기 123~129번째 줄)  
[skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L62-L131)

### 참고문헌 10

**7.0.0~7.0.2 릴리스 노트의 Brainstorming**  
“nothing got built before approval (4 times before)” · 승인 전에 아무것도 만들어지지 않았다(전에는 4번) (7.0.2, 146번째 줄. 같은 줄에 빈 질문 41개→23개, 접근법보다 이유가 먼저 나온 대화 28/33→33/33)  
“in one of our test scenarios, it skipped the doc without asking in 24 of 24 runs before this change and 3 of 24 after.” · 한 시험 시나리오에서 이 변경 전에는 24번 중 24번 묻지 않고 문서를 건너뛰었고, 변경 뒤에는 24번 중 3번이었다. (7.0.1, 203번째 줄 마지막 문장)  
“We expect to keep tuning it, but we think it's better than it was.” · 계속 조정할 것으로 예상하지만, 전보다 낫다고 생각한다. (7.0.1 머리말 194번째 줄)  
7.0.2 묻는 기준 142~145번째 줄, 7.0.1 맥락부터 읽기와 건너뛰기 제안 200~202번째 줄, 7.0.0 재작성 226번째 줄과 232~236번째 줄(iOS 앱 사례 235번째 줄). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L136-L236)

### 참고문헌 11

**이전 판의 릴리스 노트**  
“Models were skipping the design phase and jumping straight to implementation skills like frontend-design, or collapsing the entire brainstorming process into a single text block.” · 모델이 설계 단계를 건너뛰고 frontend-design 같은 구현 스킬로 곧장 가거나, 브레인스토밍 절차 전체를 글 한 덩어리로 줄여 버렸다. (v4.3.0, 975번째 줄. HARD-GATE와 체크리스트 977~980번째 줄)  
“The motivating session took "that scope is ok" as permission to scaffold.” · 계기가 된 세션은 “그 범위면 괜찮다”를 뼈대를 만들어도 된다는 허락으로 받아들였다. (v6.4.1, 312번째 줄)  
“It had no authentication at all, so on a shared or remote machine anyone who could reach the port could read your brainstorm — or inject events the agent treats as your input.” · 인증이 전혀 없어서, 공유 기기나 원격 기기에서는 포트에 닿을 수 있는 누구나 브레인스토밍을 읽거나 에이전트가 당신의 입력으로 여기는 이벤트를 끼워 넣을 수 있었다. (v6.0.0, 511번째 줄. 세션 키 513번째 줄, 파일 거부 514번째 줄, 제안 시점 515번째 줄, 재시작 516번째 줄, 유휴 시간 517번째 줄)  
v5.0.1 사용자 검토 단계 820~824번째 줄, v6.3.0 작업 크기 나누기 357번째 줄. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L311-L312) · [4.3.0 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L973-L980) · [6.0.0 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L509-L518)

### 참고문헌 12

**SKILL.md의 Visual Companion 절**  
“It's a tool, not a mode: accepting it doesn't send every question to the browser.” · 이것은 모드가 아니라 도구다. 받아들인다고 모든 질문이 브라우저로 가지는 않는다. (337번째 줄부터 339번째 줄까지)  
“"This might be easier if I show you. Want me to open a browser tab with some mockups?"” · “보여 드리면 더 쉬울 것 같아요. 목업 몇 개를 브라우저 탭으로 열어 볼까요?” (345번째 줄, 제안 메시지의 예)  
제안할 순간 다섯 가지 207~211번째 줄, 제때 한 번만 341~347번째 줄, 질문마다 따지기 349~352번째 줄, 받아들이면 visual-companion.md를 읽기 354~355번째 줄. [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L335-L355)

### 참고문헌 13

**visual-companion.md**  
“A question *about* a UI topic is not automatically a visual question.” · UI 주제에 *관한* 질문이라고 저절로 시각 질문이 되지는 않는다. (25번째 줄. 이어서 마법사 화면 예)  
“The server watches a directory for HTML files and serves the newest one to the browser.” · 서버는 폴더의 HTML 파일을 지켜보다가 가장 새 것을 브라우저에 보낸다. (29번째 줄 첫 문장. 선택이 state_dir/events에 남는다는 것은 같은 줄)  
세션 키 48~54번째 줄, .gitignore 안내 58번째 줄, 하네스별 실행 60~102번째 줄, 반복 순서 115~147번째 줄, 이벤트 형식 269~281번째 줄, 2~4개 선택지 288번째 줄, 정리 299~306번째 줄. [skills/brainstorming/visual-companion.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/visual-companion.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/visual-companion.md#L1-L311)

### 참고문헌 14

**README의 Visual companion telemetry**  
“By default, the Prime Radiant logo on brainstorming's optional visual companion feature is loaded from our website. It includes the version of Superpowers in use. It does not include any details about your project, prompt, or coding agent.” · 기본적으로 brainstorming의 선택 기능인 시각 보조 도구의 Prime Radiant 로고는 우리 웹사이트에서 불러온다. 거기에는 쓰고 있는 Superpowers 버전이 들어간다. 프로젝트, 프롬프트, 코딩 에이전트에 관한 정보는 들어가지 않는다. (400번째 줄의 둘째~넷째 문장)  
“It's 100% optional.” · 100% 선택 사항이다. (같은 줄. 이어서 끄는 환경 변수 세 개)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L398-L400)
