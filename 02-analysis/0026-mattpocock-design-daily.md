# 9장 · 설계를 날마다 챙기기: 깊은 모듈의 어휘와 구조 조사

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Pocock은 에이전트가 빨리 짜는 만큼 코드도 빨리 엉킨다고 보고 Beck의 말대로 설계에 날마다 투자하라고 합니다. 이 컬렉션에서 그 투자는 모듈을 깊게 만드는 일입니다. 깊은 모듈은 호출하는 쪽이 알아야 할 것(인터페이스)은 적고 쓸 수 있는 동작은 많은 모듈입니다. 여러 함수를 정해진 순서로 불러야 하는 결제 코드보다 `checkout(order)` 하나로 끝나는 결제 코드가 깊습니다. codebase-design은 설계 용어 여덟 개와 원칙 넷을 담은 참고서(모델 호출 스킬)입니다. 모듈의 깊이는 코드 줄 수의 비율로 재지 않고 호출하는 쪽이 얻는 이득으로 판단합니다. improve-codebase-architecture(사용자 호출 스킬)는 최근 바뀐 곳에서 깊게 만들 후보를 찾아 임시 폴더의 HTML 보고서로 보여 주고 멈춥니다. 사람이 하나를 고르면 grilling으로 결정하고 domain-modeling으로 용어와 ADR을 남깁니다. 코드는 바꾸지 않고 개선할 부분을 찾는 데까지만 책임집니다.

## 이 장에서 기억할 판단

