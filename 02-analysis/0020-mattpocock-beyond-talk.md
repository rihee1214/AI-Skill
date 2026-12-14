# 3장 · 대화로 풀리지 않는 질문: 코드, 1차 자료, 다른 사람

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [0020-mattpocock-beyond-talk](../lessons/0020-mattpocock-beyond-talk.html) · 복습: [HTML](../reference/0020-mattpocock-beyond-talk.html)

## 이 장에서 기억할 판단

1. 대화로 답을 찾을 수 없는 질문을 계속 붙들고 있으면 세션만 길어지므로 Pocock은 답이 있는 곳에 따라 prototype·research·to-questionnaire를 나눠 두었고 에이전트는 같은 질문을 되묻는 대신 알맞은 스킬에 질문을 넘깁니다.
2. 시제품을 지우면 다음 세션에는 글로 요약한 내용만 남아 설득력이 떨어지므로 Pocock은 “버린다”는 원칙을 코드 작성 방식에만 적용해 에이전트가 답은 main에 반영하되 시제품은 병합하지 않는 브랜치에 남기게 했습니다.
3. 요약 글에만 의존한 조사 결과는 믿기 어려워 Pocock은 research에 주장마다 원자료를 확인하라고 적었고 에이전트는 백그라운드에서 1차 자료를 읽고 각 주장에 출처를 달아 파일로 남깁니다.

## 한 문단 요약

대화만으로 풀리지 않는 질문은 어디서 답을 찾을 수 있는지에 따라 나눕니다. 직접 봐야 답이 나오면 prototype이 질문 하나에 답할 임시 코드를 만듭니다. 답은 main에 반영하고 시제품은 병합하지 않는 `prototype/<이름>` 브랜치에 남깁니다. ask-matt는 이 우회로를 handoff → prototype → handoff로 주 흐름 2단계에 둡니다. 작업 폴더 밖에서 사실을 확인해야 하면 research가 백그라운드 에이전트에게 1차 자료를 읽게 하고 출처를 밝힌 Markdown 파일 하나를 남깁니다. 출처는 모델이 고르니 링크를 직접 따라가 확인합니다. 특정인이 답을 안다면 to-questionnaire가 주제는 묻지 않고 누구에게 보내고 무엇을 돌려받을지만 물은 뒤 설문지 파일을 작성합니다. 결정은 원래 대화로 돌아와서 내립니다.

## 기억할 원문

