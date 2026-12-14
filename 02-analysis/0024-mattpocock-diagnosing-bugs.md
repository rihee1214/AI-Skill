# 7장 · 어려운 버그 진단: 가설보다 먼저, 이 버그에서 실패하는 명령 하나

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 버그 보고를 받은 코딩 에이전트가 코드만 읽고 원인을 짐작하지 않도록 Pocock은 해당 버그가 있으면 실패하는 명령을 만들어야 다음 단계로 넘어가게 했고 에이전트는 원인을 말하기 전에 직접 실행한 명령과 실패했을 때의 출력을 보여 줍니다.
2. 검사가 느리고 결과가 들쑥날쑥하면 어느 가설이 맞는지 판단하기 어려워 원문은 사용자가 보고한 증상을 몇 초 안에 일관되게 확인할 명령을 요구하며 에이전트는 그런 명령을 만들 수 없으면 가설을 세우기 전에 멈추고 사용자에게 재현 환경이나 자료를 요청합니다.
3. 얕은 테스트만으로 버그를 고쳤다고 오판할 수 있어 원문은 실제 버그 패턴을 시험할 경계가 있을 때만 회귀 테스트를 쓰도록 했고 에이전트는 그런 경계가 없으면 테스트를 억지로 만들지 않고 경계가 없다는 사실을 기록합니다.

## 한 문단 요약

diagnosing-bugs는 어려운 버그와 성능 회귀를 진단하는 모델 호출 스킬입니다. 버그 보고를 받은 에이전트가 코드를 읽고 짐작하는 습관을 막으려고 이 버그가 있으면 실패하는 명령 하나를 만들기 전에는 가설을 세우지 못하게 합니다. 그 명령은 사용자가 보고한 증상이 실제로 나타나는지 검사하고 매번 같은 판정을 내며 몇 초 안에 끝나야 합니다. 또 사람이 개입하지 않아도 실행할 수 있어야 합니다. 만들 수 없으면 멈추고 무엇을 시도했는지 설명한 뒤 재현 환경, 민감한 정보를 가린 캡처 자료, 임시 계측 허락을 요청합니다. 명령을 만들면 재현 절차를 최소한으로 줄이고 가설 3~5개와 각 가설이 맞을 때 예상되는 결과를 사용자에게 보여 준 뒤 한 번에 변수 하나씩 확인합니다. 회귀 테스트는 실제 버그 패턴을 시험할 경계가 있을 때만 씁니다.

## 기억할 원문

