# 1장 · 얼마나 만들 것인가

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

“얼마나 만들지”를 정하는 다섯 원칙은 poteto-mode 목록에 발동 조건만 있고 실제 규칙은 각 원칙 파일에 있습니다. laziness-protocol은 무언가를 더하고 싶을 때 결정을 한 곳에 모으고 문제를 푸는 가장 작은 변경을 고르게 합니다. subtract-before-you-add는 더하기 전에 죽은 코드, 짐작으로 넣은 검증 코드, 스텁부터 지우게 합니다. minimize-reader-load는 읽는 부담을 계층과 상태라는 두 축으로 재고 30초 시험으로 확인하게 합니다. experience-first는 구현의 편함보다 결과물을 쓰는 사람의 경험을 고르고 기능을 덜 내되 더 잘 내게 합니다. 여기서 사용자에는 다음에 코드를 관리할 엔지니어도 들어갑니다. build-the-lever는 반복 여부가 아니라 사소한지 아닌지를 기준으로 도구를 만들게 합니다. diff에 도구 파일이 없으면 적용하지 않은 것으로 봅니다. Tan이 이유를 직접 적은 곳은 시제품이 더 싸다는 괄호, 도구는 검토자가 다시 돌려 볼 수 있다는 문장, 스크립트에 맡기고 에이전트는 판단에 아끼라는 가이드의 문장입니다. 원칙끼리 부딪히는 곳은 시제품 플레이북과 기능 플레이북이 정해 둡니다.

## 기억할 원문

원문: “Make the smallest change that solves the problem. Fewer lines beat "elegant" boilerplate.”