**실행해 봐야 답이 나오는 질문(상태, 업무 로직, 눈으로 봐야 하는 화면)이 있으면 시제품을 거쳐 가라. 나갈 때와 돌아올 때 모두 /handoff로 잇는다.** [[#참고문헌 1|1)]]

prototype만 주 흐름 안의 갈림길에 둡니다. 시제품 세션의 맥락은 원래 대화에 들이지 않고 답만 handoff로 가져옵니다.

**“버린다”는 코드를 쓰는 방식에 대한 제약이지, 코드를 없애겠다는 약속이 아니다.** [[#참고문헌 2|2)]]

“버린다”는 테스트·추상화 없이 빨리 쓴다는 뜻입니다. 시제품은 지우지 않고 main 밖 브랜치에 증거로 남기고, 구현 이슈가 그 브랜치를 가리킵니다.

**주장마다 그 주장의 주인인 자료까지 따라가라.** [[#참고문헌 3|3)]]

research가 믿는 출처는 공식 문서, 소스 코드, 명세, 제공자 API입니다. 다만 고르는 것은 모델이고 걸러 내는 장치가 없으니 링크 두세 개를 직접 따라가 봅니다. [[#참고문헌 4|4)]]

**주제가 아니라 보내는 일을 두고 질문하라.** [[#참고문헌 5|5)]]

주제를 모르니까 다른 사람에게 묻는 것입니다. 그래서 사용자가 언제나 답할 수 있는 두 가지, 받는 사람과 돌려받을 것만 묻습니다.

## 세 스킬 한눈에

| | prototype | research | to-questionnaire |
| --- | --- | --- | --- |
| 답의 출처 | 실행해 보는 코드 | 1차 자료 | 다른 한 사람 |
| 부르는 쪽 | 사용자나 모델 | 사용자나 모델(백그라운드 에이전트) | 사용자만 |
| 남기는 것 | main의 결정과 답 기록, main 밖 브랜치의 시제품 | 출처 달린 Markdown 파일 하나 | 현재 폴더의 `to-questionnaire-<slug>.md` |
| 치우는 때 | 지우지 않음. main에 병합하지 않음 | 스킬은 정하지 않음. 문서는 끝나면 보관하거나 지우는 관행을 전함 [[#참고문헌 6\|6)]] | 원문에 없음 |
| 제동 장치 | 설계가 이미 정해졌으면 /implement. 하루 넘게 만들면 질문을 나눔 | 멈출 기준 없음, 중첩 버그 #530. 좁은 질문으로 범위를 정함 | 받는 사람 한 명, 갈래형 질문 없음, 전달은 사용자가 함 |

## 복습 질문

동료가 결제 재시도 기능을 그릴링하다 “외부 결제사 API는 같은 요청을 두 번 받으면 중복 청구를 막아 주나?”에서 막혔고, /prototype으로 만들어 보자고 합니다. 어느 스킬로 보내야 하고 prototype은 왜 맞지 않는지, 근거가 되는 원문 구절과 함께 설명하기. [수업의 복습 질문](../lessons/0020-mattpocock-beyond-talk.html#recall)

예시 답의 요지: 답이 결제사가 이미 정해 둔 외부 사실에 있으니 research로 보낸다(원문이 요구한 행동). 시제품이 보여 주는 것은 내가 짐작해 만든 모델이라 결제사의 실제 동작을 알려 주지 못한다(내 추론). 결과 파일을 쓰기 전에 출처 링크 두세 개가 결제사 공식 문서에 닿는지 확인한다.

## 판단의 근거

- 원문: 시제품을 지우지 않게 바꾼 이유는 다음 세션에서 일을 이어받는 사람이 무엇을 보고 일하느냐였습니다. 글로 쓴 요약은 시제품을 설득력 있게 만든 것을 잃습니다. [[#참고문헌 2|2)]]
- 원문: research의 하위 에이전트 중첩은 스킬이 아니라 하네스가 막아야 한다고 범위 밖으로 정해 두었습니다. [[#참고문헌 4|4)]]
- 해석: pstack의 Prototype 플레이북에서는 에이전트가 스스로 실행해 보고 시안을 버립니다. Pocock은 개발자가 아닌 사람이 눌러 보게 하고 증거를 남깁니다.

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**ask-matt의 2단계 갈림길** · “If a question needs a runnable answer (state, business logic, a UI you have to see), detour through a prototype, bridged by /handoff in both directions” · 20번째 줄의 둘째 문장 앞부분(굵은 표기는 줄임). 21~23번째 줄이 handoff → prototype → handoff 세 단계. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L20-L23)

### 참고문헌 2

**버린다의 뜻과 바꾼 이유** · “Throwaway is a constraint on how the code is written, not a promise to destroy it.” · 5번째 줄의 첫 문장, 28·30번째 줄(답과 시제품이 가는 곳), 35번째 줄(예전에는 지웠다). SKILL.md 26번째 줄이 같은 규칙. [docs/engineering/prototype.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/prototype.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/prototype.md#L5-L35)

### 참고문헌 3

**research의 세 단계** · “Follow every claim back to the source that owns it.” · 10번째 줄의 마지막 문장. 6번째 줄이 백그라운드 에이전트와 새 컨텍스트 창. [skills/engineering/research/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/research/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/research/SKILL.md#L1-L12)

### 참고문헌 4

**출처는 모델이 고른다, 중첩 버그** · “The model does.” · research 문서 45번째 줄, 35번째 줄(issue #530). 범위 밖 결정은 .out-of-scope/subagent-recursion.md 7번째 줄. [docs/engineering/research.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/research.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/research.md#L33-L45) · [범위 밖 기록 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/subagent-recursion.md#L7)

### 참고문헌 5

**to-questionnaire의 핵심 지시** · “Grill the send, not the subject.” · 9번째 줄의 첫 문장. 12·14·16번째 줄이 세 단계. [skills/productivity/to-questionnaire/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/to-questionnaire/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/to-questionnaire/SKILL.md#L7-L16)

### 참고문헌 6

**research 파일의 처리** · “ADRs yes. Everything else archive or delete after done.” · ADR은 남긴다. 나머지는 끝나면 보관하거나 지운다. (41번째 줄, 문서가 옮긴 Discord 토론의 말) [docs/engineering/research.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/research.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/research.md#L39-L41)