1. 에이전트가 빨리 짜는 만큼 코드도 빨리 엉키므로 Pocock은 codebase-design에 "작은 인터페이스 뒤에 많은 동작을 둔 깊은 모듈을 설계하라"고 적고 설계 용어를 통일해 에이전트가 호출하는 쪽에서 얼마나 알아야 하는지를 기준으로 설계를 설명하게 했습니다. [[#참고문헌 2|2)]]
2. 구현이 하나뿐인 인터페이스는 거쳐 가는 단계만 늘리므로 Pocock은 "어댑터가 하나면 가정한 경계, 둘이면 진짜 경계"라고 적었고 에이전트는 경계를 제안하기 전에 두 번째 어댑터(보통 테스트용)가 필요한지 따집니다. [[#참고문헌 2|2)]] [[#참고문헌 3|3)]]
3. 아무도 손대지 않는 코드를 깊게 만들어도 들인 노력만큼 이득을 보기 어려워 Pocock은 improve-codebase-architecture에 "훑기 전에 범위를 정하라", "아직 인터페이스를 제안하지 마라"고 적었고 에이전트는 코드를 바꾸지 않고 최근 바뀐 곳에서 찾은 개선 후보만 보고서로 보여 주고 멈춥니다. [[#참고문헌 4|4)]] [[#참고문헌 6|6)]]

[복습 질문](../lessons/0026-mattpocock-design-daily.html#recall): 동료가 3년 된 결제 코드에 이 스킬을 실행하며 "싹 정리해 줘"라고 할 때, 스킬은 어디까지 해 주고 어디에서 멈출까요? 근거가 된 원문 구절과 이유를 설명해 보세요.

## 기억할 원문

**깊은 모듈을 설계하라. 작은 인터페이스 뒤에 많은 동작을 두고 깔끔한 경계에 놓아 그 인터페이스로 테스트할 수 있게 하라.** [[#참고문헌 2|2)]]

스킬 전체가 이 한 문장을 풉니다.

**이 용어를 정확히 써라. component, service, API, boundary로 바꾸지 마라.** [[#참고문헌 2|2)]]

설계 낱말을 고정합니다. boundary는 DDD의 bounded context와 겹쳐서 피합니다.

**어댑터가 하나뿐인 경계는 가정일 뿐이고 둘이어야 진짜 경계다.** [[#참고문헌 2|2)]]

구현이 하나뿐인 인터페이스를 습관처럼 만들지 않게 합니다. 둘째 어댑터는 보통 테스트용입니다. [[#참고문헌 3|3)]]

**훑기 전에 범위를 정하라.** [[#참고문헌 4|4)]]

깊게 만드는 일은 앞으로의 변경에서 값을 하니 최근 바뀐 곳부터 봅니다.

**아직 인터페이스를 제안하지 마라.** [[#참고문헌 4|4)]]

보고서를 쓴 뒤 멈추고 어느 후보를 볼지 사람에게 묻습니다.

**이 스킬은 개선할 부분을 찾는 데까지만 책임진다.** [[#참고문헌 1|1)]]

오래된 코드베이스에서도 후보는 찾지만 엉킨 코드를 대신 풀어 주지는 않습니다. 실제 수정은 to-spec, to-tickets, implement를 거쳐 따로 합니다.

## 배운 개념

- 여덟 낱말: 모듈, 인터페이스(타입 시그니처에 더해 불변식·순서·실패 방식·설정·성능), 구현, 깊이(깊은/얕은), 경계(seam), 어댑터, 호출 이득(leverage), 지역성(locality). [[#참고문헌 2|2)]]
- 네 원칙: 깊이는 인터페이스의 성질, 삭제 시험, 인터페이스가 곧 테스트하는 면, 어댑터 둘이면 진짜 경계. [[#참고문헌 2|2)]]
- 의존성 네 종류: 같은 프로세스 안, 로컬 대역이 있는 것, 원격이지만 우리 것(포트와 어댑터), 진짜 바깥(포트로 주입, 테스트는 목 어댑터). [[#참고문헌 3|3)]]
- tdd와의 연결: tdd의 테스트 경계와 codebase-design의 경계는 같은 자리입니다. tdd는 인터페이스 모양 자체가 문제일 때 codebase-design을 참고서로 부릅니다. [[#참고문헌 5|5)]]
- improve의 순서: 범위 정하기(방향을 주면 따르고, 아니면 커밋 기록) → GLOSSARY.md·ADR 읽기 → 하위 에이전트가 다섯 질문으로 마찰 찾기 → 삭제 시험 → 후보 카드 보고서 → 멈추고 묻기 → grilling → domain-modeling → 원하면 DESIGN-IT-TWICE. [[#참고문헌 4|4)]]
- 추천 강도: Strong, Worth exploring, Speculative. 모두 Speculative면 찾은 것이 없습니다. [[#참고문헌 6|6)]]

## 판단 근거: 두 스킬

| | codebase-design | improve-codebase-architecture |
| --- | --- | --- |
| 종류 | 모델 호출. 과정도 산출물도 없는 참고서 | 사용자 호출. 가끔 실행하는 조사 |
| 언제 | 고칠 모듈을 이미 알고 모양을 정할 때 | 어느 모듈을 고칠지 아직 모를 때 |
| 남기는 것 | 없음(설계 결정은 대화 안) | 임시 폴더의 HTML 보고서, GLOSSARY.md·ADR 갱신 |
| 해 주지 않는 것 | 과정을 이끌지 않음. 이것만 부르면 과정을 지어낸 사례(이슈 #449) | 코드 수정, 여러 후보 일괄 처리(세션 하나에 후보 하나) |

근거: [[#참고문헌 6|6)]] [[#참고문헌 7|7)]]

## 배경지식과 비용

원문이 Ousterhout와 Feathers를 이름으로 들지만 아래 글을 인용하지는 않습니다.

- Ousterhout는 많은 기능을 단순한 인터페이스 뒤에 둔 메서드를 깊다고 부르고 구현을 읽는 큰 인지 부하를 인터페이스를 배우는 작은 부하로 바꾼다고 설명합니다. [[#참고문헌 8|8)]] Feathers는 seam을 그 자리를 고치지 않고도 동작을 바꿀 수 있는 곳으로 정의합니다. [[#참고문헌 9|9)]]
- **원문** 개선할 부분을 찾는 데까지만 책임집니다. "괜찮다"고 말하는 일이 드물고, 약한 모델은 보고서를 건너뛰고 첫 아이디어로 곧장 질문을 시작합니다. codebase-design은 과정이 없는 참고서라서, 이것만 불렀다가 에이전트가 과정을 지어낸 사례가 있습니다. [[#참고문헌 1|1)]] [[#참고문헌 6|6)]] [[#참고문헌 7|7)]]
- **해석** 테스트용 가짜를 둘째 어댑터로 세면 거의 모든 경계가 '진짜'가 됩니다. 최근 바뀐 곳부터 보면 오래 묵은 위험한 코드를 놓칠 수 있습니다.
- 판단 단계에서 다룰 질문: 설계 어휘를 엄격히 맞추는 비용이 이득보다 커지는 팀이나 프로젝트는 어떤 조건일까? 테스트용 가짜를 둘째 어댑터로 셀 때 경계가 너무 쉽게 정당화되지 않으려면 무엇을 더 봐야 할까?

[수업 질문](../lessons/0026-mattpocock-design-daily.html#recall) · [수업](../lessons/0026-mattpocock-design-daily.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0026-mattpocock-design-daily.html)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**README 넷째 실패** · "It is a survey, not a rescue: on a genuinely old codebase it will find real candidates, but it won't untangle the mud for you." · 이 스킬은 개선할 부분을 찾는 데까지만 책임진다. 정말 오래된 코드베이스에서도 진짜 후보는 찾아 주지만, 엉킨 코드를 대신 풀어 주지는 않는다.  
203번째 줄의 셋째 문장. Beck 인용 187번째 줄, Ousterhout 인용 191번째 줄. [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L185-L203)

### 참고문헌 2

**codebase-design/SKILL.md** · "Design **deep modules**: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface." (8번째 줄 첫 문장) · "Use these terms exactly: don't substitute "component," "service," "API," or "boundary."" (12번째 줄 첫 문장) · "One adapter means a hypothetical seam. Two adapters means a real one." (65번째 줄)  
여덟 낱말 14번째 줄부터 28번째 줄까지, 네 원칙 62번째 줄부터 65번째 줄까지, 거절한 틀 107번째 줄부터 109번째 줄까지. [skills/engineering/codebase-design/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/codebase-design/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/codebase-design/SKILL.md#L1-L114)

### 참고문헌 3

**DEEPENING.md** · "Don't introduce a port unless at least two adapters are justified (typically production + test)." · 어댑터 둘(대개 운영과 테스트)이 정당화될 때만 포트를 만들어라.  
29번째 줄 둘째 문장. 의존성 네 종류 5번째 줄부터 25번째 줄까지. [skills/engineering/codebase-design/DEEPENING.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/codebase-design/DEEPENING.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/codebase-design/DEEPENING.md#L1-L37)

### 참고문헌 4

**improve-codebase-architecture/SKILL.md** · "Scope before you scan: YAGNI." (20번째 줄 첫 문장) · "Do NOT propose interfaces yet." (60번째 줄 첫 문장)  
다섯 질문 29번째 줄부터 33번째 줄까지, 삭제 시험 35번째 줄, 카드 43번째 줄부터 50번째 줄까지, grilling 64번째 줄, domain-modeling 66번째 줄부터 70번째 줄까지, DESIGN-IT-TWICE 71번째 줄. [skills/engineering/improve-codebase-architecture/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/improve-codebase-architecture/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/improve-codebase-architecture/SKILL.md#L18-L71)

### 참고문헌 5

**tdd/SKILL.md** · "it is a reference to consult, not a session to run." · 진행할 세션이 아니라 찾아볼 참고서다.  
26번째 줄 둘째 문장 끝부분. 경계의 정의 20번째 줄. [skills/engineering/tdd/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/tdd/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/tdd/SKILL.md#L18-L26)

### 참고문헌 6

**improve-codebase-architecture 문서 페이지** · "It never changes the code." · 코드는 절대 바꾸지 않는다.  
5번째 줄 첫 문장. 손대지 않는 코드는 본전을 찾지 못함 7번째 줄, 배지 46번째 줄부터 50번째 줄까지, 결정이지 diff가 아님 56번째 줄, 그릴링 불만 62번째 줄, 세션당 후보 하나 70번째 줄, 괜찮다고 하는 일이 드묾 86번째 줄. [docs/engineering/improve-codebase-architecture.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/improve-codebase-architecture.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/improve-codebase-architecture.md#L1-L113)

### 참고문헌 7

**codebase-design 문서 페이지** · "It is a reference, not a process." · 이것은 과정이 아니라 참고서다.  
5번째 줄 첫 문장. 10만 토큰(#449) 56번째 줄, tdd의 경계 68번째 줄. [docs/engineering/codebase-design.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/codebase-design.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/codebase-design.md#L1-L88)

### 참고문헌 8

**배경지식: Ousterhout · Martin, "A Philosophy of Software Design vs Clean Code"** · "I call these methods "deep"." · 나는 이런 메서드를 깊다고 부른다.  
"Method Length" 절의 Ousterhout 발언, README.md 102번째 줄. 2026-12-13 확인. [github.com/johnousterhout/aposd-vs-clean-code](https://github.com/johnousterhout/aposd-vs-clean-code)

### 참고문헌 9

**배경지식: Michael Feathers, "Seams", InformIT, 2005-01-21** · "A seam is a place where you can alter behavior in your program without editing in that place." · seam은 그 자리를 고치지 않고도 프로그램의 동작을 바꿀 수 있는 곳이다.  
『Working Effectively with Legacy Code』 발췌 2쪽. 2026-12-13 확인. [informit.com](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2)
