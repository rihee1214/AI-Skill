# 개관 · 바이브 코딩이 아니라 엔지니어링

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · Git `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Pocock은 바이브 코딩에도, 개발 과정을 통째로 맡아 통제권을 빼앗는 도구에도 반대했습니다. 그는 오래전부터 써 온 엔지니어링 기본기를 작고 고쳐 쓰기 쉬운 스킬로 옮겼습니다. 그가 꼽은 실패는 네 가지입니다. 서로 원하는 것을 다르게 이해할 때는 그릴링(grill-me, grill-with-docs)으로 확인하고 장황한 설명을 줄이려면 GLOSSARY.md에 기록한 공통 용어를 쓰도록 했습니다. README는 grill-with-docs를 예로 들지만 1.3.2판에서 실제 기록은 domain-modeling이 맡습니다. 코드가 작동하지 않을 때는 피드백 루프(tdd, diagnosing-bugs)로 확인하고 코드가 진흙 덩어리처럼 엉키는 문제는 설계를 챙겨(to-spec, improve-codebase-architecture) 예방합니다. 사용자 호출 스킬이 모델 호출 스킬을 불러 조합하는 구조라서 grill-with-docs처럼 한 줄짜리 스킬이 두 문제를 함께 맡습니다. 기존 스킬을 조합해 만들 수 있는 동작에는 새 스킬을 만들지 않습니다. 다만 하루짜리 작업이면 용어집을 건너뛰라고 했습니다. 또한 구조 개선 스킬의 역할은 개선할 부분을 찾는 데까지라고 명시했습니다.

## 이 장에서 기억할 판단

1. 에이전트가 요청을 잘못 이해해 엉뚱한 것을 만드는 일이 가장 흔했기에 Pocock은 그릴링을 도입해 에이전트가 코드를 쓰기 전에 사용자에게 자세히 묻게 했습니다.
2. 용어를 모르는 에이전트가 한 단어면 될 말을 길게 늘어놓자 Pocock은 용어를 정해 문서로 남기게 했고 에이전트는 그 용어로 짧게 설명할 수 있게 됐습니다.
3. 합의한 뒤에도 코드가 작동하지 않을 수 있어서 Pocock은 실패하는 테스트를 먼저 쓰는 tdd와 단계마다 확인하는 diagnosing-bugs를 만들어 에이전트가 짐작에 의존하지 않고 작은 단위로 결과를 확인하게 했습니다.

## 기억할 원문

**바이브 코딩 말고 진짜 엔지니어링을 하려고 매일 쓰는 스킬.** [[#참고문헌 1|1)]]

저장소 제목도 “Skills For Real Engineers”입니다.

**이 스킬들은 작고, 고쳐 쓰기 쉽고, 서로 조합할 수 있게 설계했다.** [[#참고문헌 2|2)]]

과정 전체를 맡는 도구 대신 작은 조각을 건네고, 쓰고 고치는 일은 사용자에게 남깁니다.

**소프트웨어 엔지니어링의 기본기가 그 어느 때보다 중요하다.** [[#참고문헌 3|3)]]

새 비법을 내놓기보다 오래된 기본기를 반복할 수 있는 실천으로 압축하려 합니다. 네 실패마다 고전 개발서 인용이 붙은 이유입니다.

**기존 스킬을 조합해 그 동작을 만들 수 있다면 새 스킬을 만들지 않는다.** [[#참고문헌 4|4)]]

스킬 하나하나가 영구적인 관리 부담이라는 것이 이유입니다.

**이 스킬은 개선할 부분을 찾는 데까지만 책임진다.** [[#참고문헌 5|5)]]

improve-codebase-architecture는 개선할 부분을 찾는 데까지만 책임지고, 엉킨 코드를 대신 풀어 주지 않습니다.

## 네 가지 실패와 처방

README “Why These Skills Exist”는 코딩 에이전트에서 흔히 보는 실패를 고치려고 스킬을 만들었다고 밝힙니다. [[#참고문헌 6|6)]]

| 실패 | 처방 스킬 | 왜 그 처방인가 |
| --- | --- | --- |
| 1. 에이전트가 내가 원한 걸 안 했다 [[#참고문헌 7\|7)]] | grill-me, grill-with-docs | 사람과 에이전트가 서로 다르게 알아들으니, 만들기 전에 에이전트가 자세히 묻게 합니다. README는 변경할 때마다 매번 쓰라고 권합니다. |
| 2. 에이전트가 너무 장황하다 [[#참고문헌 8\|8)]] | grill-with-docs(README 기준) · 실제 기록은 domain-modeling | 용어를 모르는 에이전트는 한 단어면 될 말을 스무 단어로 늘어놓습니다. 공유 언어를 GLOSSARY.md에 쌓고, 어려운 결정은 ADR로 남깁니다. README는 이 기능을 grill-with-docs에 넣어 소개하지만, 1.3.2판에서 실제로 기록하는 스킬은 domain-modeling이고 grill-with-docs는 그 스킬과 grilling을 불러올 뿐입니다([2장](../lessons/0019-mattpocock-shared-language.html#roles)). |
| 3. 코드가 작동하지 않는다 [[#참고문헌 9\|9)]] | tdd, diagnosing-bugs | 코드가 실제로 어떻게 작동하는지 확인할 수단이 없으면 에이전트는 짐작으로 일합니다. 정적 타입, 브라우저 접근, 자동 테스트가 필요하고, 자동 테스트에서는 빨강·초록·리팩터링(red-green-refactor) 순환, 곧 실패하는 테스트를 먼저 보고 통과시키는 순환이 결정적입니다. |
| 4. 진흙 덩어리를 만들었다 [[#참고문헌 10\|10)]] | to-spec, improve-codebase-architecture | 에이전트 덕분에 코딩이 빨라지면 코드가 무질서해지는 속도도 빨라집니다. 처방은 코드 설계를 챙기는 것입니다. |

- **조합 구조.** grill-me의 본문은 grilling을 부르는 한 줄, grill-with-docs의 본문은 grilling과 domain-modeling을 부르는 한 줄입니다. [[#참고문헌 11|11)]] 사용자 호출 스킬은 지휘를, 모델 호출 스킬은 다시 쓸 수 있는 규율을 맡고, 사용자 호출 스킬은 다른 사용자 호출 스킬을 부르지 않습니다. [[#참고문헌 12|12)]] 흐름과 산출물은 [구조 개관](../lessons/0017-mattpocock-architecture.html#flow)에서 다룹니다.
- **받아들이는 기준.** SCOPE.md는 실제 세션에서 겪은 실패와 철학에 맞는지를 이슈를 받는 두 기준으로 둡니다. 설정 옵션, 하네스 전용 분기, 개인 취향 조정은 각자의 CLAUDE.md·AGENTS.md나 사본에 두라고 합니다. [[#참고문헌 13|13)]]

## 배경지식

- **원문** README는 실패 2에서 Evans의 『도메인 주도 설계』를 직접 인용합니다. [[#참고문헌 8|8)]]
- Fowler의 정리: 공통 언어(ubiquitous language)는 개발자와 사용자 사이에 공통되고 엄밀한 언어를 쌓는 실천이며, 소프트웨어가 모호함을 잘 견디지 못해 엄밀해야 하고, 이해가 깊어지면 언어도 바뀌어야 합니다. Pocock이 이 글을 참고했다는 뜻은 아닙니다. [[#참고문헌 14|14)]]

## 비용과 한계

- **원문** 구조 개선 스킬은 개선할 부분을 찾는 데까지만 책임집니다. [[#참고문헌 5|5)]] 하루짜리 작업이면 용어집을 건너뛰고, 검토하지 않은 에이전트 용어집은 없느니만 못합니다. [[#참고문헌 15|15)]] grill-with-docs만 설치하면 작동하지 않습니다. [[#참고문헌 16|16)]] 그릴링 질문 수에는 일부러 상한이 없습니다. [[#참고문헌 17|17)]]
- **해석** ‘매번 그릴링’과 상한 없는 질문은 작은 변경에서 시간이 변경보다 길어질 수 있습니다. 작게 나눌수록 의존 관계를 알아야 하고, 새 스킬을 받지 않으니 자기 작업 순서의 조합은 사용자가 직접 관리합니다.
- 판단 단계에서 다룰 질문: 어떤 크기와 종류의 변경부터 그릴링 비용이 이득보다 커질까? 에이전트가 쓴 용어집을 누가, 언제 검토해야 할까?

## 스킬 27개 지도

플러그인 명세에 등록된 27개입니다. [[#참고문헌 18|18)]] 한 줄 뜻은 [수업의 지도](../lessons/0016-mattpocock-philosophy.html#map)에 있습니다.

| 묶음 | 사용자 호출 | 모델 호출 |
| --- | --- | --- |
| 엔지니어링 20개 | ask-matt · grill-with-docs · triage · improve-codebase-architecture · setup-matt-pocock-skills · to-spec · to-tickets · implement · implement-spec · wayfinder · retro | prototype · diagnosing-bugs · research · tdd · domain-modeling · codebase-design · code-review · pr · wizard |
| 생산성 7개 | grill-me · handoff · teach · to-questionnaire · wait-what | grilling · writing-for-agents |

플러그인 밖: 개발 중 9개(loop-me · writing-beats · writing-fragments · writing-shape · claude-handoff · setup-ts-deep-modules · software-factory · chief-of-staff · perfect-docs) [[#참고문헌 19|19)]], 기타 4개(git-guardrails-claude-code · migrate-to-shoehorn · scaffold-exercises · setup-pre-commit) [[#참고문헌 20|20)]]

## 복습 질문

동료가 이렇게 말합니다. “에이전트한테 주문 ‘부분 취소’ 기능을 만들어 달라고 했는데, 열어 보니 주문 전체를 취소하는 기능이 만들어져 있었어. 다음부터는 테스트를 더 많이 쓰게 하면 되겠지?” (가) 이 증상은 README의 네 가지 실패 가운데 어느 것이고, Pocock은 무엇을 먼저 하라고 하나요? 근거가 되는 원문 구절과 그 이유를 쓰세요. (나) 동료가 말한 “테스트를 더 쓰게 하기”가 맞는 처방이 되는 경우를 README는 어떤 조건으로 구분하나요?

- **원문이 요구한 행동.** 실패 1(서로 다르게 이해함)입니다. 만들기 전에 에이전트가 자세히 묻게 하는 그릴링을 쓰고, 저장소 작업이면 grill-with-docs를 씁니다. README는 변경할 때마다 매번 쓰라고 합니다.
- **원문의 구분.** 실패 3은 “무엇을 만들지 합의했는데도” 코드가 형편없는 경우라는 조건으로 시작합니다. 테스트를 늘리는 처방은 합의한 다음 단계입니다. 원문이 테스트를 쓰지 말라고 한 것은 아닙니다.
- **독자의 추론.** 잘못 이해한 요구를 기준으로 쓴 테스트는 그 오해를 잡지 못할 수 있습니다. 동료가 ‘부분 취소’를 어떻게 설명했는지, 에이전트가 묻지 않고 바로 만들었는지 먼저 확인합니다.

선택 복습: 하루짜리 작업에도 GLOSSARY.md부터 만들겠다는 동료에게 원문의 단서로 답하기, grill-with-docs만 설치했을 때 작동하지 않는 이유를 스킬을 나눈 방식으로 설명하기.

[수업에서 답 써 보기](../lessons/0016-mattpocock-philosophy.html#recall) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html)

## 참고문헌

### 참고문헌 1

“Skills For Real Engineers” · 진짜 엔지니어를 위한 스킬. (11번째 줄 제목)  
“My agent skills that I use every day to do real engineering - not vibe coding.” · 바이브 코딩이 아니라 진짜 엔지니어링을 하려고 내가 매일 쓰는 에이전트 스킬. (15번째 줄 전체)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L11-L15)

### 참고문헌 2

“These skills are designed to be small, easy to adapt, and composable. They work with any model. They're based on decades of engineering experience. Hack around with them. Make them your own. Enjoy.” · 이 스킬들은 작고, 고쳐 쓰기 쉽고, 조합할 수 있게 설계했다. 어떤 모델에서든 작동한다. 수십 년의 엔지니어링 경험에 바탕을 두었다. 마음껏 뜯어고쳐라. 당신 것으로 만들어라. 즐겨라.  
19번째 줄 전체(여섯 문장). [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L19)

### 참고문헌 3

“Software engineering fundamentals matter more than ever. These skills are my best effort at condensing these fundamentals into repeatable practices, to help you ship the best apps of your career. Enjoy.” · 소프트웨어 엔지니어링의 기본기가 그 어느 때보다 중요하다. 이 스킬들은 그 기본기를 반복할 수 있는 실천으로 압축하려는 나의 최선의 시도이며, 당신이 경력 최고의 앱을 내놓도록 돕기 위한 것이다. 즐겨라.  
Summary 절의 207번째 줄 전체(세 문장). [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L205-L207)

### 참고문헌 4

“The catalog is the set of skills I use myself every day, and it's deliberately small. Every skill is permanent maintenance surface: it has to stay in step with the others, with the docs pages, with `ask-matt`'s routing map, and with the plugin manifest. The shorter and fewer the skills, the cheaper they are to keep correct.” · 목록은 내가 매일 직접 쓰는 스킬이고 일부러 작게 유지한다. 스킬 하나하나가 영구적인 관리 부담이다. 다른 스킬, 문서 페이지, ask-matt의 경로 지도, 플러그인 명세와 늘 맞아야 한다. 스킬이 짧고 적을수록 올바르게 유지하는 비용이 싸다. (7번째 줄 전체)  
“The rule I apply to my own ideas applies here too: if you can compose the behaviour from existing skills, it doesn't get a new skill. Most proposals are a specific workflow built out of grilling, `to-spec`, `to-tickets`, `implement` and friends, and that composition belongs in your own prompts or your own skills.” · 내 아이디어에 적용하는 규칙이 여기에도 적용된다. 기존 스킬을 조합해 그 동작을 만들 수 있다면 새 스킬을 만들지 않는다. 대부분의 제안은 그릴링, to-spec, to-tickets, implement 등으로 엮은 특정 작업 순서이고, 그런 조합은 당신의 프롬프트나 당신의 스킬에 두어야 한다. (9번째 줄 전체)  
[.out-of-scope/new-skills.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/new-skills.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/new-skills.md#L7-L9)

### 참고문헌 5

“This is built in to every layer of these skills:” · 이것은 이 스킬들의 모든 층에 들어 있다. (199번째 줄)  
“\[`/to-spec`\](./skills/engineering/to-spec/SKILL.md) quizzes you about which modules you're touching before creating a spec” · to-spec은 명세를 만들기 전에 어떤 모듈을 건드리는지 묻는다. (201번째 줄)  
“I recommend running it on your codebase once every few days. It is a survey, not a rescue: on a genuinely old codebase it will find real candidates, but it won't untangle the mud for you.” · 며칠에 한 번 코드베이스에 실행하기를 권한다. 이 스킬은 개선할 부분을 찾는 데까지만 책임진다. 정말 오래된 코드베이스에서도 실제 후보를 찾아 주지만, 엉킨 코드를 대신 풀어 주지는 않는다. (203번째 줄의 둘째~넷째 문장)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L199-L203)

### 참고문헌 6

“I built these skills as a way to fix common failure modes I see with Claude Code, Codex, and other coding agents.” · Claude Code, Codex, 그 밖의 코딩 에이전트에서 내가 보는 흔한 실패 유형을 고치는 방법으로 이 스킬들을 만들었다.  
“Why These Skills Exist” 절의 111번째 줄 전체. [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L109-L111)

### 참고문헌 7

“"No-one knows exactly what they want"” · “자기가 원하는 걸 정확히 아는 사람은 없다” (115번째 줄, David Thomas & Andrew Hunt, The Pragmatic Programmer 인용)  
“The most common failure mode in software development is misalignment. You think the dev knows what you want. Then you see what they've built - and you realize it didn't understand you at all.” · 소프트웨어 개발에서 가장 흔한 실패는 서로 다르게 이해하는 것이다. 개발자가 내 뜻을 안다고 생각한다. 그러다 만든 것을 보고서야 전혀 이해하지 못했다는 걸 깨닫는다. (119번째 줄의 둘째~넷째 문장)  
“This is just the same in the AI age. There is a communication gap between you and the agent. The fix for this is a **grilling session** - getting the agent to ask you detailed questions about what you're building.” · AI 시대에도 똑같다. 당신과 에이전트 사이에 소통의 틈이 있다. 해결책은 그릴링 세션, 곧 당신이 만들려는 것에 대해 에이전트가 자세히 묻게 하는 것이다. (121번째 줄 전체)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L113-L121)

### 참고문헌 8

“With a ubiquitous language, conversations among developers and expressions of the code are all derived from the same domain model.” · 공통 언어가 있으면 개발자들 사이의 대화와 코드의 표현이 모두 같은 도메인 모델에서 나온다. (132번째 줄, Eric Evans, Domain-Driven Design 인용)  
“At the start of a project, devs and the people they're building the software for (the domain experts) are usually speaking different languages.” · 프로젝트 초기에 개발자와, 그들이 소프트웨어를 만들어 주는 사람들(현업 전문가)은 대개 서로 다른 언어를 쓴다. (136번째 줄)  
“I felt the same tension with my agents. Agents are usually dropped into a project and asked to figure out the jargon as they go. So they use 20 words where 1 will do.” · 나는 에이전트와 일하며 같은 긴장을 느꼈다. 에이전트는 대개 프로젝트에 투입되어 일하면서 용어를 알아내라는 요구를 받는다. 그래서 한 단어면 될 말을 스무 단어로 한다. (138번째 줄 전체)  
“**The Fix** for this is a shared language. It's a document that helps agents decode the jargon used in the project.” · 해결책은 공유 언어다. 프로젝트에서 쓰는 용어를 에이전트가 풀 수 있게 돕는 문서다. (140번째 줄)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L130-L140)

### 참고문헌 9

“"Always take small, deliberate steps. The rate of feedback is your speed limit. Never take on a task that’s too big."” · “언제나 작고 신중하게 걸어라. 피드백 속도가 곧 속도의 한계다. 너무 큰 일은 맡지 마라.” (169번째 줄, Thomas & Hunt 인용)  
“It's time to look at your feedback loops. Without feedback on how the code it produces actually runs, the agent will be flying blind.” · 피드백 루프를 볼 때다. 자기가 만든 코드가 실제로 어떻게 작동하는지 피드백이 없으면 에이전트는 눈을 가린 채 비행하는 것과 같다. 곧 결과를 보지 못한 채 짐작으로 일하게 된다. (175번째 줄 전체)  
“**The Fix**: You need the usual tranche of feedback loops: static types, browser access, and automated tests.” · 해결책: 흔히 쓰는 피드백 루프들이 필요하다. 정적 타입, 브라우저 접근, 자동 테스트. (177번째 줄)  
“For automated tests, a red-green-refactor loop is critical. This is where the agent writes a failing test first, then fixes the test.” · 자동 테스트에서는 빨강·초록·리팩터링(red-green-refactor) 순환이 결정적이다. 에이전트가 실패하는 테스트를 먼저 쓰고, 그다음 그 테스트를 통과시키는 방식이다. (179번째 줄의 첫째·둘째 문장)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L167-L179)

### 참고문헌 10

“"Invest in the design of the system _every day_."” · “매일 시스템 설계에 투자하라.” (187번째 줄, Kent Beck, Extreme Programming Explained 인용)  
“"The best modules are deep. They allow a lot of functionality to be accessed through a simple interface."” · “가장 좋은 모듈은 깊다. 단순한 인터페이스로 많은 기능에 닿게 한다.” (191번째 줄, John Ousterhout, A Philosophy Of Software Design 인용)  
“Most apps built with agents are complex and hard to change. Because agents can radically speed up coding, they also accelerate software entropy. Codebases get more complex at an unprecedented rate.” · 에이전트로 만든 앱 대부분은 복잡하고 바꾸기 어렵다. 에이전트가 코딩을 크게 빠르게 할 수 있으니 소프트웨어 엔트로피도 빨라진다. 코드베이스가 전례 없는 속도로 복잡해진다. (195번째 줄)  
“**The Fix** for this is a radical new approach to AI-powered development: caring about the design of the code.” · 해결책은 AI 개발에 대한 급진적인 새 접근법, 곧 코드 설계에 신경 쓰는 것이다. (197번째 줄)  
[README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L185-L197)

### 참고문헌 11

“Call the Skill tool with "grilling".” · Skill 도구로 grilling을 불러라. (7번째 줄, 본문 전체) [skills/productivity/grill-me/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/grill-me/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/grill-me/SKILL.md#L7)  
“Call the Skill tool twice, for "grilling" and "domain-modeling".” · Skill 도구를 두 번 불러 grilling과 domain-modeling을 실행하라. (7번째 줄, 본문 전체) [skills/engineering/grill-with-docs/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/grill-with-docs/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/grill-with-docs/SKILL.md#L7)

### 참고문헌 12

“These split on one axis: who can invoke them. **User-invoked** skills are reachable only when you type them (e.g. `/grill-me`); their job is to orchestrate. **Model-invoked** skills can be invoked by you _or_ reached for automatically by the agent when the task fits; they hold the reusable discipline. A user-invoked skill may invoke model-invoked skills, but never another user-invoked one.” · 스킬은 누가 부를 수 있느냐는 한 축으로 나뉜다. 사용자 호출 스킬은 당신이 이름을 칠 때만 닿고, 지휘하는 일을 맡는다. 모델 호출 스킬은 당신이 부르거나 일이 맞을 때 에이전트가 스스로 꺼내 쓸 수 있고, 다시 쓸 수 있는 규율을 담는다. 사용자 호출 스킬은 모델 호출 스킬을 부를 수 있지만 다른 사용자 호출 스킬은 절대 부르지 않는다.  
Reference 절의 211번째 줄 전체. [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L209-L211)

### 참고문헌 13

“**Observed failure.** It describes something that went wrong in a real session: what you ran, what the skill did, what you expected. A hypothetical improvement ("it would be better if...") does not clear this part.” · 관찰된 실패. 실제 세션에서 잘못된 일을 적는다. 무엇을 실행했고, 스킬이 무엇을 했고, 무엇을 기대했는지. 가정에 근거한 개선(“이러면 더 좋겠다”)은 이 기준을 넘지 못한다. (9번째 줄)  
“**Fits the philosophy.** It does not match anything in \[`.out-of-scope/`\](./.out-of-scope/) or a past rejection, and it is not a config option, a harness-specific branch, or a tweak to suit one person's workflow. Those belong in your own `CLAUDE.md` / `AGENTS.md`, or in a fork (skills.sh gives you an editable copy).” · 철학에 맞는다. .out-of-scope/의 어떤 항목이나 과거의 거절과도 겹치지 않고, 설정 옵션도, 특정 하네스만을 위한 분기도, 한 사람의 작업 방식에 맞춘 조정도 아니다. 그런 것은 당신의 CLAUDE.md / AGENTS.md나 갈라 온 사본에 둔다(skills.sh가 고칠 수 있는 사본을 준다). (10번째 줄)  
7번째 줄부터 10번째 줄까지. [SCOPE.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/SCOPE.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/SCOPE.md#L5-L12)

### 참고문헌 14

“Ubiquitous Language is the term Eric Evans uses in Domain Driven Design for the practice of building up a common, rigorous language between developers and users. This language should be based on the Domain Model used in the software - hence the need for it to be rigorous, since software doesn't cope well with ambiguity.” · 공통 언어는 Eric Evans가 『도메인 주도 설계』에서, 개발자와 사용자 사이에 공통되고 엄밀한 언어를 쌓아 가는 실천을 가리켜 쓰는 용어다. 이 언어는 소프트웨어에 쓰인 도메인 모델에 바탕을 두어야 하며, 그래서 엄밀해야 한다. 소프트웨어는 모호함을 잘 견디지 못하기 때문이다.  
“Evans makes clear that using the ubiquitous language in conversations with domain experts is an important part of testing it, and hence the domain model. He also stresses that the language (and model) should evolve as the team's understanding of the domain grows.” · Evans는 현업 전문가와의 대화에서 공통 언어를 쓰는 것이 그 언어, 나아가 도메인 모델을 시험하는 중요한 부분임을 분명히 한다. 또 팀의 도메인 이해가 깊어지면 언어(와 모델)도 함께 바뀌어야 한다고 강조한다.  
Martin Fowler, “UbiquitousLanguage”, 2006년 10월 31일, 첫째·둘째 문단. 2026-12-13 열어 확인. [martinfowler.com/bliki/UbiquitousLanguage.html](https://martinfowler.com/bliki/UbiquitousLanguage.html)

### 참고문헌 15

“**Does a glossary actually earn its keep? It is one more artifact to review, and it can go stale.**” · 용어집이 정말 제값을 하나? 검토할 산출물이 하나 더 늘고, 낡을 수도 있다. (69번째 줄)  
“Sometimes it does not.” · 그렇지 않을 때도 있다. (70번째 줄 첫 문장)  
“On a one-day build, skip it. And an unreviewed, agent-authored glossary is worse than none: it fills with confident claims that later sessions treat as true.” · 하루짜리 작업이라면 건너뛰어라. 그리고 검토하지 않은 채 에이전트가 쓴 용어집은 없느니만 못하다. 확신에 찬 주장으로 채워지고, 나중 세션이 그것을 사실로 다룬다. (70번째 줄의 마지막 두 문장)  
[docs/engineering/domain-modeling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md#L69-L70)

### 참고문헌 16

“It also needs two other skills present, because its own `SKILL.md` is one line that delegates to them. \[grilling\](https://aihero.dev/skills-grilling) supplies the interview, and \[domain-modeling\](https://aihero.dev/skills-domain-modeling) supplies the writing. Installing `grill-with-docs` alone gets you a skill that does not work.” · 다른 두 스킬도 있어야 한다. 이 스킬의 SKILL.md는 그 둘에게 일을 넘기는 한 줄이기 때문이다. grilling이 인터뷰를, domain-modeling이 기록을 맡는다. grill-with-docs만 설치하면 작동하지 않는 스킬을 얻게 된다.  
27번째 줄 전체(세 문장). [docs/engineering/grill-with-docs.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/grill-with-docs.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/grill-with-docs.md#L27)

### 참고문헌 17

“Grilling is intentionally open-ended. The point is to keep digging until each branch of the decision tree is resolved: some plans need three questions, some need fifty.” · 그릴링은 일부러 끝을 열어 두었다. 결정 트리의 각 갈래가 정해질 때까지 계속 파고드는 것이 요점이다. 어떤 계획은 질문 세 개, 어떤 계획은 쉰 개가 필요하다. (7번째 줄의 첫째·둘째 문장) [.out-of-scope/question-limits.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/question-limits.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/question-limits.md#L7)  
“The skills are harness-neutral text.” · 스킬은 어느 하네스에도 치우치지 않는 글이다. (7번째 줄 첫 문장) [.out-of-scope/native-question-tool.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/native-question-tool.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/native-question-tool.md#L7)  
“The harness should be responsible for stopping infinite subagent loops, not skills. (...) A guard written into one skill's prose covers only that skill, costs tokens on every run, and still depends on the model choosing to obey it.” · 보조 에이전트의 무한 반복을 막는 책임은 스킬이 아니라 하네스에 있어야 한다. 스킬 하나의 글에 쓴 방어 문구는 그 스킬만 막고, 실행할 때마다 토큰을 쓰며, 여전히 모델이 따르기로 하느냐에 달려 있다. (7번째 줄의 첫째·셋째 문장) [.out-of-scope/subagent-recursion.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/subagent-recursion.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/subagent-recursion.md#L7)

### 참고문헌 18

“Matt Pocock's agent skills for real engineering: grilling, spec/ticket flows, TDD, code review, domain modelling and more. Plug-and-play, not vibe coding.” · 진짜 엔지니어링을 위한 Matt Pocock의 에이전트 스킬: 그릴링, 명세·티켓 흐름, TDD, 코드 리뷰, 도메인 모델링 등. 바로 꽂아 쓰는, 바이브 코딩이 아닌. (4번째 줄 description)  
`skills` 배열은 22번째 줄부터 48번째 줄까지 27개 경로로, `./skills/engineering/` 20개와 `./skills/productivity/` 7개다. 선언 버전은 `"version": "1.3.2"`(3번째 줄).  
[.claude-plugin/plugin.json](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.claude-plugin/plugin.json) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.claude-plugin/plugin.json#L21-L49)

### 참고문헌 19

“Beta. These skills are public on purpose: try them and tell me what breaks. They're excluded from the plugin and the top-level README until they graduate to a stable bucket, they get no docs pages, and they can change or disappear without warning.” · 베타. 이 스킬들은 일부러 공개했다. 써 보고 무엇이 깨지는지 알려 달라. 안정된 묶음으로 올라가기 전까지 플러그인과 최상위 README에서 빠지고, 문서 페이지도 없으며, 예고 없이 바뀌거나 사라질 수 있다. (3번째 줄 전체)  
목록은 11번째 줄부터 19번째 줄까지 9개: loop-me, writing-beats, writing-fragments, writing-shape, claude-handoff, setup-ts-deep-modules, software-factory, chief-of-staff, perfect-docs.  
[skills/in-progress/README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/in-progress/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/in-progress/README.md#L3-L19)

### 참고문헌 20

“Tools I keep around but rarely use, not promoted in the plugin.” · 남겨 두지만 거의 쓰지 않는 도구. 플러그인에 올리지 않는다. (3번째 줄) 목록은 5번째 줄부터 8번째 줄까지 4개: git-guardrails-claude-code, migrate-to-shoehorn, scaffold-exercises, setup-pre-commit. [skills/misc/README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/misc/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/misc/README.md#L3-L8)  
“The skills under `skills/misc/` (...) are frozen. Bug reports, feature requests and PRs against them are closed.” · skills/misc/ 아래 스킬은 동결되었다. 이 스킬들에 대한 버그 보고, 기능 요청, PR은 닫는다. (3번째 줄, 괄호 안 목록 생략) [.out-of-scope/frozen-misc-skills.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/frozen-misc-skills.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/frozen-misc-skills.md#L3)
