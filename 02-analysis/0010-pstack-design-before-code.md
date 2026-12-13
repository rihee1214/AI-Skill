# 8장 · 코드보다 먼저 설계하기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

설계 도구 넷과 플레이북 둘은 처음 시도한 설계가 그대로 굳어지는 일을 각기 다른 단계에서 막습니다. 대부분의 변경에는 하나도 필요 없습니다. 필요할 때는 poteto-mode가 사다리에 정해진 기준에 따라 알아서 부릅니다. architect는 코드를 쓰기 전에 설계안 두 개를 그립니다. 상태를 한 곳에서만 관리하고 호출하는 쪽이 알아야 할 내용이 가장 적은 안을 고릅니다. arena는 같은 지시를 후보 여럿에게 주고 미리 정한 채점 기준으로 기본안을 선택한 뒤 진 후보마다 장점 한두 가지를 반영합니다. 채점자는 주 대화와 벤더가 달라야 해서 그런 모델이 없는 Claude Code 기본 설정에서는 주 대화가 채점 없이 직접 고릅니다. swarm은 일을 조각이나 경주로 나누고 PASS, ISSUES, BLOCKED 보고를 모아 보고서 하나로 돌려줍니다. 기본안을 고르거나 다른 후보의 장점을 반영하지 않습니다. 결과가 빠진 조각은 미완료로 남깁니다. interrogate는 실행으로 증명된 실패만 모두 더해 보고하고 고치지 않습니다. Prototype은 버릴 시안으로 결정을 내리게 하고 Multi-phase plan은 설계가 정해진 뒤에 PR마다 증거 칸이 있는 계획을 씁니다.

## 기억할 원문

원문: “One attempt at a hard design locks in the first shape the model thought of.”

