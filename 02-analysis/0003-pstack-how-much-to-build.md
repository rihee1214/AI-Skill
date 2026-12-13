# 1장 · 얼마나 만들 것인가

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

“얼마나 만들지”를 정하는 다섯 원칙은 poteto-mode 목록에 적용 조건만 있고 실제 규칙은 각 원칙 파일에 있습니다. laziness-protocol은 더하고 싶을 때 결정을 한 곳에 모으고 문제를 푸는 가장 작은 변경을 고르게 합니다. subtract-before-you-add는 더하기 전에 죽은 코드부터 지우게 하되 명세가 요구하는 검사는 남깁니다. minimize-reader-load는 30초 시험으로 계층과 상태를 각각 평가합니다. experience-first는 구현하기 편한지보다 쓰는 사람의 경험을 우선합니다. build-the-lever는 사소함을 기준으로 도구를 만들게 합니다. diff에 도구 파일이 없으면 적용하지 않은 것으로 봅니다. 어떤 경우에 원칙을 적용하지 않을지는 시제품 플레이북과 기능 플레이북이 정해 두었습니다.

## 기억할 원문

원문: “Make the smallest change that solves the problem. Fewer lines beat "elegant" boilerplate.”

**laziness-protocol: 문제를 푸는 변경 가운데 가장 작은 것을 고릅니다.** [[#참고문헌 1|1)]]

같은 선택은 한 곳에서 정하고 결과를 플래그로 넘깁니다. 무언가를 더하고 싶어지는 순간이 발동 조건입니다.

원문: “When evolving a system, remove complexity first, then build. Default to subtraction.”

**subtract-before-you-add: 새로 짓기 전에 죽은 코드, 짐작으로 넣은 검증 코드, 스텁부터 지웁니다.** [[#참고문헌 2|2)]]

설계는 관찰한 쓰임새에 맞추고, 명세가 요구하는 검사는 남깁니다.

원문: “The test: can a new reader answer "where does X come from?" and "what can change X?" in under 30 seconds? If not, cut layers or cut state.”

**minimize-reader-load: 읽는 부담은 계층과 상태 두 가지로 잽니다.** [[#참고문헌 3|3)]]

접을 대상은 넘겨주기만 하는 계층입니다. 두 질문에 30초 안에 답하지 못하면 계층이나 상태를 덜어 냅니다.

원문: “The engineer who maintains the code next is a user too.”

**experience-first: 결과물을 쓰는 사람이면 누구나 사용자입니다.** [[#참고문헌 4|4)]]

화면이 없는 내부 API에도 이 원칙이 적용됩니다. 기능이 열 개여도 쓰기 불편한 제품보다 기능이 세 개여도 쓰기 편한 제품이 낫습니다.

원문: “The bar is triviality, not repetition. Skip the tool only for a couple of obvious edits.”

**build-the-lever: 한 번뿐인 일이라도 사소하지 않으면 도구를 만듭니다.** [[#참고문헌 5|5)]]

적용했는지는 diff에 도구 파일이 있는지로 확인합니다. 도구는 검토자가 다시 돌려 볼 수 있는 결과물입니다.

원문: “The agent still has to say, in its reply, which decision the rule changed.”

**원칙 이름 한 줄로 방향을 바꿀 수 있습니다.** [[#참고문헌 6|6)]]

에이전트의 답에는 그 원칙이 바꾼 결정이 있어야 합니다. 이름만 있으면 적용하지 않은 것입니다.

## 다섯 원칙 한눈에

| 원칙 | 발동 조건 | 바뀌는 선택 | 확인하는 법 |
| --- | --- | --- | --- |
| laziness-protocol | 리팩터링, diff 크기 가늠, 추상화·계층·신호 전달을 더하고 싶을 때 | 새 계층 대신 가장 작은 변경. 여러 곳의 같은 판단은 한 곳으로 모으고 플래그로 넘긴다. | 같은 선택이 여러 곳에 되풀이되지 않는가 |
| subtract-before-you-add | 기능 추가, 리팩터링, 재작성의 순서를 정할 때 | 덧붙이기 전에 지우기. 짐작으로 넣는 검증 코드와 스텁은 넣지 않는다. 명세가 요구하는 검사는 남긴다. | 빼기 커밋이 먼저 오는가 |
| minimize-reader-load | 따라가기 어려운 코드를 검토하거나 다듬을 때 | 한 호출자 래퍼와 넘겨주기만 하는 계층은 접는다. 상태의 범위는 좁힌다. | 30초 시험. 리팩터링에서는 읽는 부담을 낮추지 못하면 되돌린다. |
| experience-first | 제품, 사용 경험, 기능 범위를 두고 무언가를 포기해야 할 때 | 구현의 편함보다 사용자의 기쁨. 기능은 덜 내고 더 잘 낸다. 확정 전에 시제품. | 기능, 조작 요소, 옵션마다 있어야 할 까닭이 있는가 |
| build-the-lever | 사소하지 않은 모든 일 | 손 대신 도구. 첫 단위는 손으로 하고 도구를 그 단위에 다시 돌려 증명한다. 프레임워크는 만들지 않는다. | diff에 스크립트, codemod, 생성기, 위임용 스킬이 있는가 |

## 원칙끼리 만나는 곳

- **원문.** 시제품 플레이북에서는 laziness-protocol의 “가장 작은 변경”과 검증 기준이 뒤집힌다. [[#참고문헌 7|7)]]
- **원문.** 기능 플레이북에서 코드 작성을 보조 에이전트에게 맡기는 규칙은 laziness-protocol도 이기지 못한다. 얻는 것은 줄 수 절약이 아니라 검토의 분리다. [[#참고문헌 8|8)]]
- **원문.** experience-first는 목표를, foundational-thinking은 일의 순서를 정한다. [[#참고문헌 4|4)]]
- **해석.** laziness-protocol과 experience-first의 충돌은 원문이 직접 다루지 않는다. 두 원칙 모두 기능 수를 줄이는 쪽을 가리킨다고 읽을 수 있다.

## 배경지식

- **YAGNI.** 짐작한 기능은 지금 만들지 말자는 익스트림 프로그래밍의 원칙이다. Martin Fowler는 이 전략이 코드를 쉽게 고칠 수 있을 때만 통한다고 조건을 단다. [[#참고문헌 9|9)]]
- **작업 기억의 한계와 인지 부하.** 사람이 한 번에 처리하고 기억할 수 있는 정보에는 큰 제한이 있다(Miller 1956). [[#참고문헌 10|10)]] Ousterhout는 한꺼번에 알아야 할 정보가 흩어진 얽힌 메서드는 합치라고 하면서도, 복잡한 일을 단순한 인터페이스 뒤에 감추는 “깊은” 메서드는 인지 부하를 줄인다고 본다. [[#참고문헌 11|11)]]

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

## 비용과 한계

- **원문.** build-the-lever는 뻔한 수정 두어 개에는 도구를 건너뛰고 프레임워크는 만들지 않는다는 제동 장치를 둔다. [[#참고문헌 5|5)]] 리팩터링 플레이북은 구조를 건드리기 전에 현재 동작부터 고정하게 한다. [[#참고문헌 12|12)]]
- **해석.** “뻔한 수정 두어 개”와 “사소하지 않은 일”의 선은 숫자로 정해져 있지 않아 laziness-protocol과 build-the-lever 가운데 무엇이 앞서는지는 그때그때 판단해야 한다.
- **해석.** 빼기와 작은 변경은 나중에 쉽게 고칠 수 있다는 전제에 기댄다. 테스트 없이 “죽은 것 같은” 코드를 지우거나 넘겨주기만 하는 계층이 아닌 계층까지 접으면 비용이 커질 수 있다.

판단 단계에서 다룰 질문: 내 저장소에서 “사소하지 않은 일”의 선은 어디일까? 동작을 고정해 둘 테스트가 없는 코드에서 빼기는 어디까지 믿을 수 있을까?

[수업](../lessons/0003-pstack-how-much-to-build.html) · [수업 질문](../lessons/0003-pstack-how-much-to-build.html#recall) · [HTML 복습 노트](../reference/0003-pstack-how-much-to-build.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**laziness-protocol 전문**  
“Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading.” · 리팩터링할 때, diff 크기를 따질 때, 추상화나 계층이나 신호 전달을 더하고 싶을 때 적용하라. (3번째 줄 설명의 첫 문장)  
결정 모으기 규칙은 9번째 줄, diff 줄이기 규칙은 10번째 줄. 본문은 이 두 줄이 전부다. [skills/principle-laziness-protocol/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-laziness-protocol/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-laziness-protocol/SKILL.md#L1-L10)

### 참고문헌 2

**subtract-before-you-add 전문**  
“Remove dead code, redundant validators, and stub references first, then build on the simpler base.” · 죽은 코드, 중복된 검증 코드, 스텁 참조를 먼저 지우고 더 단순해진 바탕 위에 지어라. (3번째 줄 설명의 둘째 문장)  
머리 문장은 9번째 줄 두 문장, 꾸준한 투자는 11번째 줄 두 문장, 규칙 여섯 줄은 13번째 줄부터 18번째 줄까지. 본문에서 따로 인용한 두 규칙은 15번째 줄과 16번째 줄. [skills/principle-subtract-before-you-add/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-subtract-before-you-add/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-subtract-before-you-add/SKILL.md#L1-L18)

### 참고문헌 3

**minimize-reader-load 전문**  
“Apply when reviewing or shaping code that's hard to trace.” · 따라가기 어려운 코드를 검토하거나 다듬을 때 적용하라. (3번째 줄 설명의 첫 문장)  
정의는 9번째 줄 세 문장, 규칙은 11번째 줄부터 13번째 줄까지 세 줄, 시험은 15번째 줄 두 문장. [skills/principle-minimize-reader-load/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-minimize-reader-load/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-minimize-reader-load/SKILL.md#L1-L15)

### 참고문헌 4

**experience-first 전문**  
“Apply when product, UX, or feature-scope tradeoffs come up.” · 제품, 사용 경험, 기능 범위를 두고 무언가를 포기해야 할 때 적용하라. (3번째 줄 설명의 첫 문장)  
9번째 줄 한 문장, 11번째 줄부터 15번째 줄까지 규칙 다섯 줄, 사용자의 범위는 17번째 줄 다섯 문장 가운데 앞의 네 문장, 기초 설계와의 관계는 19번째 줄 세 문장. [skills/principle-experience-first/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-experience-first/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-experience-first/SKILL.md#L1-L19)

### 참고문헌 5

**build-the-lever 전문**  
“Build the tool that does it or proves it (codemod, script, generator, or a skill your subagents follow) instead of working by hand. The tool is the artifact a reviewer can rerun.” · 손으로 일하지 말고 그 일을 하거나 증명하는 도구를 만들어라. 도구는 검토자가 다시 돌려 볼 수 있는 결과물이다. (3번째 줄 설명의 둘째·셋째 문장)  
본문 인용은 9번째 줄의 둘째·셋째 문장, 규칙 네 줄은 11번째 줄부터 14번째 줄까지, 적용 확인은 13번째 줄의 첫째·둘째 문장. [skills/principle-build-the-lever/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-build-the-lever/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-build-the-lever/SKILL.md#L1-L14)

### 참고문헌 6

**원칙 이름으로 방향 바꾸기**  
“Say the agent is about to bolt a new adapter onto three existing ones” · 에이전트가 기존 어댑터 세 개에 새 어댑터를 덧붙이려 한다고 하자. (9번째 줄, 예시 요청은 12번째 줄)  
확인법은 27번째 줄의 둘째·셋째 문장: 그래도 에이전트는 답에서 그 규칙이 어떤 결정을 바꿨는지 말해야 한다. 바뀐 결정 없이 원칙을 인용했다면 규칙의 이름만 말하고 적용하지 않은 것이다. [docs/guide/08-principles.md](../01-originals/cursor--pstack/files/pstack/docs/guide/08-principles.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/08-principles.md#L9-L27)

### 참고문헌 7

**시제품 플레이북에서는 뒤집힌다**  
“Speed over polish, code quality does not matter, no planning.” · 다듬기보다 속도, 코드 품질은 따지지 않으며 계획도 세우지 않는다.  
5번째 줄의 둘째 문장. 심화 읽기의 인용은 같은 줄의 첫째 문장, 변형 제안은 넷째 문장, 시제품의 정의는 3번째 줄. [skills/poteto-mode/playbooks/prototype.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/prototype.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/prototype.md#L3-L5)

### 참고문헌 8

**기능 플레이북에서는 이기지 못한다**  
“Delegate code-writing to a subagent” · 코드 작성은 보조 에이전트에게 맡겨라.  
12번째 줄 4단계의 첫 문장 앞부분. 심화 읽기의 인용은 같은 줄의 넷째 문장. [skills/poteto-mode/playbooks/feature.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/feature.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/feature.md#L12)

### 참고문헌 9

**Martin Fowler, “Yagni”, 2015년 5월 26일**  
“Yagni only applies to capabilities built into the software to support a presumptive feature, it does not apply to effort to make the software easier to modify.” · YAGNI는 짐작한 기능을 위해 소프트웨어에 넣는 능력에만 적용되고, 소프트웨어를 고치기 쉽게 만드는 수고에는 적용되지 않는다.  
본문 인용 “Yagni is only a viable strategy if the code is easy to change”는 바로 다음 문장의 앞부분. 쓰이지 않은 기능의 수고(cost of build)와 남아 있는 복잡함의 비용(cost of carry) 설명도 같은 글에 있다. 2026-12-13 열람. [martinfowler.com/bliki/Yagni.html](https://martinfowler.com/bliki/Yagni.html)

### 참고문헌 10

**George A. Miller, “The Magical Number Seven, Plus or Minus Two”, 1956**  
“the span of absolute judgment and the span of immediate memory impose severe limitations on the amount of information that we are able to receive, process, and remember.” · 절대 판단의 폭과 즉시 기억의 폭은 우리가 받아들이고 처리하고 기억할 수 있는 정보의 양에 심한 제한을 건다.  
Psychological Review 63권 81–97쪽. 끝의 Summary 절 둘째 문단 첫 문장의 뒷부분. Christopher D. Green이 운영하는 Classics in the History of Psychology 판, 2026-12-13 열람. [psychclassics.yorku.ca/Miller/](https://psychclassics.yorku.ca/Miller/)

### 참고문헌 11

**John Ousterhout · Robert C. Martin, “A Philosophy of Software Design vs Clean Code”, 2024년 9월–2025년 2월 토론**  
“Entangled methods are hard to read because the information you need to have in your head at once isn't all in the same place.” · 얽힌 메서드는 한꺼번에 머리에 들고 있어야 할 정보가 한곳에 있지 않아서 읽기 어렵다.  
“Entangled methods can usually be improved by combining them so that all the code is in one place.” · 얽힌 메서드는 대개 합쳐서 모든 코드를 한곳에 두면 나아진다.  
“Method Length” 절의 Ousterhout 발언, README.md 121번째 줄부터 124번째 줄까지. “깊은” 메서드가 인지 부하를 줄인다는 설명은 같은 발언의 99번째 줄부터 102번째 줄까지(“I call these methods "deep".”). 2026-12-13 열람. [github.com/johnousterhout/aposd-vs-clean-code](https://github.com/johnousterhout/aposd-vs-clean-code)

### 참고문헌 12

**리팩터링 플레이북의 세 원칙**  
“The smallest change that reaches the target shape ships” · 목표 모양에 이르는 가장 작은 변경을 내보낸다. (10번째 줄 4단계의 셋째 문장, 같은 줄 첫째·둘째 문장이 subtract-before-you-add)  
“The success measure is reduced reader load” · 성공의 척도는 줄어든 읽는 부담이다. (13번째 줄 7단계의 둘째 문장)  
“Boring code stays when the shape is already clear and local.” · 모양이 이미 분명하고 한곳에 모여 있으면 평범한 코드는 그대로 둔다. (8번째 줄 2단계의 둘째 문장)  
동작 고정은 7번째 줄 1단계, 빼기 커밋 순서는 14번째 줄 8단계, 답변 형식은 16번째 줄. [skills/poteto-mode/playbooks/refactoring.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/refactoring.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/refactoring.md#L7-L16)
