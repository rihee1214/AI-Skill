# 개관 · 빨리 가려면 먼저 깊이

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Tan은 AI가 코드를 많이, 빨리 쓰는 것을 목표로 삼지 않습니다. 에이전트 하나가 작성한 코드가 적어도 검증을 거쳤다면 그 결과를 믿고 여러 에이전트에게 일을 나눠 맡길 수 있습니다. 이렇게 하면 전체 작업이 빨라진다고 봅니다. pstack은 이 생각을 원칙 24개로 나눠 poteto-mode 작업에서 해당하는 원칙만 적용하게 합니다. 사용자는 원칙 이름을 들어 작업 방향을 바꿉니다. 에이전트는 각 원칙에 따라 어떤 선택을 바꿨는지 답변에 밝힙니다. 원칙을 인용해도 선택이 달라지지 않았다면 그 원칙을 적용했다고 보지 않습니다.

## 기억할 원문

**빨리 가고 싶다면 먼저 깊이 가라.** [[#참고문헌 1|1)]]

품질을 희생하면서 처리량을 늘리는 게 목표는 아니라는 말 바로 뒤에 나옵니다. 과정 전체의 출발점입니다.

**결과를 믿을 수 있어야 여러 에이전트에게 맡길 수 있다.** [[#참고문헌 2|2)]]

깊이 가는 것이 빨리 가는 길이 되는 이유입니다.

**원칙의 이름과 그 원칙이 바꾼 선택을 함께 밝혀라.** [[#참고문헌 3|3)]]

이 규칙을 세 요소로 나눠 읽으면 이렇습니다.

- 가치관: 원칙은 결정을 바꿔야 의미가 있다.
- 구현 방법: 답변에 원칙 이름과 바뀐 선택을 짝지어 쓰게 하고, 이번 작업에서 파일을 읽은 원칙만 인용하게 한다.
- 검증 방법: 바뀐 결정 없이 이름만 인용하면 적용하지 않은 것으로 본다. [[#참고문헌 4|4)]] 사람은 답변만 읽고 이 판정을 내릴 수 있다(해석).

원칙 목록은 사용자가 /poteto-mode를 부른 여러 단계짜리 작업에서 읽고, 그 작업이 건드리는 원칙만 적용합니다. [[#참고문헌 6|6)]]

**나는 계획을 믿지 않는다. 가장 좋은 명세는 코드다.** [[#참고문헌 5|5)]]

Tan은 이것을 ‘개인적으로’라고 밝혔습니다. 모든 팀의 정답으로 내놓은 말은 아닙니다. 계획이 필요하면 poteto-mode가 다루지만 기본값은 아니라고 덧붙였습니다.

## 배경지식

Tan이 참고했다는 뜻이 아니라, 원칙을 이해하는 데 도움이 되는 연관 개념입니다. pstack 원문은 이들을 직접 언급하지 않습니다.

- Dijkstra: 코드 줄은 ‘만들어 낸 줄’이 아니라 ‘써 버린 줄’로 세야 한다. [[#참고문헌 7|7)]]
- 애자일 선언의 원칙: 하지 않아도 되는 일의 양을 최대로 늘리는 단순함, 진척의 첫째 척도인 돌아가는 소프트웨어. [[#참고문헌 8|8)]]
- Fowler: 되풀이되는 해법에 이름을 붙이면 일하는 방법을 이야기할 어휘가 생긴다. [[#참고문헌 9|9)]]

## 비용과 한계

- **원문** 제동 장치: 읽은 원칙만 인용, 결정 없는 인용은 적용 아님, 원칙마다 적용 조건, “poteto-mode는 내 스타일”. [[#참고문헌 10|10)]]
- **해석** 원칙 파일을 끝까지 읽는 비용과 길어지는 보고. 가장 큰 한계는 의식이 될 위험입니다. ‘결정 없는 인용’은 걸러 내지만, 결정을 내린 뒤 원칙을 끼워 맞춘 ‘그럴듯한 결정’은 답변만으로 가릴 수 없습니다.
- 판단 단계에서 다룰 질문: 이 보고 형식은 몇 단계짜리 일부터 비용보다 이득이 클까? 적힌 ‘바뀐 선택’이 사실인지 확인하려면 답변 말고 무엇을 더 봐야 할까?

## 원칙 24개 지도

| 묶음 · 장 | 이 묶음이 답하는 질문 | 원칙 |
| --- | --- | --- |
| 핵심 (1/2) · 1장 | 얼마나 만들 것인가 | laziness-protocol · subtract-before-you-add · minimize-reader-load · experience-first · build-the-lever |
| 핵심 (2/2) · 2장 | 언제 설계를 다시 볼 것인가 | foundational-thinking · redesign-from-first-principles · attack-the-premise · outcome-oriented-execution · exhaust-the-design-space |
| 구조 · 3장 | 상태와 검사, 호환성을 어디에 둘 것인가 | model-the-domain · boundary-discipline · type-system-discipline · make-operations-idempotent · migrate-callers-then-delete-legacy-apis · separate-before-serializing-shared-state |
| 검증 · 4장 | 무엇을 증거로 삼을 것인가 | prove-it-works · fix-root-causes · sequence-verifiable-units · test-behavior-not-implementation · explain-the-number |
| 위임 · 메타 · 5장 | 일을 나눠 맡길 때 어떻게 질서를 지키고, 같은 실수를 어떻게 막을 것인가 | guard-the-context-window · never-block-on-the-human · encode-lessons-in-structure |

원칙마다의 한국어 뜻은 [수업의 원칙 지도](../lessons/0001-pstack-philosophy.html#map)에 있습니다.

[수업 질문](../lessons/0001-pstack-philosophy.html#recall) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

“throughput without quality is not a goal i aspire to. if you want to go fast, go deep first.” · 품질을 희생하면서까지 처리량을 늘리고 싶지는 않다. 빨리 가고 싶다면 먼저 깊이 가라.  
5번째 줄의 넷째·다섯째 문장. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L5)

### 참고문헌 2

“when you can go deep on one agent and trust it to write good, verifiable code, you can truly parallelize with confidence.” · 에이전트 하나에게 깊이 맡기고 그 에이전트가 좋고 확인할 수 있는 코드를 쓴다고 믿을 수 있을 때, 안심하고 병렬로 일할 수 있다.  
9번째 줄의 둘째 문장. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L9)

### 참고문헌 3

“In your reply, name each principle that shaped a decision and the specific choice it changed. Cite only principles whose leaf SKILL.md you read this session.” · 답변에서 결정에 영향을 준 원칙마다 이름과 그 원칙이 바꾼 구체적인 선택을 밝혀라. 이번 세션에서 개별 SKILL.md를 읽은 원칙만 인용하라.  
15번째 줄의 둘째·셋째 문장. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L15)

### 참고문헌 4

“A principle citation with no decision behind it means the agent named the rule without applying it.” · 바뀐 결정 없이 원칙을 인용했다면, 에이전트는 규칙의 이름을 말했을 뿐 적용하지 않은 것이다.  
27번째 줄의 마지막(셋째) 문장. [docs/guide/08-principles.md](../01-originals/cursor--pstack/files/pstack/docs/guide/08-principles.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/08-principles.md#L27)

### 참고문헌 5

“but personally, i don't believe in planning. the best spec is code. if you do want to make a plan, \[`/poteto-mode`\](./skills/poteto-mode/SKILL.md) covers it, but it's not a default.” · 하지만 개인적으로 나는 계획을 믿지 않는다. 가장 좋은 명세는 코드다. 계획을 세우고 싶다면 /poteto-mode가 그것도 다루지만, 기본값은 아니다.  
271번째 줄의 둘째·셋째·넷째 문장. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L269-L271)

### 참고문헌 6

“`/poteto-mode` reads their index at the start of every multi-step task, applies the ones the task triggers, and names each applied principle in its reply along with the decision it changed.” · /poteto-mode는 여러 단계짜리 작업을 시작할 때마다 원칙 목록을 읽고, 그 작업이 건드리는 원칙을 적용하며, 적용한 원칙마다 그것이 바꾼 결정과 함께 답변에서 이름을 밝힌다.  
3번째 줄의 둘째 문장. [docs/guide/08-principles.md](../01-originals/cursor--pstack/files/pstack/docs/guide/08-principles.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/08-principles.md#L3)

### 참고문헌 7

[배경지식] “My point today is that, if we wish to count lines of code, we should not regard them as "lines produced" but as "lines spent": the current conventional wisdom is so foolish as to book that count on the wrong side of the ledger.” · 코드 줄을 세려거든 ‘만들어 낸 줄’이 아니라 ‘써 버린 줄’로 봐야 한다. 지금의 통념은 그 수를 장부의 엉뚱한 쪽에 적는다.  
Edsger W. Dijkstra, EWD 1036, 1988년 12월 2일. [전사본](https://www.cs.utexas.edu/~EWD/transcriptions/EWD10xx/EWD1036.html)

### 참고문헌 8

[배경지식] “Simplicity--the art of maximizing the amount of work not done--is essential.” · 단순함, 곧 하지 않아도 되는 일의 양을 최대로 늘리는 기술이 핵심이다. “Working software is the primary measure of progress.” · 돌아가는 소프트웨어가 진척을 재는 첫째 척도다.  
“Principles behind the Agile Manifesto”, 2001. [agilemanifesto.org/principles.html](https://agilemanifesto.org/principles.html)

### 참고문헌 9

[배경지식] “One of the valuable features of patterns work is that it develops a vocabulary with which we can talk about how to do things.” · 패턴 작업의 가치 있는 점 하나는 일하는 방법을 이야기할 어휘를 만든다는 것이다.  
Martin Fowler, “Writing Software Patterns”, 2006년 8월 1일, ‘An Evocative Name’ 절. [martinfowler.com](https://martinfowler.com/articles/writingPatterns.html)

### 참고문헌 10

“`poteto-mode` is my style. you may not want exactly that.” · poteto-mode는 내 스타일이다. 당신은 꼭 그대로를 원하지 않을 수도 있다.  
275번째 줄 전체(두 문장). [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L275)