**네 도구가 막으려는 문제입니다.** [[#참고문헌 1|1)]]

그래도 대부분의 변경에는 하나도 필요 없고 poteto-mode가 사다리에 따라 부릅니다.

원문: “pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least.”

**architect. 코드 전에 시스템을 따라가 모양 두 개를 그리고 이 세 기준으로 고릅니다.** [[#참고문헌 2|2)]]

우회가 되풀이되면 다시 설계합니다.

원문: “Every candidate gets the same prompt, so the prompt is the contract.”

**arena. 채점 기준은 띄우기 전에 정하고 후보에게 보여 주지 않습니다.** [[#참고문헌 3|3)]]

느낌이 아니라 기준별 점수로 기본안을 선택하고 진 후보마다 장점 한두 가지를 손으로 반영합니다.

원문: “The judge is never from the parent's vendor, and Fable counts as Claude for that check, so use the first entry from another vendor.”

**채점자는 주 대화와 벤더가 달라야 합니다.** [[#참고문헌 4|4)]] [[#참고문헌 5|5)]] [[#참고문헌 11|11)]] [[#참고문헌 12|12)]]

Claude Code 기본 설정에서는 Gemini 자리가 주 대화 모델(inherit-parent)이 되고 이 값은 채점하지 않습니다. 그래서 주 대화가 채점 없이 기본안을 고릅니다.

원문: “It does not use the base-selection and grafting ceremony.”

**swarm. 조각을 나눠 훑거나 고르는 규칙을 미리 정한 경주를 돌리고 PASS, ISSUES, BLOCKED 보고를 모읍니다.** [[#참고문헌 6|6)]]

결과가 빠진 조각은 통과로 치지 않고 미완료로 남깁니다.

원문: “A finding survives only when a run proves it.”

**interrogate. 돌려 보지 않은 스타일, 이름, 구조, 나중에야 문제가 될 위험은 빼고 다시 돌려 실패가 보이는 발견만 모두 더해 보고합니다.** [[#참고문헌 7|7)]]

고치지는 않습니다.

## 설계 사다리

| 상황 | 쓸 것 |
| --- | --- |
| 끝난 작은 변경인데 확신이 서지 않을 때 | interrogate만 |
| 함수 경계를 넘거나 상태의 주인을 옮기는 변경 | architect. 크거나 의견이 갈리는 설계면 arena가 따라온다. |
| 이름, 형식, 알고리즘처럼 독립된 시도 여럿이 도움이 되는 단독 결정 | arena를 바로 |
| 확인할 칸이 많은 표, 나란한 검사 여러 개, 갈래를 정해 둔 경주 | swarm |
| 배치, 타이밍, 접근 방식처럼 돌려 보면 답이 나오는 열린 질문 | 토론이 아니라 시제품(Prototype 플레이북) |
| 의견이 갈리고 뒤집기 비싼 설계 | architect 다음, 내보내기 전에 interrogate |
| PR 여러 개에 걸치는 일 | 설계가 정해진 뒤에 쓰는 계획(Multi-phase plan 플레이북) |

가이드 4장의 일곱 칸 전부입니다. [[#참고문헌 8|8)]]

## arena와 swarm

|  | arena | swarm |
| --- | --- | --- |
| 지시 | 모든 후보에게 같은 지시 | 조각마다 다른 지시, 또는 갈래마다 같은 지시 |
| 목적 | 좋은 결과물 하나를 합쳐 만들기 | 빠짐없는 확인, 또는 규칙에 따른 승자 |
| 단계 | 틀 잡기, 띄우기, 교차 채점, 기본안 선택, 장점 반영, 검증 | 틀 잡기, 띄우기, 모으기, 보고 |
| 돌려주는 것 | 합친 결과물과 종합 메모 | 결과 표가 있는 보고서 하나 |

## 설계를 다루는 플레이북 둘

- **Prototype.** 책임질 것은 코드가 아니라 설계 결정이고 시제품은 버릴 도구입니다. 결정할 것이 없으면 시제품도 없습니다. 변형을 전환 장치 하나 뒤에 두고 스크린숏이나 관찰로 고릅니다. 가이드는 시제품을 코드로 하는 계획이라고 부릅니다. [[#참고문헌 9|9)]]
- **Multi-phase plan.** pstack에는 일부러 계획 스킬이 없고 계획은 설계가 정해진 뒤에 씁니다. 한두 파일에 접근이 뻔하면 계획을 건너뜁니다. 계획이 결과물이며 PR마다 단위, 실제 화면, 성능 칸이 모두 체크돼야 검증된 것으로 봅니다. 테스트만으로는 부족합니다. [[#참고문헌 10|10)]]

## 배경지식

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다. pstack 원문은 Fowler를 언급하지 않습니다.

- **사전 설계와 진화 설계.** Fowler는 계획된 설계의 첫 약점으로 프로그래밍하며 부딪칠 문제를 미리 다 생각해 낼 수 없다는 점을 꼽으면서도, 짧은 설계 회의를 하고 그 결과를 스케치로 대하라고 권합니다. 코드를 쓰며 다시 설계할 길을 열어 둔 architect와 닮았습니다(해석). [[#참고문헌 13|13)]]
- **설계 보상선.** 설계한 쪽의 누적 기능이 설계하지 않은 쪽을 앞지르는 지점입니다. 첫 출시가 그 선 아래라면 속도를 위해 설계 품질을 양보할 만할 수도 있다고 Fowler는 적습니다. [[#참고문헌 14|14)]]

## 비용과 한계

- **원문:** architect는 바로 코드로 가면 잘못된 모양이 굳을 사소하지 않은 일에 쓰고, 대부분의 변경에는 설계 도구가 하나도 필요 없습니다. 결정이 중요할 때 후보를 늘리고 아닐 때 줄이며, swarm은 병렬이 범위를 넓히거나 독립된 검사를 경주시킬 수 있을 때 씁니다. [[#참고문헌 2|2)]] [[#참고문헌 5|5)]] [[#참고문헌 6|6)]] [[#참고문헌 8|8)]]
- **해석:** 한 함수 안의 수정이나 돌려 봐야 답이 나오는 질문에서는 사전 설계가 지연이 됩니다. arena의 후보 N개는 모든 후보를 읽고 장점을 반영하는 시간까지 더하므로 되돌리는 비용이 더 클 때만 남는 장사입니다. swarm은 조각이 얽혀 있으면 지시와 모으기 비용이 늘어납니다.

판단 단계에서 다룰 질문: 내 작업에서 “뒤집기 비싼 결정”은 무엇이고, 그 비용이 후보 여럿을 돌리는 비용보다 정말 클까요?

[수업](../lessons/0010-pstack-design-before-code.html) · [수업 질문](../lessons/0010-pstack-design-before-code.html#recall) · [HTML 복습 노트](../reference/0010-pstack-design-before-code.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**한 번의 시도는 첫 모양을 굳힌다**  
“One attempt at a hard design locks in the first shape the model thought of.” · 어려운 설계를 한 번만 시도하면 모델이 처음 떠올린 모양이 굳어 버린다.  
3번째 줄의 첫 문장. 두 실수와 코드로 계획하라는 말은 5번째 줄. [docs/guide/04-design.md](../01-originals/cursor--pstack/files/pstack/docs/guide/04-design.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/04-design.md#L3-L5)

### 참고문헌 2

**architect 전문**  
“non-trivial work where jumping to code would lock in the wrong shape” · 바로 코드로 뛰어들면 잘못된 모양이 굳을 사소하지 않은 일.  
3번째 줄 설명의 끝부분. 본문은 9번째 줄과 11번째 줄. [skills/architect/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/architect/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/architect/SKILL.md#L1-L11)

### 참고문헌 3

**arena 머리말과 A단계**  
“pick a base, graft the strongest parts of the losers into it.” · 기본안을 선택하고 진 후보의 가장 나은 부분을 가져와 합쳐라.  
3번째 줄 설명의 첫 문장 뒷부분. 계약 문장은 13번째 줄. [skills/arena/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/arena/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/arena/SKILL.md#L1-L18)

### 참고문헌 4

**arena B·C단계**  
“If a candidate produces no output, proceed with N-1 and note the dropout.” · 결과를 내지 못한 후보가 있으면 N-1개로 진행하고 그 후보가 빠졌다고 기록하라.  
24번째 줄. 채점자 규칙은 28번째 줄의 둘째 문장. [skills/arena/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/arena/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/arena/SKILL.md#L20-L28)

### 참고문헌 5

**가이드의 arena 절**  
“A read-only judge from a different model vendor scores every candidate against a rubric.” · 다른 벤더의 읽기 전용 채점자가 모든 후보를 채점 기준으로 점수 매긴다.  
25번째 줄의 셋째 문장. 채점자를 건너뛰는 문장은 넷째 문장, 결정이 중요할수록 후보를 늘리라는 문장은 41번째 줄, 예시 요청은 44번째 줄. [docs/guide/04-design.md](../01-originals/cursor--pstack/files/pstack/docs/guide/04-design.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/04-design.md#L19-L45)

### 참고문헌 6

**가이드의 swarm 절**  
“Reach for it when parallelism buys coverage or lets independent checks race.” · 병렬로 돌려 범위를 넓히거나 독립된 검사를 경주시킬 수 있을 때 써라.  
55번째 줄의 첫 문장. 본문 인용은 같은 줄의 마지막 문장, 예시 요청은 50번째 줄. [docs/guide/04-design.md](../01-originals/cursor--pstack/files/pstack/docs/guide/04-design.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/04-design.md#L47-L55)

### 참고문헌 7

**interrogate 머리와 공격 지시**  
“Prove each finding with a run against the real code, such as a failing test, a repro script, or command output that shows the wrong behavior.” · 발견마다 실패하는 테스트, 재현 스크립트, 잘못된 동작을 보여 주는 명령 출력처럼 실제 코드에 대고 돌린 실행으로 증명하라.  
19번째 줄의 둘째 문장. 첫 문단은 9번째 줄, 틀 잡기는 13번째 줄, 띄우기는 17번째 줄. [skills/interrogate/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/interrogate/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/interrogate/SKILL.md#L1-L19)

### 참고문헌 8

**설계 사다리**  
“Most changes need none of it.” · 대부분의 변경에는 하나도 필요 없다.  
115번째 줄의 셋째 문장. 사다리는 117번째 줄부터 123번째 줄까지, poteto-mode 설명은 125번째 줄. [docs/guide/04-design.md](../01-originals/cursor--pstack/files/pstack/docs/guide/04-design.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/04-design.md#L113-L125)

### 참고문헌 9

**Prototype 플레이북 전문**  
“The prototype is a throwaway instrument.” · 시제품은 쓰고 버리는 도구다.  
3번째 줄의 둘째 문장. 본문 인용은 3번째 줄의 첫 문장. [skills/poteto-mode/playbooks/prototype.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/prototype.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/prototype.md#L1-L14)

### 참고문헌 10

**Multi-phase plan 플레이북 전문**  
“Tests alone are not sufficient verification.” · 테스트만으로는 검증이 충분하지 않다.  
8번째 줄의 첫 문장. 본문 인용은 3번째 줄. [skills/poteto-mode/playbooks/multi-phase-plan.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md#L1-L11)

### 참고문헌 11

**Claude Code의 모델 대응표**  
“so the agent runs on the session model, and say so.” · 그러면 에이전트가 세션 모델로 돈다. 그렇다고 말하라.  
36번째 줄의 뒷부분. 모델 값은 35번째 줄, 기본값 대응은 46번째 줄. [docs/harness/claude-code.md](../01-originals/cursor--pstack/files/pstack/docs/harness/claude-code.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/harness/claude-code.md#L31-L46)

### 참고문헌 12

**setup-pstack의 검토단 규칙**  
“Fable and the other Claude models are one vendor.” · Fable과 다른 Claude 모델은 한 벤더다.  
40번째 줄의 여덟째 문장. 다음 문장이 inherit-parent는 채점하지 않는다고 적는다. 기본값은 64번째 줄부터 67번째 줄까지. [skills/setup-pstack/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/setup-pstack/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/setup-pstack/SKILL.md#L40-L67)

### 참고문헌 13

**Martin Fowler, “Is Design Dead?” (2000년 7월 발표, 2004년 5월 개정)**  
“The first fault is that it's impossible to think through all the issues that you need to deal with when you are programming.” · 첫 약점은 프로그래밍할 때 다뤄야 할 문제를 미리 다 생각해 낼 수 없다는 것이다.  
“treat the resulting design as a sketch, not as a final design” · 그렇게 나온 설계를 최종안이 아니라 스케치로 대하라. [martinfowler.com/articles/designDead.html](https://martinfowler.com/articles/designDead.html) · 2026-12-13 열람

### 참고문헌 14

**Martin Fowler, “Design Stamina Hypothesis” (2007년 6월 20일)**  
“If the functionality for your initial release is below the design payoff line, then it may be worth trading off design quality for speed” · 첫 출시의 기능이 설계 보상선 아래라면 속도를 위해 설계 품질을 양보할 만할 수도 있다. [martinfowler.com/bliki/DesignStaminaHypothesis.html](https://martinfowler.com/bliki/DesignStaminaHypothesis.html) · 2026-12-13 열람
