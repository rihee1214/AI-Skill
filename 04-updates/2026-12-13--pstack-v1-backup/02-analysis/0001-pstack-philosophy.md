# 개관 · 빨리 가려면 먼저 깊이

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Tan은 AI가 코드를 많이, 빨리 쓰는 것을 목표로 삼지 않습니다. 에이전트 하나가 적지만 확인된 코드를 내게 만들면, 그 결과를 믿고 여러 에이전트에게 일을 나눠 맡길 수 있어서 결국 더 빨라진다고 봅니다. pstack은 이 생각을 원칙 24개로 나눠 에이전트가 작업마다 그 목록을 읽게 합니다. 사용자는 원칙 이름으로 에이전트의 방향을 바꾸고 에이전트는 어떤 원칙이 어떤 결정을 바꿨는지 답변에서 밝힙니다.

## 기억할 원문

**빨리 가고 싶다면 먼저 깊이 가라.** [[#참고문헌 1|1)]]

품질 없는 처리량은 목표가 아니라는 말 바로 뒤에 나옵니다. 과정 전체의 출발점입니다.

**결과를 믿을 수 있어야 여러 에이전트에게 맡길 수 있다.** [[#참고문헌 2|2)]]

깊이 가는 것이 빨리 가는 길이 되는 이유입니다.

**원칙의 이름과 그 원칙이 바꾼 선택을 함께 밝혀라.** [[#참고문헌 3|3)]]

이번 작업에서 파일을 읽은 원칙만 인용할 수 있습니다. 바뀐 결정 없이 이름만 인용하면 적용하지 않은 것으로 봅니다. [[#참고문헌 4|4)]]

**나는 계획을 믿지 않는다. 가장 좋은 명세는 코드다.** [[#참고문헌 5|5)]]

Tan은 이것을 ‘개인적으로’라고 밝혔습니다. 모든 팀의 정답으로 내놓은 말은 아닙니다.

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

“throughput without quality is not a goal i aspire to. if you want to go fast, go deep first.” · 품질 없는 처리량은 내가 바라는 목표가 아니다. 빨리 가고 싶다면 먼저 깊이 가라.  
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

“but personally, i don't believe in planning. the best spec is code.” · 하지만 개인적으로 나는 계획을 믿지 않는다. 가장 좋은 명세는 코드다.  
271번째 줄의 둘째·셋째 문장. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L269-L271)
