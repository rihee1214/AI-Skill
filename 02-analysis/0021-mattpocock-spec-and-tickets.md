# 4장 · 명세와 티켓: to-spec, to-tickets

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [0021-mattpocock-spec-and-tickets.html](../lessons/0021-mattpocock-spec-and-tickets.html) · 복습 노트: [reference](../reference/0021-mattpocock-spec-and-tickets.html)

## 이 장에서 기억할 판단

1. 질문 세션이 끝난 뒤 또 물으면 사용자가 같은 결정을 두 번 내려야 하므로 Pocock은 to-spec에 인터뷰하지 말고 이미 아는 내용으로 명세를 쓰라고 적었고 에이전트는 결정을 지어내지도 다시 묻지도 않은 채 테스트 경계 하나만 확인받습니다.
2. 티켓을 층별로 나누면 모든 층을 구현해야 동작을 확인할 수 있어 작업을 다시 하게 되므로 Pocock은 to-tickets에 모든 층을 지나는 수직 슬라이스로 나누라고 적었고 에이전트는 티켓 하나만 완성해도 동작 하나를 시연할 수 있게 나눕니다.
3. 모델이 너무 잘게 쪼개거나 층별로 나누는 일이 잦아 Pocock은 티켓 목록에 번호를 매겨 승인을 받도록 했고 에이전트는 승인받은 뒤에만 트래커에 티켓을 올립니다.

## 한 문단 요약

두 스킬은 에이전트가 한 세션에 일을 마치기 어려울 때만 씁니다. 명세는 결정의 이유를 남기는 문서이고 티켓은 새 컨텍스트 창 하나에서 끝낼 수 있는 작업 단위입니다. 한 세션이면 끝날 일에 명세를 쓰면 모델이 대화에서 합의한 내용을 잘못 옮길 기회만 한 번 더 생깁니다. to-spec은 사용자를 다시 인터뷰하지 않고 같은 창에서 나눈 대화와 코드를 읽고 파악한 내용을 토대로 일곱 절로 구성된 템플릿에 맞춰 명세를 씁니다. 말하지 않은 결정이 들어가면 결함으로 봅니다. 예외로 테스트 경계(seam) 하나만 그려 확인받습니다. tdd와 code-review가 그 경계에 기대기 때문입니다. to-tickets는 모든 층을 지나는 수직 슬라이스로 나누고 티켓마다 어떤 작업이 먼저 끝나야 하는지 적은 뒤 번호를 매긴 목록으로 승인을 받아야 트래커에 올립니다. 이 관계는 로컬에서는 파일에 글로 적고 원격에서는 트래커의 링크로 표시합니다. 기계적인 변경 하나가 코드베이스 전체를 깨뜨려 어느 슬라이스도 테스트를 통과한 상태(green)로 반영할 수 없을 때만 확장–이전–축소로 나눕니다.

## 기억할 원문

