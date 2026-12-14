# 11장 · 에이전트를 위한 글쓰기와 배우기: 문서를 읽는 쪽은 에이전트, 기억하는 쪽은 폴더

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

writing-for-agents는 스킬, AGENTS.md·CLAUDE.md, 포인터로 여는 문서 모두에 같은 기준을 적용합니다. 에이전트가 자료를 열어 볼지는 컨텍스트 포인터를 어떻게 쓰느냐에 달려 있습니다. 글을 늘 대화창에 넣어 두면 컨텍스트를 그만큼 차지하고 자료에 포인터가 없으면 사람이 그 위치를 기억해야 합니다. 모든 갈래에 필요한 것만 본문에 두고 일부 갈래에서만 쓰는 것은 별도 파일로 빼서 포인터로 가리키며 모델의 기본 행동을 바꾸지 않는 문장은 통째로 지웁니다. retro는 이 기준을 적용하므로 보고만 하는 날에도 첫 단계에서 writing-for-agents를 불러옵니다. teach는 사용자 호출 스킬입니다. 대화가 끝나도 수업을 이어 가려고 미션·자료·학습 기록·수업·참고 문서·부품·메모를 폴더에 남깁니다. 목표는 배운 내용을 당장 유창하게 말하는 것보다 기억에 오래 남기는 것(저장 강도)입니다. 이 작업공간은 teach 원본을 그대로 쓰면서 AGENTS.md 포인터와 NOTES.md 규칙을 더했습니다.

