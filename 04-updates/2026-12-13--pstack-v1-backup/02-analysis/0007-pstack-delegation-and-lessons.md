# 5장 · 일을 나눠 맡기고 교훈을 남기는 법

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

위임 묶음의 두 원칙은 일을 나눠 맡길 때 주 대화와 사람의 시간을 지킵니다. guard-the-context-window는 컨텍스트가 차오를 때 덩어리 자료를 보조 에이전트에게 보내고 주 대화에는 원자료가 아니라 요약만 남기게 합니다. 작성자는 컨텍스트가 넘치면 추론의 질이 떨어지고 압축 흔적이 생기며 진행이 멈춘다고 이유를 밝힙니다. never-block-on-the-human은 되돌릴 수 있는 일은 묻지 않고 진행한 뒤 결과와 이유를 보여 주게 하고 강제 푸시, 데이터 삭제, 외부 메시지 같은 되돌릴 수 없는 일만 확인받게 합니다. 사람은 비동기로 감독하고 코드는 되돌릴 수 있으므로 틀린 결정이 기다리는 것보다 대개 싸다고 작성자는 설명합니다. 보조 에이전트에게는 이 규칙이 worker.md로 전해집니다. 메타 원칙 encode-lessons-in-structure는 같은 지시를 두 번째로 쓰게 될 때 그 규칙을 린트, 메타데이터 플래그, 런타임 검사, 스크립트로 옮기게 하고 구조로 고쳤다면 글은 더하지 말라고 합니다. 글을 마지막에 두는 이유는 가이드 9장에 있습니다. 에이전트가 규칙을 건너뛰어도 아무것도 실패하지 않기 때문입니다. correct 스킬은 이 원칙을 구조, 타입·린트, 테스트, 문서의 순서로 저장소 전체에 적용합니다.

## 기억할 원문

원문: “Route bulk to subagents; keep summaries in the main thread, not raw payloads.”

**guard-the-context-window: 덩어리 자료는 보조 에이전트가 읽고 주 대화는 요약만 받습니다.** [[#참고문헌 1|1)]]

큰 출력, 긴 파일, 같은 것을 거듭 읽기, 팬아웃 계획이 신호입니다. 자료는 보조 에이전트가 읽고 주 대화는 요약만 받습니다.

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
| guard-the-context-window | 컨텍스트가 차오를 때. 큰 출력, 긴 파일, 거듭 읽기, 팬아웃 계획 | 원자료를 직접 읽지 않고 보조 에이전트에게 맡긴다. 단계마다 파일 수와 턴 예산에 상한을 둔다. | 넘치면 추론의 질이 떨어지고 압축 흔적이 생기며 진행이 멈춘다. |
| never-block-on-the-human | 되돌릴 수 있는 일에서 “X를 할까요?”라고 묻고 싶을 때 | 묻지 않고 진행한 뒤 결과와 이유를 보여 준다. 되돌릴 수 없는 일만 확인받는다. 방향은 사람이 정한다. | 사람은 비동기로 감독하고 코드는 되돌릴 수 있으므로 틀린 결정이 기다리는 것보다 대개 싸다. |
| encode-lessons-in-structure | 같은 지시를 두 번째로 쓰거나 같은 수정이 되풀이될 때 | 글 대신 린트, 메타데이터 플래그, 런타임 검사, 스크립트. 구조로 고쳤으면 글은 더하지 않는다. | 원칙 파일에는 없다. 가이드 9장: 에이전트가 규칙을 건너뛰어도 아무것도 실패하지 않는다. |

## 멈추고 확인받을 일

| 문서 | 멈추고 확인받을 일 |
| --- | --- |
| 원칙 파일 | 강제 푸시, 운영 데이터 삭제, 외부로 메시지 보내기 |
| poteto-mode Autonomy | 공유 브랜치 강제 푸시, 배포, 데이터 삭제, 고객에게 보내는 메시지. 팀 채팅, 이슈 갱신, 평가 실행 시작은 묻지 않고 진행한다. |
| worker.md | 배포, 데이터 삭제, 공유 브랜치 강제 푸시, 이 작업 밖의 사람에게 보내는 메시지 |

## correct가 고치는 순서

실수 유형마다 통하는 가장 높은 수준에서 고칩니다. 두 번 일어나면 유형으로 칩니다. [[#참고문헌 7|7)]]

1. **구조.** 상태마다 주인 하나, 일마다 방법 하나. 내부를 감춰 잘못된 import가 실패하게 한다. 손으로 맞추는 목록은 단일 진실 공급원으로, 베낄 만한 옛 방식은 지운다.
2. **타입·린트.** 잘못된 상태를 쓸 수 없게 한다. 그래도 컴파일되면 린트나 CI 검사를 더하고 오류 메시지에 대신 쓸 것을 적는다.
3. **테스트.** 동작이 깨져도 통과하거나 내부만 바뀌어도 실패하는 테스트는 고치거나 지운다.
4. **문서.** 판단이 필요한 경우에만, 맨 마지막에. 건너뛰어도 아무것도 실패하지 않는다.

[수업](../lessons/0007-pstack-delegation-and-lessons.html) · [수업 질문](../lessons/0007-pstack-delegation-and-lessons.html#recall) · [HTML 복습 노트](../reference/0007-pstack-delegation-and-lessons.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**guard-the-context-window 전문**  
“Apply when context is filling up: large outputs, long files, repeated reads, fan-out planning.” · 컨텍스트가 차오를 때 적용하라. 큰 출력, 긴 파일, 같은 것을 거듭 읽기, 팬아웃 계획이 그 신호다. (3번째 줄 설명의 첫 문장)  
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
