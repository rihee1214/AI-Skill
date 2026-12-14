# 2장 · 언제 설계를 다시 볼 것인가

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

로직을 쓰기 전에는 자료 구조부터 설계하고 새 요구가 들어오면 처음부터 그 요구가 있었다고 보고 설계를 다시 검토합니다. 선례가 없으면 시제품 두세 개를 만들어 봅니다. 미리 계획한 큰 개편이라면 호환 코드 없이 목표 구조로 바꿉니다. 같은 전제에서 출발한 수정이 거듭 실패하면 전제부터 시험합니다. 다만 범위에는 제한이 있습니다. no-comments 스킬은 주석을 정리하다 근본 원인을 고칠 때 redesign-from-first-principles가 방향만 잡아 줄 뿐 작업 범위를 넓혀 주지는 않는다고 적습니다. 이 장의 다른 원칙에도 같은 제한이 걸리는지는 원문에 적혀 있지 않습니다.

## 기억할 원문

원문: “Get the data structures right so downstream code becomes obvious.”

**foundational-thinking: 로직을 쓰기 전에 핵심 타입과 자료 구조부터 정합니다.** [[#참고문헌 1|1)]]

여러 실행 주체가 함께 쓰는 상태는 동시에 바뀌어도 아무 일이 없을 때만 공유하고 아니면 격리합니다. 스캐폴드(CI, 테스트, 공유 타입)는 죽은 코드를 지운 다음 맨 앞에 깝니다.

원문: “Redesign as if the requirement had been a foundational assumption from the start.”

**redesign-from-first-principles: 새 요구 사항을 기존 설계에 덧붙이지 않습니다.** [[#참고문헌 2|2)]]

처음부터 쓴다면 무엇을 만들지 묻고 타입, 문서, 예제까지 고칩니다. 설계 전체를 생각하고 나눠서 내놓습니다. 작성자는 선택지 가치를 지키는 방법이라고 이유를 밝힙니다.

원문: “Build 2-3 competing prototypes and compare side by side before committing.”

**exhaust-the-design-space: 코드베이스에 선례가 없는 결정이 신호입니다.** [[#참고문헌 3|3)]]

규칙은 머리말 설명에 있고 본문은 느낌에 달린 제품 설계 결정으로 범위를 넓히는 한 문장뿐입니다.

원문: “Keeping every intermediate step fully stable often creates temporary compatibility code that becomes long-lived debt.”

**outcome-oriented-execution: 임시 호환 코드는 오래가는 부채가 되기 쉽습니다.** [[#참고문헌 4|4)]]

작성자가 “Why”에서 밝힌 이유입니다. 단계 경계가 분명한 계획된 개편에서만 쓰고, 깨짐은 계획됐고 범위가 정해졌고 되돌릴 수 있을 때만 받아들입니다. 깨져도 되는 곳을 미리 밝히고 끝에서 정적·런타임 검증을 모두 합니다.

원문: “Do not start the next fix before the premise is written down and tested.”

**attack-the-premise: 전제 하나를 공유한 수정 둘 이상이 같은 검증 기준을 통과하지 못하면 적용합니다.** [[#참고문헌 5|5)]]

전제를 한 문장으로 적고 전제가 거짓이면 달라질 관찰을 해 보며 실패가 어디에 몰리는지 봅니다.

원문: “The smallest change that reaches the target shape ships”

**리팩터링 플레이북: 다시 짜는 원칙(foundational-thinking, redesign-from-first-principles)으로 목표 모양을 정하고 덜 만드는 원칙(laziness-protocol)으로 그 목표에 이르는 변경의 크기를 정합니다.** [[#참고문헌 6|6)]]

## 다섯 원칙 한눈에

| 원칙 | 설계를 다시 여는 신호 | 하라고 하는 일 | 확인하는 법 |
| --- | --- | --- | --- |
| foundational-thinking | 로직을 쓰기 전. 핵심 타입·자료 구조를 고를 때, 스캐폴드와 기능의 순서를 정할 때, 동시 실행 주체가 무엇을 함께 쓰는지 따질 때 | 데이터 모양을 먼저 바로잡고 주로 지나가는 경로에 맞춘다. 공유 상태는 격리한다. 스캐폴드를 먼저 깐다. | 다른 주체가 동시에 바꾸면 “아무 일도 없다”고 답할 수 있는가 |
| redesign-from-first-principles | 새 요구 사항을 기존 설계에 넣을 때 | 덧붙이지 않고 처음부터 있었던 것처럼 다시 설계한다. 변경을 모든 참조로 퍼뜨린다. | 타입, 문서, 예제, 설계 이유 절까지 새 설계를 설명하는가 |
| exhaust-the-design-space | 선례가 없는 새 UI 상호작용이나 아키텍처 결정, 느낌에 달린 제품 설계 결정 | 경쟁 시제품 두세 개를 나란히 비교한 뒤 확정한다. 시제품 플레이북에서는 전환 장치 하나 뒤에 변형을 모은다. | 확정 전에 비교한 변형이 둘 이상 있는가 |
| outcome-oriented-execution | 단계 경계가 분명한 계획된 재작성과 마이그레이션 | 임시 호환 코드로 중간 상태를 지키지 않고 목표 구조로 수렴한다. | 깨져도 되는 곳을 밝혔는가, 끝에서 정적·런타임 검증을 모두 했는가 |
| attack-the-premise | 전제 하나를 공유한 수정 둘 이상이 같은 검증 기준을 통과하지 못했을 때 | 전제를 적고 직접 시험한다. 증거가 전제와 어긋나고 한 부분이 늘 불리한 쪽으로 밀려나면 밀려난 뒤를 정리하는 장치를 더하지 않고 밀어내는 원인을 바꾼다. | 다음 수정 전에 전제 문장과 시험 결과가 있는가 |

## 덜 만들기와 다시 짜기

- **원문에 있음.** 리팩터링 플레이북은 3단계에서 목표 모양을 정하고 4단계에서 그 목표에 이르는 가장 작은 변경을 내보낸다. [[#참고문헌 6|6)]]
- **원문에 있음.** redesign-from-first-principles는 설계 전체를 생각하되 나눠서 내놓으라고 한다. [[#참고문헌 2|2)]]
- **원문에 있음.** no-comments는 redesign-from-first-principles가 의도만 이끌 뿐 범위를 넓혀 주지는 않는다고 한다. [[#참고문헌 8|8)]]
- **원문에 있음.** 시제품 플레이북에서는 laziness-protocol의 “가장 작은 변경”이 뒤집히고 exhaust-the-design-space를 전환 장치로 싸게 쓴다. [[#참고문헌 7|7)]]
- **해석.** outcome-oriented-execution의 임시 호환 코드와 attack-the-premise의 뒤처리 장치는 둘 다 “더 만드는 것”을 막는다. 두 파일 모두 laziness-protocol을 직접 언급하지는 않는다.

## 배경지식

- **자료 구조가 코드를 이끈다.** Rob Pike는 1989년 글에서 “데이터가 지배한다”며, 알맞은 자료 구조를 고르면 알고리즘은 거의 저절로 드러난다고 했습니다. foundational-thinking과 같은 방향입니다. [[#참고문헌 9|9)]]
- **기술 부채.** Ward Cunningham은 1992년에 처음 내놓은 코드를 빚에 빗댔습니다. 다시 쓰기로 곧 갚아야 하고 갚지 않으면 이자가 쌓입니다. outcome-oriented-execution의 “오래가는 부채”와 같은 비유입니다. [[#참고문헌 10|10)]]
- **반증 가능성.** Karl Popper는 진짜 반례 하나가 보편 명제를 반증한다는 비대칭에 주목했습니다. attack-the-premise의 “전제가 거짓이라면 다르게 나올 관찰”과 닮았습니다. [[#참고문헌 11|11)]]

Tan이 이 개념들을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

## 비용과 한계

- **원문.** 리팩터링 플레이북은 다시 설계해도 되지만 그렇다고 이름 붙이고 기능 플레이북으로 넘기라고 하고, 추측성 정리는 되돌린다고 합니다. [[#참고문헌 6|6)]] no-comments는 redesign-from-first-principles가 범위를 넓혀 주지 않는다고 하고, [[#참고문헌 8|8)]] 시제품 플레이북은 정할 결정이 없으면 시제품도 없다고 합니다. [[#참고문헌 7|7)]]
- **해석.** 다시 설계하면 읽고 고칠 파일이 늘어 검토와 일정이 길어집니다. 곧 지울 실험 코드라면 일정만 늘 수 있고, 시제품 두세 개는 쉽게 되돌릴 결정에서 아까울 수 있습니다.
- 판단 단계에서 물을 것: 다시 짤 일과 작게 고칠 일을 무엇으로 가를까요? 시제품 여럿의 비용이 결정을 되돌리는 비용보다 클 때는 언제일까요?

[수업](../lessons/0004-pstack-when-to-redesign.html) · [수업 질문](../lessons/0004-pstack-when-to-redesign.html#recall) · [HTML 복습 노트](../reference/0004-pstack-when-to-redesign.html) · [전체 목차](../reference/pstack-course.html)

## 참고문헌

### 참고문헌 1

**foundational-thinking 전문**  
“Apply before writing logic: choosing core types and data structures, sequencing scaffold-vs-feature work, asking what concurrent actors share.” · 로직을 쓰기 전에 적용하라. 핵심 타입과 자료 구조를 고를 때, 스캐폴드와 기능 작업의 순서를 정할 때, 동시 실행 주체가 무엇을 공유하는지 물을 때. (3번째 줄 설명의 첫 문장. 본문 첫 인용은 같은 줄의 둘째 문장)  
본문은 9번째 줄 네 문장, 11번째 줄 두 문장, 13번째 줄 세 문장이 전부다. [skills/principle-foundational-thinking/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-foundational-thinking/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-foundational-thinking/SKILL.md#L1-L13)

### 참고문헌 2

**redesign-from-first-principles 전문**  
“Apply when integrating a new requirement into an existing design.” · 새 요구 사항을 기존 설계에 넣을 때 적용하라. (3번째 줄 설명 전체)  
9번째 줄 두 문장, 11번째 줄부터 14번째 줄까지 네 단계, 16번째 줄 한 문장. [skills/principle-redesign-from-first-principles/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-redesign-from-first-principles/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-redesign-from-first-principles/SKILL.md#L1-L16)

### 참고문헌 3

**exhaust-the-design-space 전문**  
“It also applies to product design decisions where user experience depends on feel, not logic.” · 사용자 경험이 논리가 아니라 느낌에 달린 제품 설계 결정에도 적용된다. (9번째 줄, 본문의 유일한 문장)  
본문 첫 인용은 3번째 줄 설명의 두 문장. [skills/principle-exhaust-the-design-space/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-exhaust-the-design-space/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-exhaust-the-design-space/SKILL.md#L1-L9)

### 참고문헌 4

**outcome-oriented-execution 전문**  
“Apply during planned rewrites and migrations with explicit phase boundaries.” · 단계 경계를 분명히 정해 둔 계획된 재작성과 마이그레이션 중에 적용하라. (3번째 줄 설명의 첫 문장)  
9번째 줄 한 문장, Why는 11번째 줄 두 문장, 핵심 규칙은 14번째 줄부터 15번째 줄까지, 안전장치는 18번째 줄부터 21번째 줄까지. [skills/principle-outcome-oriented-execution/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-outcome-oriented-execution/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-outcome-oriented-execution/SKILL.md#L1-L21)

### 참고문헌 5

**attack-the-premise 전문**  
“Write the premise down and test it directly before you write another fix that assumes it.” · 전제를 적고 그 전제를 가정하는 다음 수정을 쓰기 전에 직접 시험하라. (3번째 줄 설명의 둘째 문장)  
9번째 줄 한 문장, 11번째 줄부터 13번째 줄까지 세 단계, 15번째 줄 한 문장. [skills/principle-attack-the-premise/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-attack-the-premise/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-attack-the-premise/SKILL.md#L1-L15)

### 참고문헌 6

**리팩터링 플레이북의 제동 장치와 3·4·5단계**  
“A redesign is allowed, but name it and route to Feature.” · 다시 설계하는 것은 허용되지만, 그렇다고 이름 붙이고 기능 플레이북으로 넘겨라. (5번째 줄의 둘째 문장)  
“Name the target shape. State what the module layout, types, and call graph should be if built today” · 목표 모양을 밝혀라. 오늘 새로 짠다면 모듈 배치, 타입, 호출 관계가 어때야 하는지 적어라. (9번째 줄 3단계의 첫째·둘째 문장, 괄호 안에 foundational-thinking과 redesign-from-first-principles)  
가장 작은 변경 인용은 10번째 줄 4단계의 셋째 문장이고, 추측성 정리를 되돌린다는 문장(“A speculative cleanup that "might help" gets reverted.”)은 같은 줄 넷째 문장. 호환 코드 금지는 11번째 줄 5단계의 셋째 문장. [skills/poteto-mode/playbooks/refactoring.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/refactoring.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/refactoring.md#L5-L11)

### 참고문헌 7

**시제품 플레이북의 전환 장치와 제동 장치**  
“Gather references when the design space is open.” · 설계 공간이 열려 있으면 참고 자료를 모아라. (8번째 줄 2단계의 첫 문장, 방향이 정해졌으면 건너뛴다는 문장은 같은 줄 마지막)  
전환 장치는 10번째 줄 4단계의 첫 문장, 원칙을 싸게 만든 것이라는 문장은 둘째 문장. 정할 결정이 없으면 시제품도 없다는 문장(“No decision means no prototype.”)은 7번째 줄 1단계의 둘째 문장. 가장 작은 변경이 뒤집힌다는 문장은 5번째 줄, 실제 구현을 넘기는 곳은 12번째 줄. [skills/poteto-mode/playbooks/prototype.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/prototype.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/prototype.md#L5-L12)

### 참고문헌 8

**no-comments가 그은 범위**  
“Neither authorizes widening the fence nor fixing instances outside it.” · 어느 쪽도 정해진 범위를 넓히거나 범위 밖의 사례를 고치는 것을 허락하지 않는다.  
22번째 줄 4단계의 다섯째 문장. fix-root-causes와 redesign-from-first-principles가 의도만 이끈다는 문장은 넷째 문장. [skills/no-comments/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/no-comments/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/no-comments/SKILL.md#L22)

### 참고문헌 9

**Rob Pike, 「Notes on Programming in C」(1989년 2월 21일), Complexity 절 Rule 5**  
“If you've chosen the right data structures and organized things well, the algorithms will almost always be self-evident.” · 알맞은 자료 구조를 고르고 잘 정리했다면 알고리즘은 거의 언제나 저절로 드러난다.  
규칙 이름은 “Data dominates.”이고 뒤이어 “Data structures, not algorithms, are central to programming.”이라고 적는다. 2026-12-13 열람. [lysator.liu.se 사본](https://www.lysator.liu.se/c/pikestyle.html)

### 참고문헌 10

**Ward Cunningham, 「The WyCash Portfolio Management System」, OOPSLA '92 경험 보고(1992년 3월 26일)**  
“A little debt speeds development so long as it is paid back promptly with a rewrite.” · 조금의 빚은 다시 쓰기로 곧 갚기만 하면 개발을 빠르게 한다.  
빚 비유를 꺼내는 문단의 둘째 문장. 첫 문장은 “Shipping first time code is like going into debt.”, 다섯째 문장은 “Every minute spent on not-quite-right code counts as interest on that debt.”(덜 맞는 코드에 쓰는 매 순간이 그 빚의 이자다). 2026-12-13 열람. [c2.com 원문](http://c2.com/doc/oopsla92.html)

### 참고문헌 11

**Stephen Thornton, 「Karl Popper」, Stanford Encyclopedia of Philosophy(1997년 처음 게재, 2026년 7월 31일 개정), 3절 The Problem of Demarcation**  
“it is logically impossible to verify a universal proposition by reference to experience (as Hume saw clearly), but a single genuine counter-instance falsifies the corresponding universal law.” · 보편 명제를 경험으로 검증하는 것은 논리적으로 불가능하지만(흄이 분명히 보았듯이), 진짜 반례 하나는 해당 보편 법칙을 반증한다.  
반증 가능성을 과학과 비과학을 구분하는 기준으로 삼았다는 문장(“Popper take falsifiability as his criterion for demarcating science from non-science”)은 2절 Backdrop to Popper’s Thought 끝부분에 있다. 2026-12-13 열람. [SEP 항목](https://plato.stanford.edu/entries/popper/#ProbDema)