**사용자를 인터뷰하지 마라. 이미 아는 내용을 모아 정리하기만 하라.** [[#참고문헌 1|1)]]

to-spec을 꺼낼 때는 결정이 이미 끝나 있습니다. 명세는 이미 내린 결정을 적는 기록입니다.

**명세에 당신이 말한 적 없는 내용이 있다면 그것은 결함이다.** [[#참고문헌 2|2)]]

명세가 잘 됐는지 보는 기준은 “안 물었나”가 아니라 “내가 내린 결정만 들어 있나”입니다.

**경계는 적을수록 좋고, 이상적인 수는 하나다.** [[#참고문헌 3|3)]]

묻지 않는 스킬의 유일한 확인 단계입니다. 뒤의 tdd와 code-review가 이 경계에 기댑니다. [[#참고문헌 4|4)]]

**끝낸 슬라이스는 그것만으로 시연하거나 검증할 수 있다.** [[#참고문헌 5|5)]]

승인 단계에서 “이게 끝나면 무엇을 시연할 수 있나?”에 답이 없는 티켓은 수평 슬라이스입니다. [[#참고문헌 6|6)]]

**막는 관계는 어느 쪽이든 티켓 안에 있다. 트래커는 무언가가 그것을 보고 병렬로 움직일 수 있는지만 정한다.** [[#참고문헌 7|7)]]

## 배운 개념

- 명세 템플릿 일곱 절: Problem Statement, Solution, User Stories, Implementation Decisions, Testing Decisions, Out of Scope, Further Notes. 파일 경로와 코드 조각은 빼되 시제품이 만든 결정 조각은 출처를 밝혀 넣는다. [[#참고문헌 8|8)]]
- 수직 슬라이스 규칙 넷: 모든 층을 지나는 좁고 완결된 길, 혼자 시연·검증 가능, 새 컨텍스트 창 하나 크기, 사전 리팩터링 먼저. [[#참고문헌 5|5)]]
- 승인 질문 셋: 쪼갠 크기, 막는 관계, 합치거나 나눌 티켓. 승인 전에는 아무것도 올리지 않는다. [[#참고문헌 9|9)]]
- 로컬은 `.scratch/<기능>/issues/<NN>-<slug>.md`에 막는 티켓부터 번호, 원격은 막는 티켓부터 올리고 트래커의 막는 관계 링크와 하위 이슈를 쓴다. 부모 이슈는 건드리지 않는다. [[#참고문헌 10|10)]]
- 넓은 리팩터링(기계적 변경 하나, 코드베이스 전체에 퍼지는 영향, green으로 들어갈 슬라이스 없음)은 확장 → 묶음별 이전 → 축소. [[#참고문헌 11|11)]] 연관 개념: Sato의 병렬 변경(Pocock이 참고했다는 뜻은 아님). [[#참고문헌 12|12)]]

## 복습 질문

동료가 “장바구니에 쿠폰 적용하기”를 /to-tickets로 나눴더니 ‘쿠폰 테이블 스키마’, ‘쿠폰 적용 API’, ‘장바구니 화면의 쿠폰 입력란’ 세 티켓이 나왔고, 동료는 그대로 승인하자고 합니다. 승인 전에 무엇을 확인하고 무엇을 요청할지, 근거가 되는 원문 구절과 함께 설명하기. [수업의 복습 질문](../lessons/0021-mattpocock-spec-and-tickets.html#recall)

예시 답의 요지: 승인 전에는 아무것도 트래커에 올라가지 않으니, 티켓마다 “이게 끝나면 무엇을 시연할 수 있나?”를 묻고 목록에 적힌 “끝나면 작동하는 동작”을 확인한다(원문이 요구한 행동). 제목만 보면 층별로 자른 것 같으니 시연할 동작이 없으면 모든 층을 지나는 좁은 티켓으로 다시 나눠 달라고 요청한다(내 추론). 근거는 “모든 층을 지나는 좁지만 완결된 길”과 “끝낸 슬라이스는 그것만으로 시연하거나 검증할 수 있다”는 규칙이다.

## 판단 근거

- 원문이 밝힌 이유: 컨텍스트 창이 끝나니 결정을 남긴다. [[#참고문헌 2|2)]] 층별로 자른 26개 티켓이 재작업을 불렀다. [[#참고문헌 13|13)]]
- 원문이 밝힌 비용: 명세의 `ready-for-agent` 라벨 때문에 AFK 에이전트가 명세 전체를 만들려 한다(to-spec에서 가장 많이 보고). [[#참고문헌 14|14)]] 너무 잘게 쪼개기(to-tickets에서 가장 많이 보고). 모델이 가장 작은 단위로 나누면서 의미 있는 묶음을 놓친다. [[#참고문헌 6|6)]]
- 판단 단계에서 다룰 질문: 티켓을 잘게 나누는 비용이 나눠서 얻는 이득보다 커지는 때는 언제인가? 내 작업에서 “세션 하나에 들어가는가”는 무엇으로 판단하는가?
- 해석: 테스트 경계는 코드를 본 뒤에야 제안할 수 있어 질문 세션에서 정하지 못했을 가능성이 가장 크다. 그래서 이것만 확인받는 것으로 읽었다.
- 용어: 저장소 용어집은 ticket 대신 Issue를 쓰라고 하지만 to-tickets는 ticket을 쓴다. 이 수집본에서 그 어긋남을 정리한 기록은 찾지 못했다. [[#참고문헌 15|15)]]

## 원본 경로

- `skills/engineering/to-spec/SKILL.md`, `skills/engineering/to-tickets/SKILL.md`
- `docs/engineering/to-spec.md`, `docs/engineering/to-tickets.md`
- `GLOSSARY.md`, `CHANGELOG.md`, `.out-of-scope/mainstream-issue-trackers-only.md`, `skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md`, `issue-tracker-github.md`

## 참고문헌

### 참고문헌 1

**to-spec은 묻지 않고 이미 아는 내용으로 명세를 쓴다** · “This skill takes the current conversation context and codebase understanding and produces a spec. Do NOT interview the user; just synthesize what you already know.” · 이 스킬은 지금 대화의 맥락과 코드에 대한 이해를 받아 명세를 만든다. 사용자를 인터뷰하지 마라. 이미 아는 내용을 모아 정리하기만 하라.  
7번째 줄 전체. 3번째 줄 설명도 “no interview, just synthesis of what you've already discussed”(인터뷰 없이 이미 나눈 이야기를 정리하기만)라고 적는다. [skills/engineering/to-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec/SKILL.md#L1-L7)

### 참고문헌 2

**명세는 결정의 기록** · “When you reach for it, the deciding is already done.” · 이 스킬을 꺼낼 때는 이미 결정이 끝나 있다. (5번째 줄의 둘째 문장)  
“If the spec states something you never said, that is a defect.” · 명세에 당신이 말한 적 없는 내용이 있다면 그것은 결함이다. (28번째 줄의 마지막 문장)  
5번째 줄의 마지막 두 문장은 명세가 이미 내린 결정을 기록하며 새 결정을 내리는 자리가 아니라고, 26번째 줄은 컨텍스트 창이 끝나기 때문에 명세가 있고 질문 세션에서 정한 해법의 모양, 따져 본 선택, 일부러 거절한 것을 남긴다고 적는다. [docs/engineering/to-spec.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-spec.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-spec.md#L5-L28)

### 참고문헌 3

**테스트 경계를 먼저 그린다** · “Sketch out the seams at which you're going to test the feature. Existing seams should be preferred to new ones. Use the highest seam possible. If new seams are needed, propose them at the highest point you can. The fewer seams across the codebase, the better - the ideal number is one.” · 기능을 테스트할 경계를 그려라. 새 경계보다 이미 있는 경계를 써라. 가능한 한 가장 높은 경계를 써라. 새 경계가 필요하면 가능한 한 높은 곳에 제안하라. 경계는 적을수록 좋고, 이상적인 수는 하나다.  
15번째 줄 2단계 전체. 본문 인용은 그중 둘째·셋째·다섯째 문장이고 [...]는 넷째 문장을 줄인 자리다. 17번째 줄은 이 경계가 사용자의 기대와 맞는지 확인하라고, 13번째 줄 1단계는 코드를 살피고 용어집 어휘를 쓰며 건드리는 영역의 ADR을 따르라고 적는다. [skills/engineering/to-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec/SKILL.md#L13-L17)

### 참고문헌 4

**경계를 명세에서 정하는 이유** · “That is why you should take the seam conversation seriously here, and not leave it for implementation.” · 그래서 경계 이야기는 구현 때로 미루지 말고 여기서 진지하게 해야 한다.  
34번째 줄의 마지막 문장. 같은 줄 앞부분은 tdd가 미리 합의한 경계에서만 일하고 code-review가 변경을 명세에 비춰 보므로 아무도 합의하지 않은 경계는 리뷰의 지적으로 드러나며, 두 연결 모두 이 문서를 거친다고 적는다. 32번째 줄은 기존 경계와 가장 높은 경계를 고르고 이상적인 수는 하나라고 다시 적는다. [docs/engineering/to-spec.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-spec.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-spec.md#L30-L34)

### 참고문헌 5

**수직 슬라이스 규칙과 막는 관계** · “Each slice cuts a narrow but COMPLETE path through every layer (schema, API, UI, tests): vertical, NOT a horizontal slice of one layer” · 슬라이스마다 모든 층(스키마, API, 화면, 테스트)을 지나는 좁지만 완결된 길을 낸다. 수직이며, 한 층만 자른 수평 슬라이스가 아니다. (31번째 줄)  
규칙 네 줄은 31번째 줄부터 34번째 줄까지. 32번째 줄은 끝낸 슬라이스를 혼자 시연하거나 검증할 수 있다고, 33번째 줄은 새 컨텍스트 창 하나 크기라고, 34번째 줄은 사전 리팩터링을 먼저 하라고 적는다. 38번째 줄은 티켓마다 먼저 끝나야 할 티켓을 적고 막는 티켓이 없으면 바로 시작할 수 있다고 적는다. [skills/engineering/to-tickets/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-tickets/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-tickets/SKILL.md#L25-L38)

### 참고문헌 6

**너무 잘게 쪼개기와 층별 티켓** · “Over-decomposition is the most reported problem with this skill, and many users see it.” · 너무 잘게 쪼개기는 이 스킬에서 가장 많이 보고된 문제이고 많은 사용자가 겪는다. (59번째 줄의 첫 문장)  
“Catch it at the quiz step by asking one question per ticket: what can I demo when this is done? A ticket with no answer is a horizontal slice.” · 질문 단계에서 티켓마다 한 가지를 물어 잡아라. 이게 끝나면 무엇을 시연할 수 있나? 답이 없는 티켓은 수평 슬라이스다. (62번째 줄의 둘째·셋째 문장)  
58번째 줄은 세 줄짜리 변경에 티켓 열두 개가 나왔다는 질문, 59번째 줄 나머지는 모델이 가장 작은 단위를 기본으로 삼아 의미 있는 묶음을 잃는다고, 합치라고 하면 합치고 일 전체가 컨텍스트 창 하나에 들어가면 이 스킬이 필요 없다고 적는다. [docs/engineering/to-tickets.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-tickets.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-tickets.md#L58-L62)

### 참고문헌 7

**막는 관계는 티켓 안에 있다** · “The edges live in the ticket either way. The tracker only decides whether anything can act on them in parallel.” · 막는 관계는 어느 쪽이든 티켓 안에 있다. 트래커는 무언가가 그것을 보고 병렬로 움직일 수 있는지만 정한다.  
42번째 줄의 첫째·둘째 문장. 같은 줄 마지막 문장은 티켓을 처리하는 일(한 번에 한 세션이든 여럿이든)은 스킬이 아니라 사용자의 몫이라고 적는다. 트래커별 표는 37번째 줄부터 40번째 줄까지. [docs/engineering/to-tickets.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-tickets.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-tickets.md#L33-L42)

### 참고문헌 8

**명세 템플릿 전문** · “Do NOT include specific file paths or code snippets. They may end up being outdated very quickly.” · 구체적인 파일 경로나 코드 조각은 넣지 마라. 금방 낡을 수 있다. (55번째 줄)  
“Exception: if a prototype produced a snippet that encodes a decision more precisely than prose can (state machine, reducer, schema, type shape), inline it within the relevant decision and note briefly that it came from a prototype.” · 예외: 시제품이 만든 조각이 결정을 글보다 정확히 담는다면(상태 기계, 리듀서, 스키마, 타입 모양) 해당 결정 안에 넣고 시제품에서 왔다고 짧게 적어라. (57번째 줄의 첫 문장)  
템플릿은 21번째 줄부터 75번째 줄까지다. 일곱 절 제목은 23, 27, 31, 43, 59, 67, 71번째 줄, 사용자 이야기 형식과 예시는 35·38번째 줄, “아주 길게”는 33·41번째 줄, 구현 결정 일곱 항목은 47번째 줄부터 53번째 줄까지, 테스트 결정 세 항목은 63번째 줄부터 65번째 줄까지. [skills/engineering/to-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-spec/SKILL.md#L21-L75)

### 참고문헌 9

**사용자에게 확인받는 단계** · “Iterate until the user approves the breakdown.” · 사용자가 나눈 결과를 승인할 때까지 되풀이하라. (56번째 줄)  
44번째 줄부터 48번째 줄까지는 번호 목록에 티켓마다 제목, 막는 티켓, 끝나면 처음부터 끝까지 작동하는 동작을 보이라고, 50번째 줄부터 54번째 줄까지는 세 질문(크기, 막는 관계, 합치거나 나눌 티켓)을 적는다. [skills/engineering/to-tickets/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-tickets/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-tickets/SKILL.md#L42-L56)

### 참고문헌 10

**트래커에 올리기** · “the tickets are the same either way, only the shape of the blocking edges changes” · 티켓은 어느 쪽이든 같고 막는 관계의 모양만 달라진다 (60번째 줄의 둘째 문장 뒷부분)  
62번째 줄은 로컬 파일 규칙, 63번째 줄은 실제 트래커 규칙(막는 티켓부터 올리기, 플랫폼의 막는 관계 사용, 원래 이슈가 있으면 하위 이슈로, 따로 지시가 없으면 ready-for-agent), 65번째 줄은 frontier, 곧 막는 티켓이 모두 끝나 바로 시작할 수 있는 티켓부터 처리하라는 지시, 67번째 줄은 부모 이슈를 닫거나 고치지 말라는 지시다. [skills/engineering/to-tickets/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-tickets/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-tickets/SKILL.md#L58-L67)

### 참고문헌 11

**넓은 리팩터링은 확장–축소로** · “A **wide refactor** is one mechanical change (rename a column, retype a shared symbol) whose **blast radius** fans across the whole codebase, so a single edit breaks thousands of call sites at once and no vertical slice can land green.” · 넓은 리팩터링은 기계적인 변경 하나인데 영향 범위가 코드베이스 전체로 퍼져서, 한 번 고치면 호출 지점 수천 곳이 한꺼번에 깨지고 어떤 수직 슬라이스도 green으로 들어갈 수 없는 경우다.  
40번째 줄의 둘째 문장. 같은 줄의 셋째 문장부터 확장, 이전, 축소 순서와 묶음조차 green이 될 수 없을 때의 통합 브랜치와 통합·검증 티켓을 적는다. [skills/engineering/to-tickets/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/to-tickets/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/to-tickets/SKILL.md#L40)

### 참고문헌 12

**Danilo Sato, “Parallel Change” (2014년 5월 13일)** · “Parallel change, also known as expand and contract, is a pattern to implement backward-incompatible changes to an interface in a safe manner, by breaking the change into three distinct phases: expand, migrate, and contract.” · 병렬 변경은 확장과 축소라고도 하며, 변경을 확장, 이전, 축소라는 뚜렷한 세 단계로 나눠 인터페이스의 하위 호환되지 않는 변경을 안전하게 구현하는 패턴이다.  
“In the expand phase you augment the interface to support both the old and the new versions.” · 확장 단계에서는 인터페이스가 옛 버전과 새 버전을 모두 받게 늘린다.  
“This pattern is particularly useful when practicing ContinuousDelivery because it allows your code to be released in any of these three phases.” · 이 패턴은 세 단계 어디에서든 코드를 내보낼 수 있게 해 주므로 지속적 배포를 할 때 특히 쓸모 있다.  
“Even when you have control over all usages of the interface, following this pattern is still useful because it prevents you from spreading breakage across the entire codebase all at once.” · 인터페이스의 사용처를 모두 직접 고칠 수 있을 때도 이 패턴은 쓸모 있다. 코드베이스 전체에 깨짐을 한꺼번에 퍼뜨리지 않게 막아 주기 때문이다. [martinfowler.com/bliki/ParallelChange.html](https://martinfowler.com/bliki/ParallelChange.html) · 2026-12-13 열람

### 참고문헌 13

**층이 아니라 추적탄** · “One team ran a 26-ticket stack sliced by layer (corpus, producer, aggregator, selector) and got roughly twenty agent runs per closed ticket, about three quarters of them rework.” · 한 팀은 층별로(코퍼스, 생산자, 집계기, 선택기) 자른 티켓 26개를 처리해 닫힌 티켓 하나에 에이전트 실행이 대략 스무 번 들었고 그중 4분의 3쯤이 재작업이었다. (29번째 줄의 둘째 문장)  
“Nothing reaches the tracker until you approve, and that quiz is the place to push back.” · 당신이 승인할 때까지 아무것도 트래커에 가지 않는다. 그 질문 단계가 반박할 자리다. (31번째 줄의 마지막 문장)  
27번째 줄은 수평 슬라이스와 수직 슬라이스의 차이를, 29번째 줄의 마지막 문장은 그 팀의 사후 분석이 모든 실패 유형을 구현이 아니라 수평 분할로 거슬러 올라갔다고 적는다. [docs/engineering/to-tickets.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-tickets.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-tickets.md#L25-L31)

### 참고문헌 14

**명세의 ready-for-agent 라벨 문제** · “This is the most-reported problem with the skill.” · 이것이 이 스킬에서 가장 많이 보고된 문제다.  
42번째 줄의 다섯째 문장. 같은 줄 앞부분은 라벨이 더 분류할 필요가 없다는 뜻이며 작업 지시가 아니라 입력을 표시한다고, AFK 에이전트는 그 차이를 보지 못해 티켓 대신 명세 전체를 한 번에 만들려 한다고, 마지막 문장은 AFK 에이전트 지시에서 부모 명세를 빼거나 /to-tickets 뒤에 라벨을 떼라고 적는다. 라벨의 뜻은 docs/agents/triage-labels.md 9번째 줄(“Fully specified, ready for an AFK agent”, 완전히 명세되어 AFK 에이전트가 맡을 수 있음). [docs/engineering/to-spec.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/to-spec.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/to-spec.md#L41-L42)

### 참고문헌 15

**저장소 용어집의 Issue** · “A single tracked unit of work inside an **Issue tracker**: a bug, task, spec, or slice produced by `to-tickets`.” · 이슈 트래커 안에서 추적하는 작업 단위 하나. 버그, 할 일, 명세, 또는 to-tickets가 만든 슬라이스. (12번째 줄)  
“_Avoid_: ticket (use only when quoting external systems that call them tickets, or for a **Decision ticket**, see below)” · 피할 말: ticket(그렇게 부르는 바깥 시스템을 인용할 때나 Decision ticket에만 쓴다) (13번째 줄)  
16번째 줄은 Decision ticket을 설명하며 decision이라는 수식어가 구현 티켓(implementation ticket)과 구별해 준다고 적는다. [GLOSSARY.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/GLOSSARY.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/GLOSSARY.md#L11-L16)