이해 단계의 마지막 장입니다. [전체 목차의 과정 수료 기준](../reference/mattpocock-course.html#completion)에 따라, 스킬마다 Pocock이 겪은 문제, 그래서 쓴 지시, 달라지는 에이전트 행동, 그 비용과 한계를 자기 말로 설명할 수 있는지 점검해 보세요.

## 이 장에서 기억할 판단

1. 에이전트가 꼭 읽어야 할 문서를 어떤 실행에서는 읽고 어떤 실행에서는 건너뛰자 writing-for-agents는 포인터의 문구부터 다듬으라고 했고 에이전트는 요청이 포인터에 적힌 조건에 맞을 때 그 문서를 더 일관되게 엽니다. [[#참고문헌 1|1)]]
2. 문서가 길어지고 모델이 원래 하는 일까지 지시하는 문장이 쌓이자 writing-for-agents는 모든 경우에 필요한 것만 본문에 두고 없어도 행동이 달라지지 않는 문장은 지우도록 해 에이전트가 짧은 본문을 읽고 나머지 자료는 필요할 때만 열도록 했습니다. [[#참고문헌 1|1)]]
3. 세션이 끝나면 대화가 사라져 수업이 끊기는 문제를 막으려고 teach는 미션·학습 기록·수업을 폴더의 파일로 남기게 했고 새 세션의 에이전트는 지난 대화 대신 그 파일을 읽고 다음 수업을 고릅니다. [[#참고문헌 4|4)]] [[#참고문헌 6|6)]]

## 기억할 원문

**에이전트가 그 자료를 언제, 얼마나 꾸준히 열어 보는지는 포인터가 가리키는 대상이 아니라 포인터의 문구가 정한다.** [[#참고문헌 1|1)]]

스킬의 description과 AGENTS.md의 한 줄은 같은 종류, 곧 컨텍스트 포인터입니다. 꼭 필요한 자료가 흐릿한 문구 뒤에 있으면 실행마다 결과가 달라지니, 먼저 문구를 다듬고 안 될 때만 본문에 옮깁니다.

**어떤 문서가 있는지 기억하는 일은 사람이 맡는다.** [[#참고문헌 1|1)]]

그 인지 부담은 무조건 줄일 대상이 아니라 사람이 주도권을 쥐는 대가입니다. 호출 방식(모델 호출 스킬·사용자 호출 스킬)도 두 부담의 맞바꿈입니다. [[#참고문헌 2|2)]]

**모든 갈래에 필요한 것은 본문에 두고, 일부 갈래에서만 쓰는 것은 별도 파일로 빼서 포인터로 가리켜라.** [[#참고문헌 1|1)]]

스킬 전용 내용을 SKILL-MECHANICS.md로 뺀 writing-for-agents 자신이 예입니다. 실패 양상은 문서가 너무 길어지는 늘어짐(sprawl)입니다.

**모델이 이미 기본으로 따르는 지시는 아무 말도 하지 않으면서 부담만 늘린다.** [[#참고문헌 1|1)]]

지웠을 때 행동이 달라지는지 묻고, 그대로면 문장을 통째로 지웁니다. 답은 모델에 따라 갈리니 판단이 다르면 문서를 실제로 실행해 보고 정합니다.

**필요할 때만 불러오면 효과 없는 지시와 스킬 후보를 잣대 없이 판단하게 된다.** [[#참고문헌 3|3)]]

retro는 보고만 하는 날에도 writing-for-agents를 잣대로 쓰니 첫 단계에서 불러옵니다.

**이것은 상태를 지니는 요청이다.** [[#참고문헌 4|4)]]

과정의 상태는 대화가 아니라 폴더에 있습니다. 문서 페이지가 드는 흔한 방식은 새 세션에서 `/teach next lesson for <topic>`이라고 입력하는 것이고, teach는 사용자가 불러야 실행됩니다. [[#참고문헌 6|6)]]

**유창성은 다 익혔다는 착각을 줄 수 있다. 진짜 목표는 저장 강도다.** [[#참고문헌 4|4)]]

떠올리기, 간격 두기, 섞기로 오래 남게 합니다. 지식을 받아들일 때 어려움은 피할 것이고, 기술을 익힐 때만 도구입니다.

**다룬 것은 배운 것이 아니다. 증거를 기다려라.** [[#참고문헌 5|5)]]

학습 기록에는 학습자가 해냈다는 증거가 나온 것만 남기고, 다루기만 한 내용은 적지 않습니다.

## 배운 개념

- 컨텍스트 포인터: 창에 늘 들어 있으면서 창 밖 자료의 이름과 열 조건을 적은 줄. 규칙은 셋입니다. 핵심 낱말을 앞에 두기, 갈래마다 조건 하나, 본문이 하는 자기소개는 빼기. [[#참고문헌 1|1)]]
- 정보 계층: 파일 안 단계, 파일 안 참고 자료, 포인터 뒤 참고 자료의 세 층. [[#참고문헌 1|1)]]
- 가지치기: 한 뜻은 한곳에, 환경이 알려 주는 것은 옮겨 적지 않기, 낡은 문장 걷어 내기, 효과 없는 지시 지우기. [[#참고문헌 1|1)]]
- teach의 일곱 파일: MISSION.md(왜), RESOURCES.md(믿을 자료), learning-records/(알게 된 것), lessons/(수업), reference/(요약표·용어집), assets/(공용 부품), NOTES.md(수업 취향). [[#참고문헌 4|4)]]
- 저장 강도와 유창성: 오래 남는 힘과 지금 쉽게 떠오르는 정도. 목표는 앞의 것. [[#참고문헌 4|4)]]

## 판단 근거: 이 작업공간의 조정

| | teach 원문 | 이 작업공간 |
| --- | --- | --- |
| NOTES.md로 가는 연결 | 수업을 설계할 때 다시 본다(teach를 불렀을 때만 창에 들어오는 문장) | AGENTS.md 한 문단이 `$teach` 실행, 수업 이어 가기, 자료 수정이라는 세 경우를 들고 NOTES.md를 가리킨다. 둘째 문장은 MISSION.md와 teach 지침을 가리킨다. CLAUDE.md가 `@AGENTS.md`로 불러온다 [[#참고문헌 7\|7)]] |
| 수업 분량 | 짧게, 아주 빨리 끝나게 | 핵심 읽기 약 4,500자와 접어 둔 심화 읽기 [[#참고문헌 8\|8)]] |
| 연습 방식 | 즉각 피드백, 보기 길이를 맞춘 퀴즈 | 중심 판단 하나를 묻는 복습 질문과 접어 둔 예시 답 [[#참고문헌 8\|8)]] |
| 한국어 문장 | 언급 없음 | 번역투·압축체 금지, 쓰지 않을 표현 표와 검사 도구 [[#참고문헌 8\|8)]] |

**해석** AGENTS.md는 CLAUDE.md를 거쳐 모든 세션에 들어가니, 사용자는 한 줄만큼 컨텍스트 부담을 더 지는 대신 teach를 부르지 않은 세션에도 NOTES.md를 열 길을 만들었습니다. [[#참고문헌 11|11)]] 다만 포인터가 있다고 매번 열린다는 보장은 없으니, 실제로 열었는지는 세션을 실행해 보고 확인합니다. 나머지 세 조정은 사용자 취향을 NOTES.md에 적으라는 teach의 지시 안에서 일어났고, 연습 방식은 떠올리기라는 원리를 남긴 채 형태만 바꿨습니다.

## 배경지식과 비용

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. teach 원문은 자료를 인용하지 않습니다.

- Bjork 부부는 조건 바꾸기, 섞기, 간격 두기, 시험 보기를 바람직한 어려움으로 들고, 배경지식이 없으면 바람직하지 않은 어려움이 된다고 합니다. 저장 강도와 인출 강도를 나눕니다. [[#참고문헌 9|9)]]
- Roediger와 Karpicke의 실험에서 5분 뒤에는 다시 읽기가, 2일·1주 뒤에는 떠올려 쓰는 시험이 앞섰습니다. [[#참고문헌 10|10)]]
- **원문** writing-for-agents에는 자동 평가가 없어 사람이 문서를 실행해 보며 확인해야 합니다. teach에는 수준 평가 단계와 복습 일정이 없고 퀴즈 정답 위치 문제는 지시문으로 고쳐지지 않았으며, 지어낸 내용을 가르친 사례가 있어 1차 자료로 확인해야 합니다. [[#참고문헌 6|6)]] [[#참고문헌 11|11)]]
- **해석** NOTES.md는 피드백마다 규칙이 늘어 늘어짐과 낡은 문장이 쌓이기 쉽습니다. 자유 서술 질문은 즉각 피드백을 약하게 했을 수 있습니다.
- 판단 단계에서 다룰 질문: NOTES.md의 효과 없는 지시는 어떻게 가려낼까? 퀴즈를 자유 서술 질문으로 바꾼 조정은 무엇을 얻고 잃었을까?

## 복습 질문

[수업의 복습 질문](../lessons/0028-mattpocock-writing-and-teaching.html#recall): 새 세션에서 `/teach` 없이 "다음 수업"이라고만 입력했을 때, 에이전트가 NOTES.md와 수업 상태 파일을 열 수 있는 길은 무엇이고 writing-for-agents의 어느 구절이 그 이유를 설명하나? 그 길이 실제로 작동했는지는 무엇으로 확인하고, 작동하지 않았다면 원문은 무엇부터 고치라고 하나?

답의 뼈대: **원문** 포인터의 문구가 여는 시점을 정하고, 흐릿한 문구는 실행마다 결과가 달라지는 버그이니 문구를 먼저 다듬고 안 될 때만 본문에 옮긴다. **해석** 이 작업공간에서는 AGENTS.md의 "수업을 이어 갈 때"가 그 포인터다. 실제로 열었는지는 세션의 도구 호출 기록으로 확인한다.

관련 자료: [수업](../lessons/0028-mattpocock-writing-and-teaching.html) · [복습 노트](../reference/0028-mattpocock-writing-and-teaching.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html)

## 참고문헌

### 참고문헌 1

**writing-for-agents/SKILL.md** · "The pointer's _wording_, not its target, decides when the agent reaches the material, and how reliably." · 포인터의 문구가 정한다. (12번째 줄 셋째 문장, 실행마다 달라지는 버그와 처방은 넷째 문장) · "The human is the index." · 어떤 문서가 있는지 기억하는 일은 사람이 맡는다. (25번째 줄 둘째 문장) · "inline what every branch needs, and push behind a pointer what only some branches reach." (39번째 줄 셋째 문장의 쌍점 뒤) · "an instruction the model already obeys by default pays load to say nothing." (81번째 줄 첫 문장의 쌍점 뒤)  
세 규칙 16번째 줄부터 18번째 줄까지, 세 층 33번째 줄부터 35번째 줄까지, 늘어짐 43번째 줄, 가지치기 78번째 줄부터 81번째 줄까지. [skills/productivity/writing-for-agents/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/writing-for-agents/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/writing-for-agents/SKILL.md#L10-L81)

### 참고문헌 2

**SKILL-MECHANICS.md** · "Pick model-invocation only when the agent must reach the skill on its own, or another skill must." · 에이전트가 스스로, 또는 다른 스킬이 그 스킬을 불러야 할 때만 모델 호출을 골라라.  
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
62번째 줄 셋째 문장(흔한 방식은 넷째 문장). 사용자가 `/teach`로 불러야 한다는 말 9번째 줄, 지어낸 수순 65번째 줄, 정답 위치 68번째 줄, 수준 평가 없음 71번째 줄, 복습 일정 74번째 줄. [docs/productivity/teach.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/teach.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/teach.md#L9-L74)

### 참고문헌 7

**이 작업공간의 AGENTS.md** · 3번째 줄 한 문단(두 문장): "이 작업공간에서 `$teach`를 실행하거나, 스킬 읽기 수업을 이어 가거나, 기존 수업·복습 자료를 수정할 때는 시작 전에 [수업 규칙](NOTES.md)을 읽고 적용한다. 수업의 목표는 [MISSION.md](MISSION.md), 수업 파일과 학습 기록의 기본 형식은 [teach 지침](.agents/skills/teach/SKILL.md)을 따른다." CLAUDE.md는 `@AGENTS.md` 한 줄. [AGENTS.md](../AGENTS.md)

### 참고문헌 8

**이 작업공간의 NOTES.md** · 학습자 피드백 두 절 3번째 줄부터 32번째 줄까지, 핵심·심화 분리 98번째 줄, 핵심 읽기 약 4,500자 116번째 줄, 중심 판단 하나를 묻는 복습 질문 118번째 줄(Matt Pocock 2차 개정 기준 111번째 줄부터 135번째 줄까지). teach 원문의 수업 분량은 SKILL.md 53번째 줄, 퀴즈는 110번째 줄. [NOTES.md](../NOTES.md)

### 참고문헌 9

**배경지식: 바람직한 어려움** · "If, however, the learner does not have the background knowledge or skills to respond to them successfully, they become undesirable difficulties." · 배경지식이나 기술이 없으면 바람직하지 않은 어려움이 된다.  
Elizabeth L. Bjork, Robert A. Bjork, "Introducing Desirable Difficulties Into Practice and Instruction: Obstacles and Opportunities," _In Their Own Words_, Society for the Teaching of Psychology, 2023. 2026-12-13 확인. [PDF](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-introducing-desirable-difficulties-into-practice-and-instruction-bjork-and-bjork.pdf)

### 참고문헌 10

**배경지식: 시험 효과** · "Testing is a powerful means of improving learning, not just assessing it." · 시험은 학습을 재는 데 그치지 않고 늘린다.  
Henry L. Roediger III, Jeffrey D. Karpicke, "Test-Enhanced Learning," _Psychological Science_ 17(3), 249–255, 2006. 초록의 마지막 문장. [DOI 10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x)

### 참고문헌 11

**writing-for-agents 문서 페이지** · 자동 평가 없음 47번째 줄, CLAUDE.md가 모든 세션에 조건 없이 들어간다는 말 50번째 줄. [docs/productivity/writing-for-agents.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/writing-for-agents.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/writing-for-agents.md#L47-L50)