**laziness-protocol: 문제를 푸는 변경 가운데 가장 작은 것을 고릅니다.** [[#참고문헌 1|1)]]

같은 선택은 한 곳에서 정하고 결과를 플래그로 넘깁니다. 무언가를 더하고 싶어지는 순간이 발동 조건입니다.

원문: “When evolving a system, remove complexity first, then build. Default to subtraction.”

**subtract-before-you-add: 새로 짓기 전에 죽은 코드, 짐작으로 넣은 검증 코드, 스텁부터 지웁니다.** [[#참고문헌 2|2)]]

지시문에도 같은 기준을 적용합니다.

원문: “The test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? If not, cut layers or cut state.”

**minimize-reader-load: 읽는 부담은 계층과 상태 두 가지로 잽니다.** [[#참고문헌 3|3)]]

두 질문에 30초 안에 답하지 못하면 계층이나 상태를 덜어 냅니다.

원문: “The engineer who maintains the code next is a user too.”

**experience-first: 사용자는 결과물을 쓰는 누구든입니다.** [[#참고문헌 4|4)]]

화면이 없는 내부 API에도 이 원칙이 걸립니다. 기능 세 개로 다듬은 경험이 기능 열 개로 거친 경험을 이깁니다.

원문: “No script, codemod, generator, or delegate skill in the diff means you didn't apply it.”

**build-the-lever: 기준은 반복이 아니라 사소함입니다.** [[#참고문헌 5|5)]]

적용했는지는 diff에 도구 파일이 있는지로 확인합니다. 도구는 검토자가 다시 돌려 볼 수 있는 결과물입니다.

원문: “The agent still has to say, in its reply, which decision the rule changed.”

**원칙 이름 한 줄로 방향을 바꿀 수 있습니다.** [[#참고문헌 6|6)]]

에이전트의 답에는 그 원칙이 바꾼 결정이 있어야 합니다. 이름만 있으면 적용하지 않은 것입니다.

## 다섯 원칙 한눈에

| 원칙 | 발동 조건 | 바뀌는 선택 | 확인하는 법 |
| --- | --- | --- | --- |
| laziness-protocol | 리팩터링, diff 크기 가늠, 추상화·계층·신호 전달을 더하고 싶을 때 | 새 계층 대신 가장 작은 변경. 여러 곳의 같은 판단은 한 곳으로 모으고 플래그로 넘긴다. | 같은 선택이 여러 곳에 되풀이되지 않는가 |
| subtract-before-you-add | 기능 추가, 리팩터링, 재작성의 순서를 정할 때 | 덧붙이기 전에 지우기. 짐작으로 넣는 검증 코드와 스텁은 넣지 않는다. | 빼기 커밋이 먼저 오는가 |
| minimize-reader-load | 따라가기 어려운 코드를 검토하거나 다듬을 때 | 한 호출자 래퍼와 넘겨주기만 하는 계층은 접는다. 상태의 범위는 좁힌다. | 30초 시험. 리팩터링에서는 읽는 부담을 낮추지 못하면 되돌린다. |
| experience-first | 제품, 사용 경험, 기능 범위를 두고 무언가를 포기해야 할 때 | 구현의 편함보다 사용자의 기쁨. 기능은 덜 내고 더 잘 낸다. 확정 전에 시제품. | 기능, 조작 요소, 옵션마다 있어야 할 까닭이 있는가 |
| build-the-lever | 사소하지 않은 모든 일 | 손 대신 도구. 첫 단위는 손으로 하고 도구를 그 단위에 다시 돌려 증명한다. 프레임워크는 만들지 않는다. | diff에 스크립트, codemod, 생성기, 위임용 스킬이 있는가 |

## 원칙끼리 만나는 곳

- **원문에 있음.** 시제품 플레이북에서는 laziness-protocol의 “가장 작은 변경”과 검증 기준이 뒤집힌다. [[#참고문헌 7|7)]]
- **원문에 있음.** 기능 플레이북에서 코드 작성을 보조 에이전트에게 맡기는 규칙은 laziness-protocol도 이기지 못한다. 얻는 것은 줄 수 절약이 아니라 검토의 분리다. [[#참고문헌 8|8)]]
- **원문에 있음.** experience-first는 목표를, foundational-thinking은 일의 순서를 정한다. [[#참고문헌 4|4)]]
- **해석.** laziness-protocol과 experience-first의 충돌, build-the-lever와 덜 만들라는 원칙의 충돌은 원문이 직접 다루지 않는다. build-the-lever 안에는 뻔한 수정 두어 개는 건너뛰고 가장 작은 스크립트만 만들라는 제동 장치가 있다.

[수업](../lessons/0003-pstack-how-much-to-build.html) · [수업 질문](../lessons/0003-pstack-how-much-to-build.html#recall) · [HTML 복습 노트](../reference/0003-pstack-how-much-to-build.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**laziness-protocol 전문**  
“Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading.” · 리팩터링할 때, diff 크기를 따질 때, 추상화나 계층이나 신호 전달을 더하고 싶을 때 적용하라. (3번째 줄 설명의 첫 문장)  
결정 모으기 규칙은 9번째 줄, diff 줄이기 규칙은 10번째 줄. 본문은 이 두 줄이 전부다. [skills/principle-laziness-protocol/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-laziness-protocol/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-laziness-protocol/SKILL.md#L1-L10)

### 참고문헌 2

**subtract-before-you-add 전문**  
“Remove dead code, redundant validators, and stub references first, then build on the simpler base.” · 죽은 코드, 중복된 검증 코드, 스텁 참조를 먼저 지우고 더 단순해진 바탕 위에 지어라. (3번째 줄 설명의 둘째 문장)  
“Make simplification a continual investment.” · 단순화를 꾸준한 투자로 삼아라. (11번째 줄의 첫 문장)  
9번째 줄 두 문장, 11번째 줄 두 문장, 13번째 줄부터 18번째 줄까지 규칙 여섯 줄. [skills/principle-subtract-before-you-add/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-subtract-before-you-add/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-subtract-before-you-add/SKILL.md#L1-L18)

### 참고문헌 3

**minimize-reader-load 전문**  
“Apply when reviewing or shaping code that's hard to trace.” · 따라가기 어려운 코드를 검토하거나 다듬을 때 적용하라. (3번째 줄 설명의 첫 문장)  
정의는 9번째 줄 세 문장, 규칙은 11번째 줄부터 13번째 줄까지 세 줄, 시험은 15번째 줄 두 문장. [skills/principle-minimize-reader-load/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-minimize-reader-load/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-minimize-reader-load/SKILL.md#L1-L15)

### 참고문헌 4

**experience-first 전문**  
“Apply when product, UX, or feature-scope tradeoffs come up.” · 제품, 사용 경험, 기능 범위를 두고 무언가를 포기해야 할 때 적용하라. (3번째 줄 설명의 첫 문장)  
9번째 줄 한 문장, 11번째 줄부터 15번째 줄까지 규칙 다섯 줄, 사용자의 범위는 17번째 줄 다섯 문장, 기초 설계와의 관계는 19번째 줄 세 문장. [skills/principle-experience-first/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-experience-first/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-experience-first/SKILL.md#L1-L19)

### 참고문헌 5

**build-the-lever 전문**  
“Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun.” · 손으로 일하지 말고 그 일을 하거나 증명하는 도구를 만들어라. 도구는 검토자가 다시 돌려 볼 수 있는 결과물이다. (3번째 줄 설명의 둘째·셋째 문장)  
본문 9번째 줄 세 문장, 11번째 줄부터 14번째 줄까지 규칙 네 줄. [skills/principle-build-the-lever/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-build-the-lever/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-build-the-lever/SKILL.md#L1-L14)

### 참고문헌 6

**원칙 이름으로 방향 바꾸기**  
“Say the agent is about to bolt a new adapter onto three existing ones” · 에이전트가 기존 어댑터 세 개에 새 어댑터를 덧붙이려 한다고 하자. (9번째 줄, 예시 요청은 12번째 줄)  
“The agent still has to say, in its reply, which decision the rule changed. A principle citation with no decision behind it means the agent named the rule without applying it.” · 그래도 에이전트는 답에서 그 규칙이 어떤 결정을 바꿨는지 말해야 한다. 바뀐 결정 없이 원칙을 인용했다면 규칙의 이름만 말하고 적용하지 않은 것이다. (27번째 줄의 둘째·셋째 문장) [docs/guide/08-principles.md](../01-originals/cursor--pstack/files/pstack/docs/guide/08-principles.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/08-principles.md#L9-L27)

### 참고문헌 7

**시제품 플레이북에서는 뒤집힌다**  
“Speed over polish, code quality does not matter, no planning.” · 다듬기보다 속도, 코드 품질은 따지지 않으며 계획도 세우지 않는다.  
5번째 줄의 둘째 문장. 본문 인용은 같은 줄의 첫째 문장, 변형 제안은 넷째 문장, 시제품의 정의는 3번째 줄. [skills/poteto-mode/playbooks/prototype.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/prototype.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/prototype.md#L3-L5)

### 참고문헌 8

**기능 플레이북에서는 이기지 못한다**  
“Delegate code-writing to a subagent” · 코드 작성은 보조 에이전트에게 맡겨라.  
12번째 줄 4단계의 첫 문장 앞부분. 본문 인용은 같은 줄의 넷째 문장. [skills/poteto-mode/playbooks/feature.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/feature.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/feature.md#L12)
