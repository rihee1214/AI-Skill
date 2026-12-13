# 판단 단계 개관 · 이 설계는 언제 이득이고 언제 짐이 되나

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

판단 단계에서는 앞서 살펴본 설계가 언제 도움이 되고 언제 부담이 되는지 따집니다. 설계 하나를 두고 여섯 가지 질문을 던집니다. 판단의 근거는 원문이 밝힌 이유, 우리가 추론한 효과, 실제로 확인한 결과의 세 층으로 나눕니다. 아직 실제로 확인한 결과는 없습니다. 실행 기록을 정해 둔 기준과 비교해야 이 설계의 효과를 확인할 수 있습니다. 이해 단계에서 나온 질문 27개를 여섯 주제로 나눴습니다. 이 가운데 다음 수업에서 다룰 주제를 고를 수 있습니다.

## 판단의 틀

여섯 질문: ① 문제 ② 배경지식 ③ 작성자의 선택 ④ 구현 ⑤ 트레이드오프 ⑥ 판단. ①~⑤는 이해 단계에서 대부분 답했고 판단 단계는 ⑥을 새로 답합니다.

- **원문** 작성자가 밝힌 이유: 원문에 직접 적힌 이유와 제동 장치.
- **해석** 우리가 추론한 효과: 원문을 읽고 예상한 이득과 비용. 아직 측정하지 않았습니다.
- **확인** 실제로 확인한 결과: 에이전트를 실행하면서 관찰하거나 측정한 결과.