**버그 보고를 받은 코딩 에이전트는 기본적으로 코드를 읽고 짐작한다. 이 스킬은 그것을 막는다.** [[#참고문헌 1|1)]]

막는 수단이 1단계의 명령(피드백 루프)입니다.

**이분 탐색, 가설 검증, 계측은 모두 그 신호를 가져다 쓸 뿐이다.** [[#참고문헌 2|2)]]

신호가 없으면 가설이 맞는지 판정할 수 없습니다. 그래서 이 버그에서 실패하는 명령을 만들기 전에는 2단계로 넘어가지 않습니다.

**30초 걸리고 결과가 들쑥날쑥한 루프는 없는 것보다 조금 나을 뿐이다.** [[#참고문헌 2|2)]]

명령을 만든 뒤에는 더 빠르고 정확하고 결정적으로 다듬습니다. 간헐적 버그는 재현율을 올립니다.

**멈추고 그렇다고 분명히 말하라. 시도한 것을 나열하라.** [[#참고문헌 2|2)]]

명령을 끝내 만들 수 없으면 가설로 넘어가지 않고 사람에게 환경, 가린 캡처 자료, 임시 계측 허락을 청합니다.

**맞는 테스트 경계가 없다면 그것 자체가 발견이다.** [[#참고문헌 2|2)]]

버그 패턴을 담지 못하는 얕은 경계의 테스트는 거짓 확신을 주니 쓰지 않고 그 사실을 기록합니다.

**코드나 테스트 자료를 일부러 바꿔 실패를 만들었다면 그 실패를 믿기 전에 손대지 않은 사본과 diff해 바뀐 내용이 들어갔는지 증명하라.** [[#참고문헌 2|2)]] [[#참고문헌 3|3)]]

1.3.2판에 추가된 문장입니다.

## 배운 개념

- 1단계 완료 조건 넷: 이 버그를 잡는다(사용자가 보고한 증상이 나타나는지 검사), 결정적이다, 빠르다(초 단위), 에이전트가 혼자 실행할 수 있다(사람은 hitl 스크립트로만). [[#참고문헌 2|2)]]
- 루프를 만드는 열 가지: 실패하는 테스트, curl·HTTP 스크립트, CLI와 스냅숏 비교, 헤드리스 브라우저, 캡처한 기록 재생, 버리는 시험 장치, 속성·퍼즈 루프, 이분 탐색 장치(`git bisect run`), 옛 버전과 새 버전 비교, 사람이 끼는 bash 스크립트(마지막 수단). [[#참고문헌 2|2)]]
- 단계를 넘어가는 조건: 최소화는 남은 요소를 하나라도 빼면 통과하게 될 때 끝. 가설은 예측을 붙인 3~5개를 순위대로 보인다. 계측은 예측 하나에 변수 하나, 로그에 `[DEBUG-…]` 태그. [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]
- 성능 회귀: 로그 대신 기준 측정 뒤 이분 탐색. 전후가 알려진 회귀에만 쓰고 병목 점검에는 쓰지 않습니다. [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]

## 판단 근거: 사람에게 넘기는 자리

| 언제 | 무엇을 | 멈추나 |
| --- | --- | --- |
| 루프를 만들 수 없을 때 | 시도한 것을 나열하고 환경, 캡처 자료, 임시 계측 허락을 청한다 | 멈춘다 |
| 가린 출력으로 진단이 안 될 때 | 그렇다고 말하고 묻는다 | 멈춘다 |
| 사람이 눌러야 재현될 때 | hitl 스크립트로 안내하고 관찰을 받는다 | 사람이 루프의 일부 |
| 3단계 가설 목록 | 시험 전에 보여 준다 | 멈추지 않는다(자리에 없으면 자기 순위대로) |

수정 전에 원인에 동의를 구하는 자리는 없습니다(이슈 #124). 근거: [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]

## 배경지식과 비용

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. 원문은 Zeller를 인용하지 않습니다.

- Zeller의 과학적 방법은 가설에서 지지하거나 반박할 예측을 끌어내 실험으로 시험합니다. [[#참고문헌 4|4)]] 델타 디버깅의 결과인 1-최소 입력은 남은 글자 하나하나가 모두 오류에 필요하며 2단계 최소화의 끝 조건과 같은 기준입니다. [[#참고문헌 5|5)]]
- **원문** 단계는 분명한 근거가 있을 때만 건너뜁니다. 문서는 이 스킬이 일부러 느려 한 번에 답을 듣고 싶은 질문에는 맞지 않고 단순한 질문에도 발동해 답이 늦어진다는 보고(이슈 #578)가 가장 많다고 인정합니다. [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]
- **해석** 명령을 만드는 비용은 버그 크기와 상관없이 맨 앞에 놓입니다. 운영 환경에서만 나는 버그라면 사람 없이 진행하던 작업이 1단계에서 멈춥니다.
- 판단 단계에서 다룰 질문: 안정적인 재현 환경을 만들기 어려울 때 이 지시문의 한계는 무엇일까? 수정 전에 사람의 확인을 넣을지는 누가 어떤 기준으로 정할까?

## 복습 질문

"CSV 내보내기가 열 번에 한 번꼴로 빈 파일을 만든다"는 버그에 에이전트가 "코드를 읽어 보니 비동기 쓰기 경합 같습니다. 이렇게 고치겠습니다"라고 답했습니다. 이 답이 원문의 어느 구절에 비춰 무엇을 건너뛰었는지, 에이전트에게 무엇을 먼저 보여 달라고 하고 열 번에 한 번이라는 점 때문에 무엇을 확인해야 하는지 설명해 보세요.

예시 답에서는 원문이 요구한 행동(명령이 생기기 전에 코드를 읽고 있으면 멈춤, 명령 없이는 2단계로 넘어가지 않음, 간헐적 버그는 재현율을 올림)과 독자가 추론한 대응(경합 가설은 3단계에서 다른 후보와 함께 다시 봄)을 나눕니다. 원문은 몇 퍼센트면 충분한지 정하지 않았으니, 재현율과 그 비율이 유지되는지는 확인할 일로 남깁니다.

[수업 질문](../lessons/0024-mattpocock-diagnosing-bugs.html#recall) · [수업](../lessons/0024-mattpocock-diagnosing-bugs.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0024-mattpocock-diagnosing-bugs.html)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**diagnosing-bugs 문서 페이지** · "Given a bug report, a coding agent by default reads code and guesses. This skill blocks that." · 버그 보고를 받은 코딩 에이전트는 기본적으로 코드를 읽고 짐작한다. 이 스킬은 그것을 막는다.  
5번째 줄의 셋째·넷째 문장. 쓰지 말 곳 11번째 줄, 상황별 표 13번째 줄부터 22번째 줄까지, 넘어가는 조건 표 45번째 줄부터 53번째 줄까지, 자주 묻는 질문 57번째 줄부터 78번째 줄까지. [docs/engineering/diagnosing-bugs.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/diagnosing-bugs.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/diagnosing-bugs.md#L1-L94)

### 참고문헌 2

**diagnosing-bugs/SKILL.md** · "bisection, hypothesis-testing, and instrumentation all just consume it" (20번째 줄) · "Stop and say so explicitly. List what you tried." (55번째 줄) · "If no correct seam exists, that itself is the finding." (120번째 줄) · "If you forced the red by mutating code or a fixture, `diff` against a pristine copy to prove the mutation landed before you trust it." (125번째 줄)  
30초 루프 47번째 줄, 열 가지 26번째 줄부터 35번째 줄까지, 완료 조건 59번째 줄부터 64번째 줄까지, 최소화 78번째 줄부터 86번째 줄까지, 가설 88번째 줄부터 98번째 줄까지, 계측과 성능 100번째 줄부터 112번째 줄까지. [skills/engineering/diagnosing-bugs/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/diagnosing-bugs/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/diagnosing-bugs/SKILL.md#L1-L138)

### 참고문헌 3

**변경 기록** · "`diagnosing-bugs` Phase 5 now has the agent `diff` a forced mutation against a pristine copy before trusting the red" · 이제 5단계에서 에이전트는 실패 결과를 믿기 전에 억지로 넣은 변경을 손대지 않은 사본과 diff한다.  
13번째 줄(1.3.2판, 이슈 #955). [CHANGELOG.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/CHANGELOG.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/CHANGELOG.md#L13)

### 참고문헌 4

**배경지식: 과학적 방법** · "Debugging is a game of falsifying assumptions." · 디버깅은 가정을 반증하는 게임이다.  
Andreas Zeller, 『The Debugging Book』, "Introduction to Debugging". 2026-12-13 확인. [debuggingbook.org/html/Intro_Debugging.html](https://www.debuggingbook.org/html/Intro_Debugging.html)

### 참고문헌 5

**배경지식: 실패를 일으키는 입력 줄이기** · "Its result is 1-minimal, meaning that every character contained is required to produce the error" · 결과는 1-최소다. 남은 글자 하나하나가 오류를 내는 데 필요하다는 뜻이다.  
Andreas Zeller, 『The Debugging Book』, "Reducing Failure-Inducing Inputs". 2026-12-13 확인. [debuggingbook.org/html/DeltaDebugger.html](https://www.debuggingbook.org/html/DeltaDebugger.html)
