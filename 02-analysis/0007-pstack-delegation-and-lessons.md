# 5장 · 일을 나눠 맡기고 교훈을 남기는 법

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

guard-the-context-window는 컨텍스트 창에 남은 공간이 부족해지면 분량이 많은 자료를 보조 에이전트에게 보내고 주 대화에는 요약만 남기게 합니다. never-block-on-the-human은 되돌릴 수 있는 일은 묻지 않고 진행해 결과와 이유를 보여 주게 하고 되돌릴 수 없는 일만 확인받게 합니다. 세 문서가 정한 확인 대상이 조금씩 다르므로 누가 어느 문서를 따르는지 먼저 봅니다. encode-lessons-in-structure는 두 번째 지시를 린트, 메타데이터 플래그, 런타임 검사, 스크립트로 옮기게 하고 글은 판단이 필요한 교훈에만 남기게 합니다. [수업 본문](../lessons/0007-pstack-delegation-and-lessons.html)은 핵심 읽기와 접어 둔 심화 읽기로 나뉩니다.

## 기억할 원문

원문: “Route bulk to subagents; keep summaries in the main thread, not raw payloads.”

**guard-the-context-window: 분량이 많은 자료는 보조 에이전트가 읽고 주 대화에는 요약만 남깁니다.** [[#참고문헌 1|1)]]

출력이 길거나 파일이 크거나 같은 자료를 여러 번 읽어야 할 때, 또는 팬아웃을 계획할 때 이 원칙을 적용합니다. 자료는 보조 에이전트가 읽고 주 대화에는 요약만 남깁니다.

원문: “Context overflow degrades reasoning quality, creates compression artifacts, and halts progress.”

**작성자가 밝힌 이유: 컨텍스트가 넘치면 추론의 질이 떨어지고 압축 흔적이 생기며 진행이 멈춥니다.** [[#참고문헌 1|1)]]

원문: “Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.”

**never-block-on-the-human: 되돌릴 수 있는 일은 묻지 않고 진행한 뒤 결과와 이유를 보여 줍니다.** [[#참고문헌 2|2)]]

사람은 비동기로 감독합니다. 되돌릴 수 없는 일만 확인받습니다.

원문: “Never call a tool that shows a person a question. Make any choice you can undo, then say what you chose and why.”

**보조 에이전트에게는 이 규칙이 worker.md로 전해집니다.** [[#참고문헌 3|3)]]

배포, 데이터 삭제, 공유 브랜치 강제 푸시, 작업 밖의 사람에게 보내는 메시지에서만 멈춥니다.

원문: “If the fix is structural, only use the structural fix. The instruction is the symptom.”

**encode-lessons-in-structure: 같은 지시를 두 번째로 쓰게 되면 린트, 메타데이터 플래그, 런타임 검사, 스크립트로 옮깁니다.** [[#참고문헌 5|5)]]

구조로 고쳤다면 글은 더하지 않습니다. 판단이 필요해 구조로 옮길 수 없는 교훈만 글로 남기되 더 눈에 띄게 하고 실패 예를 붙입니다.

원문: “Nothing fails when an agent skips a rule, so this comes last.”

**글이 마지막인 이유를 가이드 9장이 밝힙니다.** [[#참고문헌 6|6)]]

원칙 파일에는 이 이유가 없습니다. 사람의 검토는 선택지 목록에 아예 없습니다.

## 세 원칙 한눈에

| 원칙 | 발동 조건 | 바뀌는 선택 | 작성자가 밝힌 이유 |
| --- | --- | --- | --- |
| guard-the-context-window | 긴 출력, 큰 파일, 반복해서 읽는 자료, 팬아웃 계획 등으로 컨텍스트 창의 여유 공간이 줄어들 때 | 원자료를 직접 읽지 않고 보조 에이전트에게 맡긴다. 단계마다 파일 수와 턴 예산에 상한을 두고 장치에 드는 비용도 셈에 넣는다. | 넘치면 추론의 질이 떨어지고 압축 흔적이 생기며 진행이 멈춘다. |
| never-block-on-the-human | 되돌릴 수 있는 일에서 “X를 할까요?”라고 묻고 싶을 때 | 묻지 않고 진행한 뒤 결과와 이유를 보여 준다. 되돌릴 수 없는 일만 확인받는다. 방향은 사람이 정한다. | 사람은 비동기로 감독하고 코드는 되돌릴 수 있으므로 틀린 결정이 기다리는 것보다 대개 싸다. |
| encode-lessons-in-structure | 같은 지시를 두 번째로 쓰거나 같은 수정이 되풀이될 때 | 글 대신 린트, 메타데이터 플래그, 런타임 검사, 스크립트. 구조로 고쳤으면 글은 더하지 않는다. | 원칙 파일에는 없다. 가이드 9장: 에이전트가 규칙을 건너뛰어도 아무것도 실패하지 않는다. |

## 멈추고 확인받을 일

| 문서 | 멈추고 확인받을 일 |
| --- | --- |
| 원칙 파일 | 강제 푸시, 운영 데이터 삭제, 외부로 메시지 보내기 |
| poteto-mode Autonomy | 공유 브랜치 강제 푸시, 배포, 데이터 삭제, 고객에게 보내는 메시지. 팀 채팅, 이슈 갱신, 평가 실행 시작은 묻지 않고 진행한다. |
| worker.md | 배포, 데이터 삭제, 공유 브랜치 강제 푸시, 이 작업 밖의 사람에게 보내는 메시지 |

실제 하네스에서는 같은 개념이 문서마다 조금씩 다른 범위로 적힐 수 있습니다. 주 에이전트는 Autonomy 절을, 보조 에이전트는 worker.md를 먼저 읽습니다. 그러니 멈춤 규칙을 판단할 때는 어느 에이전트가 어느 문서를 따르는지부터 확인해야 합니다. 한 문서만 보고 결론을 내리면 틀릴 수 있습니다. [[#참고문헌 2|2)]] [[#참고문헌 3|3)]] [[#참고문헌 4|4)]]

## correct가 고치는 순서

실수 유형마다 통하는 가장 높은 수준에서 고칩니다. 두 번 일어나면 유형으로 칩니다. [[#참고문헌 7|7)]]

1. **구조.** 상태마다 주인 하나, 일마다 방법 하나. 내부를 감춰 잘못된 import가 실패하게 한다. 손으로 맞추는 목록은 단일 진실 공급원으로, 베낄 만한 옛 방식은 지운다.
2. **타입·린트.** 잘못된 상태를 쓸 수 없게 한다. 그래도 컴파일되면 린트나 CI 검사를 더하고 오류 메시지에 대신 쓸 것을 적는다.
3. **테스트.** 동작이 깨져도 통과하거나 내부만 바뀌어도 실패하는 테스트는 고치거나 지운다.
4. **문서.** 판단이 필요한 경우에만, 맨 마지막에. 건너뛰어도 아무것도 실패하지 않는다.

## 배경지식 세 가지

Tan이 이 개념들을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

- **컨텍스트 창은 한정된 자원이다.** Anthropic의 엔지니어링 글은 토큰이 늘수록 모델이 정보를 정확히 떠올리는 능력이 떨어진다며 이를 ‘컨텍스트 부패(context rot)’라고 부르고 보조 에이전트가 줄인 요약만 돌려주는 구조를 소개합니다. [[#참고문헌 8|8)]]
- **일방향 문과 양방향 문.** Bezos는 2015년 주주 서한에서 되돌릴 수 없는 결정은 천천히, 되돌릴 수 있는 대부분의 결정은 빨리 내리라고 했습니다. pstack의 figure-it-out도 일방향 문과 피해 범위가 큰 일에는 엄격함을 더하라고 합니다. [[#참고문헌 9|9)]]
- **정적 분석과 린트.** 구글의 정적 분석 팀은 개발자들이 경고를 무시한다는 것을 알고 문제를 먼저 다 고친 뒤 그 검사를 경고가 아니라 빌드를 깨뜨리는 컴파일러 오류로 설정했다고 보고합니다. 실패하는 검사가 글보다 잘 지켜진다는 가이드 9장의 순서와 같은 방향입니다. [[#참고문헌 10|10)]]

## 비용과 한계

- **원문** 제품의 방향은 사람이 정하고 되돌릴 수 없는 일은 확인받습니다. figure-it-out은 긴 실행 전에 문제를 어떻게 잡았는지와 무엇을 포기하는지 보여 주고 몇 시간짜리 실행에는 확인 지점을 한 번 둡니다. 비용 비교에도 ‘대개’라는 단서가 붙어 있습니다. [[#참고문헌 2|2)]] [[#참고문헌 9|9)]]
- **해석** 코드는 되돌릴 수 있어도, 잘못된 방향으로 쓴 시간과 그 결과를 검토할 사람의 주의는 되돌릴 수 없습니다.
- **원문** correct는 두 번 일어나야 유형으로 치고, 새 검사가 과거 실수에서 실패하는지 증명하며 이미 흔한 패턴은 늘어날 때만 실패하게 합니다. 예외에는 이유와 만료일과 사람의 승인을 붙이고 실수가 더는 일어날 수 없으면 규칙을 지웁니다. [[#참고문헌 7|7)]]
- **해석** 쓸모없는 경고가 많아지면 사람도 에이전트도 검사를 무시하거나 끄는 쪽으로 피해 갈 수 있습니다. [[#참고문헌 10|10)]]
- **판단 단계에서 다룰 질문.** 묻지 않고 진행하는 자율이 잘못된 방향의 작업량을 늘리는 때는 언제일까요? 자동 검사 규칙이 너무 많아지면 어떤 문제가 생길까요?

[수업](../lessons/0007-pstack-delegation-and-lessons.html) · [수업 질문](../lessons/0007-pstack-delegation-and-lessons.html#recall) · [비용과 한계](../lessons/0007-pstack-delegation-and-lessons.html#tradeoff) · [HTML 복습 노트](../reference/0007-pstack-delegation-and-lessons.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**guard-the-context-window 전문**  
“Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning.” · 컨텍스트 창에 남은 공간이 부족해지면 적용하라. 출력이 길거나 파일이 크거나 같은 자료를 여러 번 읽거나 팬아웃을 계획할 때가 여기에 해당한다. (3번째 줄 설명의 첫 문장)  
이유는 9번째 줄 한 문장, 규칙은 12번째 줄 한 항목. 보관본의 파일은 12번째 줄에서 끝난다. [skills/principle-guard-the-context-window/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-guard-the-context-window/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-guard-the-context-window/SKILL.md#L1-L12)

### 참고문헌 2

**never-block-on-the-human 전문**  
“Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.” · 코드 변경은 되돌릴 수 있고 검토할 수 있으므로 잘못된 결정이 치르는 비용은 대개 멈춰 서는 비용보다 작다.  
9번째 줄의 넷째 문장. 발동 조건은 3번째 줄, 본문 첫 문단은 9번째 줄 네 문장, 규칙은 11번째 줄부터 15번째 줄까지 다섯 줄. [skills/principle-never-block-on-the-human/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-never-block-on-the-human/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-never-block-on-the-human/SKILL.md#L1-L15)

### 참고문헌 3

**worker.md의 묻지 않는 규칙**  
“The operator is the person this whole run works for, not the agent that wrote your kickoff.” · 운영자는 이 작업 전체가 그를 위해 돌아가는 사람이며 네 킥오프를 쓴 에이전트가 아니다.  
1번째 줄의 둘째 문장. 본문 인용은 7번째 줄 세 문장. [skills/poteto-mode/worker.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/worker.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/worker.md#L1-L7)

### 참고문헌 4

**poteto-mode의 Autonomy 절**  
“A recommendation is a judgment, not a validation.” · 추천은 판단이지 맞장구가 아니다.  
82번째 줄의 넷째 문장. 그냥 하라는 76번째 줄, 언제나 멈추라는 78번째 줄, 세션 덮어쓰기는 80번째 줄, “아니요”도 답이라는 문단은 82번째 줄. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L74-L82)

### 참고문헌 5

**encode-lessons-in-structure 전문**  
“Encode the rule as a lint, metadata flag, runtime check, or script instead of more text.” · 글을 더 쓰는 대신 그 규칙을 린트, 메타데이터 플래그, 런타임 검사, 스크립트로 옮겨라. (3번째 줄 설명의 둘째 문장)  
판단이 필요한 교훈은 9번째 줄 한 문장, 따름 정리는 11번째 줄 두 문장. [skills/principle-encode-lessons-in-structure/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-encode-lessons-in-structure/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-encode-lessons-in-structure/SKILL.md#L1-L11)

### 참고문헌 6

**가이드 9장의 /correct 절**  
“When you correct agents for the same mistake again and again, the fix belongs in the repo, not in your next prompt.” · 같은 실수로 에이전트를 거듭 바로잡고 있다면 해결책은 다음 프롬프트가 아니라 저장소에 있어야 한다.  
35번째 줄의 첫 문장. 네 선택지는 37번째 줄부터 40번째 줄까지, 본문 인용은 40번째 줄의 둘째 문장과 42번째 줄의 첫 문장, 예시 요청은 45번째 줄, 답의 형식은 48번째 줄. [docs/guide/09-make-it-yours.md](../01-originals/cursor--pstack/files/pstack/docs/guide/09-make-it-yours.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/09-make-it-yours.md#L33-L50)

### 참고문헌 7

**correct 스킬**  
“Design the repo so a change that looks right from one file is right for the whole repo.” · 한 파일만 보고 옳아 보이는 변경이 저장소 전체에서도 옳도록 저장소를 설계하라.  
11번째 줄의 둘째 문장. 본문 인용은 같은 줄 첫째 문장. 두 번이면 유형은 15번째 줄, 네 단계는 19번째 줄부터 22번째 줄까지, 과거 실수로 증명은 26번째 줄, 규칙 표는 30번째 줄, 답의 형식은 32번째 줄. [skills/correct/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/correct/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/correct/SKILL.md#L11-L32)

### 참고문헌 8

**배경지식: 컨텍스트 부패와 보조 에이전트 구조**  
“Context, therefore, must be treated as a finite resource with diminishing marginal returns.” · 그러므로 컨텍스트는 더할수록 얻는 것이 줄어드는 한정된 자원으로 다뤄야 한다.  
Prithvi Rajasekaran 외, 「Effective context engineering for AI agents」, Anthropic Engineering, 2025-09-29. 2026-12-13 열어 확인. [원문 열기](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

### 참고문헌 9

**배경지식: 일방향 문과 양방향 문**  
“But most decisions aren't like that – they are changeable, reversible – they're two-way doors.” · 그러나 대부분의 결정은 그렇지 않다. 바꿀 수 있고 되돌릴 수 있는 양방향 문이다.  
Jeff Bezos, 2015년 아마존 주주 서한(2016년 SEC 제출 Exhibit 99.1). pstack 쪽 표현은 skills/figure-it-out/SKILL.md 21번째 줄의 “One-way doors and high blast radius get more.” 2026-12-13 열어 확인. [원문 열기](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm) · [figure-it-out 보관본](../01-originals/cursor--pstack/files/pstack/skills/figure-it-out/SKILL.md)

### 참고문헌 10

**배경지식: 구글의 정적 분석 도구 경험**  
“If a tool wastes developer time with false positives and low-priority issues, developers will lose faith and ignore results.” · 도구가 오탐과 중요하지 않은 문제로 개발자의 시간을 낭비하면 개발자는 믿음을 잃고 결과를 무시한다.  
Caitlin Sadowski 외, 「Lessons from Building Static Analysis Tools at Google」, Communications of the ACM 61(4), 2018. 컴파일러 오류로 켠 이야기는 ‘Make It a Compiler Workflow’ 절(PDF 4쪽), 이 인용은 PDF 8쪽. 린트와 규칙의 정의는 [ESLint Core Concepts](https://eslint.org/docs/latest/use/core-concepts/). 2026-12-13 열어 확인. [논문 정보](https://research.google/pubs/lessons-from-building-static-analysis-tools-at-google/) · [PDF](https://storage.googleapis.com/gweb-research2023-media/pubtools/4365.pdf)