poteto-mode가 답변의 주장마다 ‘측정함·추론함·추측’을 표시하게 하는 규칙과 닮았습니다(해석). [[#참고문헌 1|1)]]

## 예: never-block-on-the-human

**코드 변경은 되돌릴 수 있고 검토할 수 있으므로, 잘못된 결정의 비용은 대개 멈춰 서는 비용보다 작다.** [[#참고문헌 2|2)]]

- **원문** 되돌릴 수 있고 검토할 수 있다는 사실과 ‘대개’ 더 싸다는 비교. 되돌릴 수 없는 행동과 제품 방향은 빠져 있으며 몇 시간짜리 실행에는 확인 지점을 한 번 둡니다. [[#참고문헌 3|3)]]
- **해석** 잘못된 방향으로 쓴 시간과 검토자의 주의는 되돌릴 수 없습니다. 방향이 분명하고 한 번 틀려도 피해가 작으며 나중에 검토할 시간이 있을 때 이득일 것으로 보입니다.
- **확인** 비어 있습니다. show-me-your-work 기록의 결과 칸으로 묻지 않고 진행한 결정이 몇 번 되돌려졌는지 센 다음 ‘물었다면 기다렸을 시간’과 견주는 것이 앞으로의 과제입니다. [[#참고문헌 4|4)]]

## 판단 지도

묶음은 원문의 분류가 아니라 이 과정의 해석입니다. 질문 전체와 출처 링크는 [수업의 전체 목록](../lessons/0015-pstack-judgment-overview.html#map-all)에 있습니다.

**A · 얼마나 만들고 언제 무겁게 갈까** (7개 · 개관, 1, 2, 3, 7, 8장)

- 내 작업에서 이 보고 형식은 몇 단계짜리 일부터 비용보다 이득이 클까? [개관](../lessons/0001-pstack-philosophy.html#cost)
- 내 저장소에서 “사소하지 않은 일”의 선은 어디일까요? [1장](../lessons/0003-pstack-how-much-to-build.html#tradeoff)
- 어떤 변경이 “새 요구”라서 다시 짤 일인지, 작게 고칠 일인지 무엇으로 가를까요? [2장](../lessons/0004-pstack-when-to-redesign.html#tradeoff)
- 시제품 여럿의 비용이 결정을 되돌리는 비용보다 클 때는 언제일까요? [2장](../lessons/0004-pstack-when-to-redesign.html#tradeoff)
- 평범한 코드로 충분한 곳과 둘째 불리언이 이미 생긴 곳을 내 코드에서 어떻게 가를까요? [3장](../lessons/0005-pstack-where-state-lives.html#tradeoff)
- 내가 이 코드를 이미 이해한다고 말하려면 무엇을 확인해야 할까요? [7장](../lessons/0009-pstack-understand-first.html#cost)
- 내 작업에서 “뒤집기 비싼 결정”은 무엇이고, 그 비용이 후보 여럿을 돌리는 비용보다 정말 클까요? [8장](../lessons/0010-pstack-design-before-code.html#tradeoff)

**B · 증거는 어디까지** (6개 · 개관, 1, 4, 9, 10장)

- 적힌 ‘바뀐 선택’이 사실인지 확인하려면 답변 말고 무엇을 더 봐야 할까? [개관](../lessons/0001-pstack-philosophy.html#cost)
- 동작을 고정해 둘 테스트가 없는 코드에서 빼기는 어디까지 믿을 수 있을까요? [1장](../lessons/0003-pstack-how-much-to-build.html#tradeoff)
- 내 프로젝트에서 실제 확인이 어려운 변경은 무엇이고 그때는 어느 단계까지 내려간 증거로 내보낼 것인가요? [4장](../lessons/0006-pstack-what-counts-as-proof.html#tradeoff)
- 재현이 어려운 버그에서 증거 요구는 어디까지가 적당할까요? [9장](../lessons/0011-pstack-build-and-clean.html#tradeoff)
- 검증 스킬을 만들고 매일 유지하는 값이 그것으로 아끼는 사람의 확인 시간보다 커지는 프로젝트는 어떤 모습일까요? [10장](../lessons/0012-pstack-prove-and-ship.html#tradeoff)
- 원문의 적용 조건만으로 형식 검증과 테스트 사이를 가를 수 있을까요? [10장](../lessons/0012-pstack-prove-and-ship.html#tradeoff)

**C · 자율과 확인의 경계** (4개 · 5, 8, 11장)

- 묻지 않고 진행하는 자율이 잘못된 방향의 작업량을 늘리는 때는 언제일까요? [5장](../lessons/0007-pstack-delegation-and-lessons.html#tradeoff)
- 조각이 독립적인지는 띄우기 전에 어떻게 알까요? [8장](../lessons/0010-pstack-design-before-code.html#tradeoff)
- 방향이 틀렸음을 이른 반복에서 알아채려면 확인 지점을 어디에 둬야 할까요? [11장](../lessons/0013-pstack-run-unattended.html#tradeoff)
- 아침 점검이 Attention 절 몇 줄로 끝나는 일과 diff 전체를 다시 읽어야 하는 일은 무엇이 가를까요? [11장](../lessons/0013-pstack-run-unattended.html#tradeoff)

**D · 검사와 규칙을 얼마나 쌓을까** (3개 · 5, 12장)

- 자동 검사 규칙이 너무 많아지면 어떤 문제가 생길까요? [5장](../lessons/0007-pstack-delegation-and-lessons.html#tradeoff)
- 내 저장소에서 검사 하나를 더하는 비용과 같은 실수를 손으로 바로잡는 비용은 언제 뒤집힐까요? [12장](../lessons/0014-pstack-make-it-yours.html#tradeoff)
- 작은 스킬 수정에도 눈가림 평가를 매번 돌려야 할까요? [12장](../lessons/0014-pstack-make-it-yours.html#tradeoff)

**E · 입구 하나로 모을까** (4개 · 구조 개관, 6장)

- 내 작업이 대부분 플레이북 22개 가운데 하나에 들어맞는가? [구조 개관](../lessons/0002-pstack-architecture.html#tradeoff)
- 들어맞지 않는 일이 잦다면 입구 하나에 라우팅을 몰아준 구조가 여전히 이득인가? [구조 개관](../lessons/0002-pstack-architecture.html#tradeoff)
- 내 요청 가운데 분류가 흔들릴 만한 것은 무엇이고, 그때 어떤 말을 넣어 고정할까? [6장](../lessons/0008-pstack-entry-and-playbooks.html#costs)
- 플레이북 수가 늘어날 때 고르는 비용을 줄이는 쪽은 분류표일까, 지금처럼 요청을 읽는 방식일까? [6장](../lessons/0008-pstack-entry-and-playbooks.html#costs)

**F · 이유와 옛것을 어디에 남길까** (3개 · 3, 7, 9장)

- 옛 API를 한 번에 지울 수 없으면 무엇을 남길까요? [3장](../lessons/0005-pstack-where-state-lives.html#tradeoff)
- why가 기록에 이유가 없다고 답하면 고쳐도 된다는 근거는 어디서 찾을까요? [7장](../lessons/0009-pstack-understand-first.html#cost)
- 지운 주석이 담던 “왜”는 어디에 남겨야 할까요? [9장](../lessons/0011-pstack-build-and-clean.html#tradeoff)

## 배경지식

Tan이 참고했다는 뜻이 아니라, 판단의 틀을 이해하는 데 도움이 되는 연관 개념입니다. pstack 원문은 이들을 언급하지 않습니다.

- Nygard의 ADR: 결과 절에는 긍정적인 결과만이 아니라 모든 결과를 적는다. [[#참고문헌 5|5)]]
- Fowler의 설계 지구력 가설: 설계의 이득을 스스로 ‘가설’이라 불렀다. 생산성도 설계 품질도 잴 수 없어 시험하기 어렵다. [[#참고문헌 6|6)]]

## 비용과 한계

- **원문** Tan은 poteto-mode를 “내 스타일”이라 부릅니다. 판단은 늘 ‘내 작업에서’라는 조건을 답니다. [[#참고문헌 7|7)]]
- **해석** 원문만으로는 효과를 확인할 수 없습니다. 해석이 원문처럼 읽히거나 비용 쪽으로 기울 위험이 있습니다. 실행 기록도 몇 번의 관찰이라 넓히기 어렵습니다. 비교 기준이 없으면 숫자가 아무것도 말해 주지 않습니다.

[수업 질문](../lessons/0015-pstack-judgment-overview.html#recall) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

“Give each claim its evidence or a label (measured, inferred, or guess). Never hand the human a check you could run.” · 주장마다 증거를 붙이거나 표시(측정함, 추론함, 추측)를 달아라. 네가 돌릴 수 있는 확인을 사람에게 넘기지 마라.  
104번째 줄의 셋째·넷째 문장. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L104)

### 참고문헌 2

“Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.” · 코드 변경은 되돌릴 수 있고 검토할 수 있으므로, 잘못된 결정이 치르는 비용은 대개 멈춰 서는 비용보다 작다.  
9번째 줄의 넷째 문장. 되돌릴 수 없는 행동은 13번째 줄, 제품의 방향은 15번째 줄. [skills/principle-never-block-on-the-human/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-never-block-on-the-human/SKILL.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-never-block-on-the-human/SKILL.md#L1-L15)

### 참고문헌 3

“Reversible work proceeds (the **never-block-on-the-human** principle skill), but a multi-hour run earns one checkpoint.” · 되돌릴 수 있는 일은 진행한다. 다만 몇 시간짜리 실행에는 확인 지점을 한 번 둔다.  
23번째 줄의 둘째 문장. [skills/figure-it-out/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/figure-it-out/SKILL.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/figure-it-out/SKILL.md#L23)

### 참고문헌 4

“A single TSV file, one row per decision. Cells stay single-line. Evidence is a pointer, not prose.” · TSV 파일 하나에 결정 하나당 한 줄. 증거는 설명문이 아니라 가리키는 주소다. 결과 칸의 값 예시(`tests green`, `reverted` 등)는 22번째 줄.  
13번째 줄 전체. 여섯 열은 17번째 줄부터 22번째 줄까지, 되돌림을 계기와 함께 적으라는 문장은 40번째 줄의 첫 문장. [skills/show-me-your-work/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/show-me-your-work/SKILL.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/show-me-your-work/SKILL.md#L13-L40)

### 참고문헌 5

[배경지식] “All consequences should be listed here, not just the "positive" ones.” · ‘긍정적인’ 결과만이 아니라 모든 결과를 여기에 적어야 한다. “It's better to avoid either blind acceptance or blind reversal.” · 무작정 받아들이는 것도, 무작정 뒤집는 것도 피하는 편이 낫다.  
Michael Nygard, “Documenting Architecture Decisions”, 2011년 11월 15일, ‘Consequences’ 절과 ‘Context’ 절. [원문](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

### 참고문헌 6

[배경지식] “I call this a hypothesis because it is a conjecture, there is no objective proof that this phenomenon actually occurs.” · 추측이므로 가설이라 부른다. 이 현상이 실제로 일어난다는 객관적 증거는 없다. “We CannotMeasureProductivity nor can we measure design quality.” · 생산성도 설계 품질도 잴 수 없다.  
Martin Fowler, “Design Stamina Hypothesis”, 2007년 6월 20일. [원문](https://martinfowler.com/bliki/DesignStaminaHypothesis.html)

### 참고문헌 7

“`poteto-mode` is my style. you may not want exactly that.” · poteto-mode는 내 스타일이다. 당신은 꼭 그대로를 원하지 않을 수도 있다.  
275번째 줄 전체(두 문장). [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L275)
