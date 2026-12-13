# 4장 · 무엇을 증거로 삼을 것인가

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

검증 묶음의 다섯 원칙은 저마다 무엇을 증거로 인정할지 정합니다. prove-it-works에서는 어떤 기능을 실행했고 실제로 어떤 값을 읽었는지 보여 줍니다. fix-root-causes에서는 정당한 상태인지 따진 뒤 어디서 처음 잘못됐는지 찾아 그곳을 고칩니다. sequence-verifiable-units에서는 작업 단위마다 결과를 확인합니다. test-behavior-not-implementation에서는 동작을 깨뜨리면 테스트가 실패해야 합니다. explain-the-number에서는 숫자와 함께 병목이 무엇인지 밝힙니다. 확인하지 못했으면 에이전트는 판단 불가라고 말해야 합니다.

## 기억할 원문

원문: “Proxies (file mtimes, self-reports, cached output, "it compiles") do not count.”

**prove-it-works: 기능을 실행하고 실제 값을 읽고 diff를 봅니다.** [[#참고문헌 1|1)]]

결과 근처의 신호는 증거가 아닙니다. 확인이 실패하면 시스템보다 관찰 방법을 먼저 의심합니다.

원문: “A guard is a fix only when the state it handles is legitimate.”

**fix-root-causes: 증상이 드러난 곳이 아니라 처음 잘못된 곳을 고칩니다.** [[#참고문헌 2|2)]]

생기면 안 되는 상태를 막는 검사는 버그를 숨깁니다.

원문: “Deliver in the order that proves the work: the failing test first, then the fix.”

**sequence-verifiable-units: 단위마다 green을 확인하고 넘어갑니다.** [[#참고문헌 3|3)]]

도구가 고쳐도 단위마다 확인합니다. 기록의 순서가 검토자에게 증거가 됩니다.

원문: “Keep a test that catches the first edit and survives the second. Rewrite or delete the rest.”

**test-behavior-not-implementation: 동작을 깨면 실패하고 내부만 바꾸면 통과하는 테스트만 남깁니다.** [[#참고문헌 4|4)]]

원문: “Ask "why not double?"”

**explain-the-number: 병목을 실행 중 프로파일이나 카운터로 밝힙니다.** [[#참고문헌 5|5)]]

코드를 읽고 한 짐작은 병목이 아닙니다. 숫자 옆에 실행 횟수, 편차, 병목을 남깁니다.

원문: “Verification is the slowest step in most agent work, because it's the step that usually waits on a human.”

**가이드 6장: 에이전트가 검증할 수 있게 만들면 사람이 병목에서 빠집니다.** [[#참고문헌 6|6)]]

## 다섯 원칙 한눈에

| 원칙 | 발동 조건 | 증거로 친다 | 증거로 치지 않는다 |
| --- | --- | --- | --- |
| prove-it-works | 일을 마친 뒤 완료를 선언하기 전 | 기능을 실행한 결과, 실제로 읽은 값, 살펴본 diff | 파일 수정 시각, 자기 보고, 캐시된 출력, “컴파일된다” |
| fix-root-causes | 디버깅할 때 | 재현, 계측해서 읽은 실제 상태, 처음 잘못된 곳 | 정당하지 않은 상태를 덮은 검증 코드·재시도·삼킨 오류 덕분에 사라진 증상 |
| sequence-verifiable-units | 여러 단계로 된 일(스윕, 마이그레이션, 비슷한 수정의 연속), 커밋·PR을 쌓는 순서 | 단위마다 돌린 확인, 실패 다음에 수정이 오는 기록 | 도구가 고쳤다는 사실만으로 건너뛴 단위 확인 |
| test-behavior-not-implementation | 테스트를 쓰거나 고치거나 남길지 정할 때 | 동작을 깨면 실패하고 내부만 바꾸면 통과하는 테스트 | 동작이 깨져도 통과하는 테스트, 내부 보조 함수 호출 여부를 검사하는 테스트 |
| explain-the-number | 측정하기 전, 잰 숫자를 믿거나 보고하거나 근거로 삼기 전 | 실행 중 프로파일·카운터로 밝힌 병목, 실행 횟수와 편차를 함께 적은 숫자 | 코드를 읽고 짐작한 병목, 편차보다 작은 차이 |

## 원칙이 절차로 옮겨진 곳

- **버그 수정 플레이북.** 같은 표면에서 재현하고 원인을 증거로 좁힌 뒤 같은 표면에서 처음 재현이 통과하는지 확인한다. 실패하는 재현을 수정보다 먼저 커밋하고 플레이북은 이것을 sequence-verifiable-units의 표준 예라고 부른다. 답에는 실패하다 통과하는 재현 출력을 그대로 붙인다. [[#참고문헌 7|7)]]
- **benchmark-checklist.** explain-the-number의 실행 형태. 일곱 질문(왜 두 배가 아닌가, 운영처럼 튜닝했나, 물리 한계를 넘지 않나, 오류는 없었나, 번갈아 돌려도 재현되나, 사용자가 기다리는 전체 경로에서 의미가 있나, 측정 구간 안에서 일이 실제로 일어났나)에 실행 증거로 답하고 빨라짐, 느려짐, 차이 없음, 판단 불가로 판정한다. [[#참고문헌 8|8)]]
- **확인하지 못했다면.** 좋은 답은 “판단 불가”라고 말한다. 증거 없이 자신만만한 답은 경고 신호다. [[#참고문헌 9|9)]]

## 배경지식

- **블랙박스 테스트와 리팩터링 내성.** 사용자가 부르는 방식 그대로 공개 API로 테스트하면 내부를 리팩터링해도 요구 사항이 바뀌지 않는 한 테스트를 고칠 일이 없다(Software Engineering at Google 12장). test-behavior-not-implementation과 같은 방향. [[#참고문헌 10|10)]]
- **결함, 감염, 실패.** 코드의 결함이 실행되면 상태가 잘못되고 그것이 퍼져 겉으로 보이는 실패가 된다(Zeller, The Debugging Book). fix-root-causes의 “처음 잘못한 곳”은 이 사슬의 앞쪽. [[#참고문헌 11|11)]]
- **능동 벤치마킹.** 벤치마크가 도는 동안 분석해 의도한 것을 재는지 확인하고 진짜 제한 요인을 찾는다(Gregg). explain-the-number의 “왜 두 배가 아닌가”와 겹친다. [[#참고문헌 12|12)]]

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

## 비용과 한계

- **원문:** prove-it-works 파일에는 비용에 따른 예외 조항이 없고 확인을 못 했으면 “판단 불가”라고 말한다. 비용을 따지는 문장은 증명 수단 쪽에 있다. 버그 수정 플레이북은 테스트가 비싸거나 통합이 무겁거나 불분명하면 실패하는 테스트를 먼저 쓰는 절차를 건너뛰고 tdd는 운영 환경에만 있는 상태가 필요할 때처럼 테스트를 만들기 어려우면 가장 가까운 확인을 쓰게 한다. blast-radius는 싼 만큼 내려가고 어디서 멈췄는지 말하라고 요구한다. 프로토타입 플레이북은 검증 기준이 뒤집히는 유일한 플레이북이다. [[#참고문헌 7|7)]] [[#참고문헌 13|13)]] [[#참고문헌 14|14)]] [[#참고문헌 15|15)]]
- **해석:** 원문이 비용을 봐주는 곳은 증명의 수단이고 판단 불가를 통과로 치지는 않는다. 실제 환경 확인이 위험하거나 비싼 변경에서는 판단 불가가 되풀이될 수 있다.
- 판단 단계 질문: 내 프로젝트에서 실제 확인이 어려운 변경은 무엇이고 그때는 어느 단계까지 내려간 증거로 내보낼 것인가?

[수업](../lessons/0006-pstack-what-counts-as-proof.html) · [수업 질문](../lessons/0006-pstack-what-counts-as-proof.html#recall) · [HTML 복습 노트](../reference/0006-pstack-what-counts-as-proof.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**prove-it-works 전문**  
“Apply after completing a task, before declaring done.” · 일을 마친 뒤 완료를 선언하기 전에 적용하라. (3번째 줄 설명의 첫 문장)  
본문은 9번째 줄 세 문장과 11번째 줄 세 문장이 전부다. 본문 인용은 9번째 줄의 첫째·둘째 문장과 셋째 문장. [skills/principle-prove-it-works/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-prove-it-works/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-prove-it-works/SKILL.md#L1-L11)

### 참고문헌 2

**fix-root-causes 전문**  
“If it should never exist, a check there hides the bug, so find what produced it.” · 그 상태가 생기면 안 되는 것이라면 거기 넣은 검사는 버그를 숨긴다. 그러니 그 상태를 만든 곳을 찾아라. (12번째 줄의 셋째 문장)  
본문 인용은 9번째 줄 두 문장과 3번째 줄 설명의 셋째 문장. 규칙 네 줄은 11번째 줄부터 14번째 줄까지. [skills/principle-fix-root-causes/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-fix-root-causes/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-fix-root-causes/SKILL.md#L1-L14)

### 참고문헌 3

**sequence-verifiable-units 전문**  
“order delivery so the sequence proves itself to a reviewer.” · 순서 자체가 검토자에게 스스로 증명하도록 내보낼 순서를 정하라. (3번째 줄 설명의 마지막 문장 뒷부분)  
본문은 9번째 줄 한 문장, 11번째 줄 두 문장, 13번째 줄 네 문장이 전부다. [skills/principle-sequence-verifiable-units/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-sequence-verifiable-units/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-sequence-verifiable-units/SKILL.md#L1-L13)

### 참고문헌 4

**test-behavior-not-implementation 전문**  
“Apply when you write, change, or keep a test.” · 테스트를 쓰거나 고치거나 남길 때 적용하라. (3번째 줄 설명의 첫 문장)  
정의는 9번째 줄 두 문장, 두 가상 수정은 11번째 줄부터 14번째 줄까지, 남길 테스트와 쓰는 법은 16번째 줄 일곱 문장. [skills/principle-test-behavior-not-implementation/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-test-behavior-not-implementation/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-test-behavior-not-implementation/SKILL.md#L1-L16)

### 참고문헌 5

**explain-the-number 전문**  
“For an eval result, ask whether every run did the task, whether the gap holds across trials and models, and whether the scenario matters.” · eval 결과라면 모든 실행이 과제를 했는지, 차이가 여러 시도와 모델에서 유지되는지, 그 시나리오가 중요한지 물어라. (14번째 줄의 둘째 문장)  
본문 인용은 3번째 줄 설명의 두 문장. 규칙 네 줄은 9번째 줄부터 12번째 줄까지, benchmark-checklist로 보내는 문장은 14번째 줄의 첫 문장. [skills/principle-explain-the-number/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-explain-the-number/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-explain-the-number/SKILL.md#L1-L14)

### 참고문헌 6

**검증은 가장 느린 단계**  
“Skip it, and running more agents only gets you more unchecked work to review.” · 검증을 건너뛰면 에이전트를 더 돌려도 검토할 미확인 결과만 늘어난다.  
5번째 줄의 셋째 문장. 본문 인용은 같은 줄의 첫째·둘째 문장. “컴파일된다”는 증거가 아니라는 말은 3번째 줄의 첫 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L3-L5)

### 참고문헌 7

**버그 수정 플레이북**  
“This is the canonical **sequence-verifiable-units** principle skill, the failing test first and the fix on top.” · 이것이 sequence-verifiable-units 원칙의 표준 예다. 실패하는 테스트가 먼저, 수정은 그 위에. (12번째 줄)  
이중 안전장치 문장은 5번째 줄의 셋째·넷째 문장. 여섯 단계는 7번째 줄부터 13번째 줄까지, 단위 테스트의 한계는 10번째 줄 4단계의 마지막 문장, 테스트가 비싸면 건너뛰라는 문장(“Skip it when the test would be expensive, integration-heavy, or unclear.”)은 11번째 줄의 셋째 문장, 답변 형식은 15번째 줄. [skills/poteto-mode/playbooks/bug-fix.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/bug-fix.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/bug-fix.md#L5-L15)

### 참고문헌 8

**잰 숫자를 benchmark-checklist로 따지기**  
“A before-and-after number is the easiest evidence to get wrong by accident.” · 전후 숫자는 실수로 틀리기 가장 쉬운 증거다. (33번째 줄의 첫 문장, 둘째 문장이 세 가지 예를 든다)  
일곱 질문은 41번째 줄부터 47번째 줄까지. 이 원칙의 실행 형태라는 말은 49번째 줄의 마지막 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L33-L49)

### 참고문헌 9

**변경에 맞는 확인**  
“If a check couldn't run, a good reply says "inconclusive". A confident reply without evidence is a warning sign.” · 확인을 돌리지 못했다면 좋은 답은 “판단 불가”라고 말한다. 증거 없이 자신만만한 답은 경고 신호다. (17번째 줄의 셋째·넷째 문장)  
변경별 확인 목록은 19번째 줄부터 25번째 줄까지. 결과물로 증거를 달라는 문장은 27번째 줄의 첫 문장, 본문 인용은 같은 줄의 셋째 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L17-L27)

### 참고문헌 10

**배경지식: 공개 API로 테스트하기**  
“write tests that invoke the system being tested in the same way its users would” · 사용자가 부르는 방식 그대로 테스트 대상 시스템을 부르는 테스트를 써라.  
“the ideal test is unchanging: after it’s written, it never needs to change unless the requirements of the system under test change” · 이상적인 테스트는 바뀌지 않는다. 한번 쓰면 테스트 대상 시스템의 요구 사항이 바뀌지 않는 한 고칠 필요가 없다.  
Erik Kuefler, “Unit Testing”, 『Software Engineering at Google』(Titus Winters·Tom Manshreck·Hyrum Wright 엮음, O’Reilly, 2020) 12장. “Strive for Unchanging Tests”, “Test via Public APIs”, “Test State, Not Interactions” 절. [abseil.io/resources/swe-book/html/ch12.html](https://abseil.io/resources/swe-book/html/ch12.html) (2026-12-13 확인)

### 참고문헌 11

**배경지식: 결함에서 실패까지**  
“The defect in the code causes a fault in the state when executed.” · 코드의 결함은 실행될 때 상태의 결함을 일으킨다.  
“Fix the problem, not the symptom” · 증상이 아니라 문제를 고쳐라.  
Andreas Zeller, 『The Debugging Book』, “Introduction to Debugging” 장. 같은 장이 결함(defect), 감염(infection, 상태의 결함), 실패(failure, 겉으로 보이는 오류)를 정의한다. [debuggingbook.org/html/Intro_Debugging.html](https://www.debuggingbook.org/html/Intro_Debugging.html) (2026-12-13 확인)

### 참고문헌 12

**배경지식: 능동 벤치마킹**  
벤치마크가 도는 동안 다른 도구로 성능을 분석해 “that the benchmark tests what you intend it to”(벤치마크가 의도한 것을 재는지)를 확인하고 시스템이나 벤치마크 자체의 “true limiters”(진짜 제한 요인)를 찾는다. 수동적 벤치마크 결과는 거의 매번 틀리거나 오해를 부른다고 본다.  
Brendan Gregg, “Active Benchmarking”(2014-04-20 마지막 수정). [brendangregg.com/activebenchmarking.html](https://www.brendangregg.com/activebenchmarking.html) (2026-12-13 확인)

### 참고문헌 13

**tdd 스킬: 테스트가 비현실적일 때**  
“If the available test would require broad harness setup, brittle mocks, slow end-to-end infrastructure, production-only state, vague reproduction steps, or large unrelated fixture churn, skip adding a new test and use the closest useful verification instead.” · 쓸 수 있는 테스트가 넓은 하네스 설정, 깨지기 쉬운 목, 느린 종단 간 인프라, 운영 환경에만 있는 상태, 모호한 재현 절차, 관련 없는 고정 데이터의 대량 변경을 요구하면 새 테스트를 더하지 말고 가장 가까운 쓸모 있는 확인을 대신 쓰라.  
11번째 줄의 둘째 문장. [skills/tdd/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/tdd/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/tdd/SKILL.md#L9-L26)

### 참고문헌 14

**blast-radius의 확신 단계**  
“For each fact the change's safety depends on, get it as far down this list as is cheap, and say where it stopped.” · 변경의 안전이 기대는 사실마다 싼 만큼 이 목록 아래로 내려가고 어디서 멈췄는지 말하라.  
21번째 줄. 다섯 단계는 23번째 줄부터 27번째 줄까지. [skills/blast-radius/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/blast-radius/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/blast-radius/SKILL.md#L21-L27)

### 참고문헌 15

**프로토타입 플레이북의 예외**  
“The one playbook where the Laziness Protocol's "smallest change" and the verification bar invert.” · Laziness Protocol의 “가장 작은 변경”과 검증 기준이 뒤집히는 유일한 플레이북.  
5번째 줄의 첫 문장. [skills/poteto-mode/playbooks/prototype.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/prototype.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/prototype.md#L5-L11)
