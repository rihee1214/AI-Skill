# 11장 · 에이전트를 위한 글쓰기와 배우기: 문서를 읽는 쪽은 에이전트, 기억하는 쪽은 폴더

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

writing-for-agents는 스킬, CLAUDE.md, 포인터로 닿는 문서 모두에 같은 기준을 댑니다. 에이전트가 자료를 여는지는 컨텍스트 포인터의 문구가 정합니다. 늘 올라가는 글은 컨텍스트 부담을, 포인터 없는 자료는 사람의 인지 부담을 냅니다. 모든 갈래에 필요한 것만 본문에 두고 일부 갈래의 것은 포인터 뒤로 보내며 모델의 기본 행동을 바꾸지 않는 문장은 통째로 지웁니다. retro는 이 기준을 잣대로 쓰므로 보고만 하는 날에도 첫 단계에서 불러옵니다. teach는 대화가 끝나도 이어 가르치려고 미션, 자료, 학습 기록, 수업, 참고 문서, 부품, 메모를 폴더에 남기고 유창성 대신 저장 강도를 목표로 삼습니다. 이 작업공간은 teach 원본을 그대로 쓰면서 AGENTS.md 포인터와 NOTES.md 규칙으로 분량, 연습 방식, 한국어 문장을 조정했습니다.

## 기억할 원문

**에이전트가 그 자료를 언제, 얼마나 꾸준히 열어 보는지는 포인터가 가리키는 대상이 아니라 포인터의 문구가 정한다.** [[#참고문헌 1|1)]]

스킬의 description과 AGENTS.md의 한 줄은 같은 물건입니다. 꼭 읽혀야 할 자료가 안 읽히면 먼저 문구를 다듬고 안 될 때만 본문에 옮깁니다.

**어떤 문서가 있는지 기억하는 목록은 사람이다.** [[#참고문헌 1|1)]]

인지 부담은 줄일 대상이 아니라 사람이 주도권을 갖는 값입니다. 호출 방식(모델 호출·사용자 호출)도 두 부담 사이의 거래입니다. [[#참고문헌 2|2)]]

**모든 갈래가 필요로 하는 것은 본문에 두고, 일부 갈래만 닿는 것은 포인터 뒤로 보내라.** [[#참고문헌 1|1)]]

스킬 전용 내용을 SKILL-MECHANICS.md로 뺀 writing-for-agents 자신이 예입니다. 실패 양상은 늘어짐(sprawl)입니다.

**모델이 이미 기본으로 따르는 지시는 아무 말도 하지 않으면서 부담만 낸다.** [[#참고문헌 1|1)]]

지웠을 때 행동이 달라지는지 묻고 아니면 문장을 통째로 지웁니다. 판정은 모델에 따라 다르니 돌려 보고 정합니다.

**필요할 때만 불러오면 효과 없는 지시와 스킬 후보를 잴 잣대 없이 판단하게 된다.** [[#참고문헌 3|3)]]

retro는 보고만 하는 날에도 writing-for-agents를 잣대로 쓰므로 첫 단계에서 불러옵니다.

**이것은 상태를 지니는 요청이다.** [[#참고문헌 4|4)]]

과정의 상태는 대화가 아니라 폴더에 있습니다. 새 세션에서 "다음 수업"이라고 해도 이어집니다. [[#참고문헌 6|6)]]

**유창성은 다 익혔다는 착각을 줄 수 있다. 진짜 목표는 저장 강도다.** [[#참고문헌 4|4)]]

떠올리기, 간격 두기, 섞기로 오래 남게 합니다. 지식 단계에서 어려움은 적이고 기술 단계에서만 도구입니다.

**다룬 것은 배운 것이 아니다. 증거를 기다려라.** [[#참고문헌 5|5)]]

학습 기록에는 다음 수업을 바꾸는 증거만 남기고 다룬 내용은 적지 않습니다.

## 배운 개념

- 컨텍스트 포인터: 창에 늘 들어 있으면서 창 밖 자료의 이름과 열 조건을 적은 줄. 규칙은 핵심 낱말을 앞에, 갈래마다 계기 하나, 본문이 말하는 소개는 빼기. [[#참고문헌 1|1)]]
- 정보 계층: 파일 안 단계, 파일 안 참고 자료, 포인터 뒤 참고 자료의 세 층. [[#참고문헌 1|1)]]
- 가지치기: 한 뜻은 한곳에, 환경이 말해 주는 것은 옮겨 적지 않기, 낡은 문장 걷어 내기, 효과 없는 지시 지우기. [[#참고문헌 1|1)]]
- teach의 일곱 자리: MISSION.md(왜), RESOURCES.md(믿을 자료), learning-records/(알게 된 것), lessons/(수업), reference/(요약표·용어집), assets/(공용 부품), NOTES.md(수업 취향). [[#참고문헌 4|4)]]
- 저장 강도와 유창성: 오래 남는 힘과 지금 쉽게 떠오르는 정도. 목표는 앞의 것. [[#참고문헌 4|4)]]

## 판단 근거: 이 작업공간의 조정

| | teach 원문 | 이 작업공간 |
| --- | --- | --- |
| NOTES.md로 가는 연결 | 수업을 설계할 때 다시 본다 | AGENTS.md 한 줄이 `$teach`로 시작해 갈래 셋을 들고 NOTES.md를 가리킨다(컨텍스트 포인터) [[#참고문헌 7\|7)]] |
| 수업 분량 | 짧게, 아주 빨리 끝나게 | 핵심 읽기 약 5,000자와 접어 둔 심화 읽기 [[#참고문헌 8\|8)]] |
| 연습 방식 | 즉각 피드백, 보기 길이를 맞춘 퀴즈 | 복습 질문 하나(두세 갈래)와 접어 둔 예시 답 [[#참고문헌 8\|8)]] |
| 한국어 문장 | 언급 없음 | 번역투·압축체 금지와 검사 도구 [[#참고문헌 8\|8)]] |

**해석** 세 조정은 사용자 취향을 NOTES.md에 적으라는 teach의 지시 안에서 일어났습니다. 연습 방식은 원리(떠올리기)를 남기고 형태를 바꿨습니다.

## 배경지식과 비용

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. teach 원문은 자료를 인용하지 않습니다.

- Bjork 부부는 조건 바꾸기, 섞기, 간격 두기, 시험 보기를 바람직한 어려움으로 들고 배경지식이 없으면 바람직하지 않은 어려움이 된다고 합니다. 저장 강도와 인출 강도를 나눕니다. [[#참고문헌 9|9)]]
- Roediger와 Karpicke의 실험에서 5분 뒤에는 다시 읽기가, 2일·1주 뒤에는 떠올려 쓰는 시험이 앞섰습니다. [[#참고문헌 10|10)]]
- **원문** writing-for-agents에는 자동 평가가 없고 손으로 돌려 봐야 합니다. teach에는 수준 평가 단계와 복습 일정이 없고 퀴즈 정답 위치 문제는 지시문으로 고쳐지지 않았으며 지어낸 내용을 가르친 사례가 있어 1차 자료 확인이 필요합니다. [[#참고문헌 6|6)]] [[#참고문헌 11|11)]]
- **해석** NOTES.md는 피드백마다 규칙이 늘어 늘어짐과 낡은 문장이 쌓이기 쉽습니다. 자유 서술 질문은 즉각 피드백을 약하게 했을 수 있습니다.
- 판단 단계에서 다룰 질문: NOTES.md의 효과 없는 지시는 어떻게 가려낼까? 퀴즈를 자유 서술 질문으로 바꾼 조정은 무엇을 얻고 잃었을까?

관련 자료: [수업](../lessons/0028-mattpocock-writing-and-teaching.html) · [복습 노트](../reference/0028-mattpocock-writing-and-teaching.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html)

## 참고문헌

### 참고문헌 1

**writing-for-agents/SKILL.md** · "The pointer's _wording_, not its target, decides when the agent reaches the material, and how reliably." · 포인터의 문구가 정한다. (12번째 줄 셋째 문장) · "The human is the index." (25번째 줄 둘째 문장) · "inline what every branch needs, and push behind a pointer what only some branches reach." (39번째 줄 셋째 문장의 쌍점 뒤) · "an instruction the model already obeys by default pays load to say nothing." (81번째 줄 첫 문장의 쌍점 뒤)  
세 규칙 16번째 줄부터 18번째 줄까지, 세 층 33번째 줄부터 35번째 줄까지, 늘어짐 43번째 줄, 가지치기 78번째 줄부터 81번째 줄까지. [skills/productivity/writing-for-agents/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/writing-for-agents/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/writing-for-agents/SKILL.md#L10-L81)

### 참고문헌 2

**SKILL-MECHANICS.md** · "Pick model-invocation only when the agent must reach the skill on its own, or another skill must." · 에이전트나 다른 스킬이 스스로 닿아야 할 때만 모델 호출을 골라라.  
12번째 줄 첫 문장. 모델 호출 9번째 줄, 사용자 호출 10번째 줄. [writing-for-agents/SKILL-MECHANICS.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/writing-for-agents/SKILL-MECHANICS.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/writing-for-agents/SKILL-MECHANICS.md#L5-L14)

### 참고문헌 3

**retro와 범위 밖 기록** · "Load it lazily and the No-ops and Skills candidates get judged with no yardstick." · 필요할 때만 불러오면 잣대 없이 판단하게 된다.  
범위 밖 기록 7번째 줄 넷째 문장. retro/SKILL.md 11번째 줄(1단계), 효과 없는 지시 범주 22번째 줄. [.out-of-scope/lazy-load-writing-for-agents.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/lazy-load-writing-for-agents.md) · [skills/engineering/retro/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/retro/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/lazy-load-writing-for-agents.md#L7)

### 참고문헌 4

**teach/SKILL.md** · "This is a stateful request - they intend to learn the topic over multiple sessions." (8번째 줄 둘째 문장) · "Fluency can give the user an illusory sense of mastery, but storage strength is the real goal." (41번째 줄 첫 문장)  
일곱 자리 14번째 줄부터 20번째 줄까지, 세 방법 43번째 줄부터 45번째 줄까지. [skills/productivity/teach/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/teach/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/teach/SKILL.md#L8-L45)

### 참고문헌 5

**LEARNING-RECORD-FORMAT.md** · "Material that was merely covered. Coverage is not learning. Wait for evidence." · 다루기만 한 내용. 다룬 것은 배운 것이 아니다. 증거를 기다려라.  
40번째 줄. [teach/LEARNING-RECORD-FORMAT.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/teach/LEARNING-RECORD-FORMAT.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/teach/LEARNING-RECORD-FORMAT.md#L40)

### 참고문헌 6

**teach 문서 페이지** · "The course state lives in the folder, not in the conversation." · 과정의 상태는 대화가 아니라 폴더에 있다.  
62번째 줄 셋째 문장. 지어낸 수순 65번째 줄, 정답 위치 68번째 줄, 수준 평가 없음 71번째 줄, 복습 일정 74번째 줄. [docs/productivity/teach.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/teach.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/teach.md#L62-L74)

### 참고문헌 7

**이 작업공간의 AGENTS.md** · 3번째 줄. CLAUDE.md는 `@AGENTS.md` 한 줄. [AGENTS.md](../AGENTS.md)

### 참고문헌 8

**이 작업공간의 NOTES.md** · 학습자 피드백 두 절 3번째 줄부터 32번째 줄까지, 핵심·심화 분리 98번째 줄, 복습 질문 102번째 줄. teach 원문의 수업 분량은 SKILL.md 53번째 줄, 퀴즈는 110번째 줄. [NOTES.md](../NOTES.md)

### 참고문헌 9

**배경지식: 바람직한 어려움** · "If, however, the learner does not have the background knowledge or skills to respond to them successfully, they become undesirable difficulties." · 배경지식이나 기술이 없으면 바람직하지 않은 어려움이 된다.  
Elizabeth L. Bjork, Robert A. Bjork, "Introducing Desirable Difficulties Into Practice and Instruction: Obstacles and Opportunities," _In Their Own Words_, Society for the Teaching of Psychology, 2023. 2026-12-13 확인. [PDF](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-introducing-desirable-difficulties-into-practice-and-instruction-bjork-and-bjork.pdf)

### 참고문헌 10

**배경지식: 시험 효과** · "Testing is a powerful means of improving learning, not just assessing it." · 시험은 학습을 재는 데 그치지 않고 늘린다.  
Henry L. Roediger III, Jeffrey D. Karpicke, "Test-Enhanced Learning," _Psychological Science_ 17(3), 249–255, 2006. 초록의 마지막 문장. [DOI 10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x)

### 참고문헌 11

**writing-for-agents 문서 페이지** · 자동 평가 없음 47번째 줄. [docs/productivity/writing-for-agents.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/writing-for-agents.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/writing-for-agents.md#L47)
