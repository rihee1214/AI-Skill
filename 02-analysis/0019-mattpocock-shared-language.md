# 2장 · 공통 언어 정하기: domain-modeling과 wait-what

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [lessons/0019-mattpocock-shared-language.html](../lessons/0019-mattpocock-shared-language.html) · 복습: [reference/0019-mattpocock-shared-language.html](../reference/0019-mattpocock-shared-language.html)

## 한 문단 요약

domain-modeling은 grill-with-docs, triage, wayfinder, improve-codebase-architecture가 부르는 모델 호출 스킬입니다. 설계하는 동안 용어를 따져 묻고 시나리오와 코드로 시험해, 말이 정해지는 순간 `GLOSSARY.md`에 적습니다. 용어집에는 이 프로젝트만의 용어와 버린 말(`_Avoid_`)만 두고 구현 세부는 넣지 않습니다. 파일은 적을 것이 생길 때 만들고 대개 저장소 맨 위에 하나만 둡니다. ADR은 되돌리기 어렵고, 맥락 없이는 의외이며, 실제로 저울질한 결정일 때만 사용자에게 제안하고 한 문단으로 씁니다. 중요해 보이는 결정이어도 세 조건을 하나씩 확인합니다. wait-what은 사람만 부를 수 있는 한 문단짜리 스킬입니다. 내가 놓친 설명을 에이전트가 맥락을 덧붙여 쉬운 말과 용어집의 말로 다시 하게 합니다.

## 이 장에서 기억할 판단

1. 에이전트가 프로젝트 용어를 몰라 한 단어면 될 말을 길게 늘어놓는 문제를 막으려고, Pocock은 domain-modeling에 용어를 따져 묻고 정해지는 즉시 GLOSSARY.md에 적되 용어 말고 다른 것은 적지 말라고 썼으며, 그래서 에이전트는 사용자의 말을 그대로 받아 적지 않고 무엇을 뜻하는지 물은 뒤 정해진 용어만 그 자리에서 적습니다. [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]
2. 이 스킬의 문제 대부분이 용어집과 ADR의 기준을 헷갈리는 데서 온다고 보고, Pocock은 세 조건이 모두 참일 때만 ADR을 제안하라고 썼으며, 그래서 에이전트는 중요해 보이는 결정이라도 되돌리기 어려운지, 맥락 없이는 의외인지, 실제로 대안을 저울질했는지 하나씩 확인한 뒤에야 ADR을 제안합니다. [[#참고문헌 3|3)]] [[#참고문헌 4|4)]]
3. “간결하게 하라”고 하면 모델이 낱말만 잘라 내 사용자가 더 헤매기 때문에, Pocock은 사람만 부를 수 있는 wait-what에 못 따라가겠으니 맥락을 붙여 쉬운 말과 용어집의 말로 다시 설명하라고 썼으며, 그래서 에이전트는 말을 깎는 대신 사용자가 놓친 전제를 채워 다시 설명합니다. [[#참고문헌 6|6)]] [[#참고문헌 10|10)]]

## 기억할 원문

**이 스킬은 능동적인 규율이다. 용어를 따져 묻고, 경계에 걸리는 사례를 지어내고, 용어와 결정이 굳어지는 그 순간 적어 둔다.** [[#참고문헌 1|1)]]

용어집을 읽기만 하는 일과 구분합니다. 에이전트는 사용자 말을 받아 적지 않고 무엇을 뜻하는지 묻고, 정해진 그 자리에서 적습니다.

**용어집일 뿐 다른 것이 아니다.** [[#참고문헌 2|2)]]

명세, 메모장, 구현 결정 보관소로 쓰지 않습니다. 이 선이 무너져 파일이 진행 중인 명세가 되는 것이 가장 많이 보고된 문제입니다. [[#참고문헌 3|3)]]

**세 가지가 모두 참일 때만 ADR을 만들자고 제안하라.** [[#참고문헌 4|4)]]

되돌리기 어렵다, 맥락 없이는 의외다(나중에 코드를 보는 사람이 이유를 궁금해한다), 실제로 저울질한 결과다. 하나라도 빠지면 건너뜁니다. 중요해 보이거나 형식 파일의 예와 닮은 결정이어도 셋을 모두 확인합니다. 쓰더라도 제목과 한두세 문장이면 됩니다. [[#참고문헌 5|5)]]

**“짧게”를 들은 에이전트는 잘린 조각을 쓰고, “잠깐, 못 따라가겠어”를 들은 에이전트는 뒤로 물러나 설명한다.** [[#참고문헌 6|6)]]

출력을 지시하면 말만 잘리고, 듣는 사람의 상태를 말하면 더 적은 말과 놓친 맥락을 함께 받습니다. 그래서 이름의 첫 낱말이 wait입니다.

## 배운 개념

- 어디에 적나: 맥락 하나면 맨 위 `GLOSSARY.md`와 `docs/adr/`. 맥락이 여럿이면 맨 위 `GLOSSARY-MAP.md`가 맥락별 `GLOSSARY.md`를 가리킵니다. setup은 맥락 하나를 묻지 않고 기본으로 씁니다. 옛 이름 `CONTEXT.md`는 1.3.0에서 바뀌었습니다. [[#참고문헌 7|7)]] [[#참고문헌 8|8)]]
- 용어집 형식: 맥락 이름과 설명, `## Language` 아래 **용어**와 한두 문장 정의, `_Avoid_`. 규칙은 하나를 고른다, 무엇인지를 짧게 정의한다, 정의 속 용어는 굵게, 이 맥락만의 용어만, 묶음이 생기면 소제목. [[#참고문헌 9|9)]]
- wait-what의 세 요구: 놓친 맥락을 덧붙이고, ASD-STE100(쉬운 기술 영어)으로 말하고, `GLOSSARY.md`의 공통 언어를 씁니다. 머리말이 모델 호출을 막아 사람만 부릅니다. [[#참고문헌 10|10)]]
- 배경지식, bounded context (Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념): Fowler는 큰 시스템의 모델을 하나로 통일하기 어렵기에 여러 맥락으로 나누고 관계를 context map으로 그린다고 설명합니다. `GLOSSARY-MAP.md`의 Contexts·Relationships 목록과 닮았습니다. [[#참고문헌 11|11)]]

## 판단의 근거와 한계

- 원문: 하루짜리 작업이면 용어집을 건너뛰라고 하고, 검토하지 않은 에이전트 용어집은 없느니만 못하다고 합니다. 나중 세션이 그 확신에 찬 주장을 사실로 받아들이기 때문입니다. [[#참고문헌 12|12)]]
- 원문: 자동 호출이 가장 약한 부분이라 grilling만 불려 오고 domain-modeling은 빠지곤 합니다. 세션 뒤 `GLOSSARY.md`가 그대로면 이름으로 함께 부릅니다. [[#참고문헌 13|13)]]
- 해석: 용어집은 검토할 산출물을 하나 늘리고, wait-what은 내가 헤맨다는 것을 내가 먼저 알아채야 돕니다.
- 판단 단계에서 다룰 질문: 용어를 기록하고 관리하는 일이 오히려 부담이 되는 경우는 언제인가? ADR의 ‘맥락 없이는 의외’는 누구를 기준으로 판단해야 할까?

## 복습 질문

[수업의 질문](../lessons/0019-mattpocock-shared-language.html#recall): 동료가 3주짜리 결제 기능을 /grill-with-docs로 설계하다가 “결제 대행사는 A사로 정했어. 계약 조건 때문에 B사는 못 쓰거든. 중요한 결정이니까 ADR로 남기자”라고 합니다. (가) 에이전트가 이 결정을 ADR로 제안해야 하는지 판단할 때 원문의 어느 구절을 근거로 삼겠습니까? 그 구절이 왜 기준이 되는지도 쓰세요. (나) 동료의 말만으로 판단하기에 모자란 정보는 무엇이고, 무엇을 더 확인해야 할까요?

답의 뼈대: 원문이 요구한 행동은 세 조건이 모두 참일 때만 ADR을 제안하고 하나라도 빠지면 건너뛰는 것입니다. [[#참고문헌 4|4)]] 그래서 “중요하다”나 “계약 때문이다”는 기준이 되지 못합니다. 계약 제약이 ADR 형식 파일이 예로 든 ‘코드에 보이지 않는 제약’과 닮았다는 것은 독자의 추론이고, 닮았다고 세 조건 확인을 건너뛰지는 않습니다. [[#참고문헌 14|14)]] 확인할 것은 셋입니다. 대행사를 바꾸는 비용이 정말 큰가, 계약 사정을 모르는 사람이 코드를 보고 “왜 B사가 아니지?” 하고 궁금해할까, B사가 실제로 검토한 대안이었나. 동료 말만으로는 알 수 없으니 판단을 미루고, 셋 다 참이면 에이전트가 제안하고 동료가 받아들일 때 한 문단으로 씁니다. [[#참고문헌 5|5)]]

## 원본 경로

- `skills/engineering/domain-modeling/` (SKILL.md, GLOSSARY-FORMAT.md, ADR-FORMAT.md, agents/openai.yaml)
- `skills/productivity/wait-what/` (SKILL.md, agents/openai.yaml)
- `docs/engineering/domain-modeling.md`, `docs/productivity/wait-what.md`
- `GLOSSARY.md`(저장소 자신의 용어집), `skills/engineering/setup-matt-pocock-skills/domain.md`, `CHANGELOG.md`

## 참고문헌

### 참고문헌 1

**능동적인 규율** · “This is the *active* discipline: challenging terms, inventing edge-case scenarios, and writing the glossary and decisions down the moment they crystallise.” · 이것은 능동적인 규율이다. 용어를 따져 묻고, 경계 사례 시나리오를 지어내고, 용어집과 결정이 굳어지는 순간 적는다. (8번째 줄 둘째 문장)  
“This skill is for when you're changing the model, not just consuming it.” · 이 스킬은 모델을 가져다 쓰기만 할 때가 아니라 바꿀 때 쓴다. (8번째 줄 괄호 안 마지막 문장. 같은 괄호의 앞 문장은 GLOSSARY.md를 읽기만 하는 것은 어느 스킬이나 하는 한 줄짜리 습관이라고 한다)  
[skills/engineering/domain-modeling/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/SKILL.md#L8)

### 참고문헌 2

**용어집일 뿐 다른 것이 아니다** · “`GLOSSARY.md` should be totally devoid of implementation details. Do not treat `GLOSSARY.md` as a spec, a scratch pad, or a repository for implementation decisions. It is a glossary and nothing else.” · GLOSSARY.md에는 구현 세부가 전혀 없어야 한다. 명세, 메모장, 구현 결정 보관소로 쓰지 마라. 용어집일 뿐 다른 것이 아니다. (64번째 줄 전체)  
[skills/engineering/domain-modeling/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/SKILL.md#L64)

### 참고문헌 3

**두 기록, 두 기준** · “The glossary and the ADR have different bars. Most of the trouble with this skill comes from mixing them up.” · 용어집과 ADR은 기준이 다르다. 이 스킬의 문제 대부분은 둘을 헷갈리는 데서 온다. (33번째 줄)  
“Left unchecked, models treat "write to `GLOSSARY.md`" as permission to persist every answer you give, and the file turns into a running spec. This is the most-reported problem with the skill, across several models.” · 내버려 두면 모델은 “GLOSSARY.md에 써라”를 모든 답을 저장해도 된다는 허락으로 여기고, 파일은 진행 중인 명세가 된다. 여러 모델에 걸쳐 가장 많이 보고된 문제다. (44번째 줄 셋째·넷째 문장)  
비교표는 35번째 줄부터 40번째 줄까지(“Written” 행: Inline, the moment the term is settled / Offered, not assumed).  
[docs/engineering/domain-modeling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md#L31-L44)

### 참고문헌 4

**ADR을 제안하는 세 조건** · “Only offer to create an ADR when all three are true:” · 세 가지가 모두 참일 때만 ADR을 만들자고 제안하라. (68번째 줄)  
“If any of the three is missing, skip the ADR.” · 셋 중 하나라도 빠지면 ADR을 건너뛰어라. (74번째 줄 첫 문장)  
세 조건은 70번째 줄(Hard to reverse), 71번째 줄(Surprising without context), 72번째 줄(The result of a real trade-off).  
[skills/engineering/domain-modeling/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/SKILL.md#L66-L74)

### 참고문헌 5

**ADR 형식, 결정이 바뀔 때, 번호** · “{1-3 sentences: what's the context, what did we decide, and why.}” · {한두세 문장: 맥락은 무엇이고, 무엇을 정했고, 왜인가.} (12번째 줄 템플릿)  
“That's it. An ADR can be a single paragraph. The value is in recording *that* a decision was made and *why*, not in filling out sections.” · 그게 전부다. ADR은 한 문단이어도 된다. 가치는 결정했다는 사실과 이유를 남기는 데 있지 절을 채우는 데 있지 않다. (15번째 줄)  
“Only include these when they add genuine value. Most ADRs won't need them.” · 정말 값이 있을 때만 넣어라. 대부분의 ADR에는 필요 없다. (19번째 줄. 두 선택 절은 21–22번째 줄)  
“Git keeps it. Also delete any ADR that fails the bar below.” · Git이 보관한다. 아래 기준을 넘지 못하는 ADR도 지워라. (26번째 줄 마지막 두 문장. 번호 규칙은 30번째 줄)  
[skills/engineering/domain-modeling/ADR-FORMAT.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/ADR-FORMAT.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/ADR-FORMAT.md#L3-L30)

### 참고문헌 6

**이름이 곧 작동 방식** · “"Be concise" is an instruction about the agent's output, and the model obeys it by clipping words and losing you further.” · “간결하게”는 에이전트의 출력에 대한 지시이고, 모델은 낱말을 잘라 내며 따르다가 나를 더 헤매게 한다. (15번째 줄 둘째 문장)  
“An agent that hears "be brief" writes clipped fragments. An agent that hears "wait, you lost me" backs up and explains.” · “짧게”를 들은 에이전트는 잘린 조각을 쓰고, “잠깐, 못 따라가겠어”를 들은 에이전트는 뒤로 물러나 설명한다. (15번째 줄 마지막 두 문장)  
“What lost you is usually bigger than one paragraph, so the agent decides how far back to go.” · 나를 놓치게 한 것은 대개 문단 하나보다 크니, 얼마나 거슬러 갈지는 에이전트가 정한다. (19번째 줄 둘째 문장)  
[docs/productivity/wait-what.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/wait-what.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/wait-what.md#L15-L19)

### 참고문헌 7

**파일 구조와 미뤄서 만들기** · “Create files lazily: only when you have something to write.” · 파일은 미뤄서 만들어라. 쓸 것이 생겼을 때만. (40번째 줄 첫 문장)  
12번째 줄부터 22번째 줄까지 맥락 하나인 구조, 24번째 줄부터 38번째 줄까지 GLOSSARY-MAP.md가 있는 여러 맥락 구조.  
[skills/engineering/domain-modeling/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/SKILL.md#L10-L40)

### 참고문헌 8

**CONTEXT.md에서 GLOSSARY.md로** · “It was `CONTEXT.md` (and `CONTEXT-MAP.md`) until 1.3.0. The file is a glossary and nothing else, so `GLOSSARY.md` says so” · 1.3.0까지는 CONTEXT.md(와 CONTEXT-MAP.md)였다. 이 파일은 용어집일 뿐이니 GLOSSARY.md라는 이름이 그것을 말해 준다. (안내 문서 58번째 줄 첫 문장과 둘째 문장 앞부분)  
setup SKILL.md 25번째 줄은 옛 파일이 있으면 git mv로 옮기자고 제안하라고 하고, CHANGELOG 75–77번째 줄은 이름을 바꾼 스킬 목록과 git mv 안내를 적는다.  
[docs/engineering/domain-modeling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md#L58) · [skills/engineering/setup-matt-pocock-skills/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/setup-matt-pocock-skills/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/setup-matt-pocock-skills/SKILL.md#L25) · [CHANGELOG.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/CHANGELOG.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/CHANGELOG.md#L75-L77)

### 참고문헌 9

**GLOSSARY-FORMAT.md** · “Be opinionated.” · 하나를 골라라. (27번째 줄. 규칙 다섯 개는 27번째 줄부터 31번째 줄까지)  
“Define what it IS, not what it does.” · 하는 일이 아니라 무엇인지를 정의하라. (28번째 줄 셋째 문장)  
“Only include terms specific to this project's context.” · 이 프로젝트 맥락에만 있는 용어만 넣어라. (30번째 줄 첫 문장)  
템플릿은 5번째 줄부터 23번째 줄까지, GLOSSARY-MAP.md 예시는 39번째 줄부터 53번째 줄까지, 구조 추론은 55번째 줄부터 61번째 줄까지.  
[skills/engineering/domain-modeling/GLOSSARY-FORMAT.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md#L5-L61)

### 참고문헌 10

**wait-what 전문** · “Stop. That last message did not land: re-pitch it.” · 멈춰. 방금 메시지가 전달되지 않았다. 다시 설명해. (3번째 줄 description)  
disable-model-invocation: true는 4번째 줄, 본문은 7번째 줄 한 문단이며 본문에 인용했다.  
[skills/productivity/wait-what/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/productivity/wait-what/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/wait-what/SKILL.md#L1-L7)

### 참고문헌 11

**Martin Fowler, “BoundedContext” (2014년 1월 15일)** · “Bounded Context is a central pattern in Domain-Driven Design.” · Bounded Context는 도메인 주도 설계의 핵심 패턴이다.  
“total unification of the domain model for a large system will not be feasible or cost-effective” · 큰 시스템의 도메인 모델을 완전히 통일하는 것은 실현 가능하지도 비용에 맞지도 않다. (Fowler가 Evans를 인용한 부분)  
“Time and time again I see this confusion recur with polysemes like “Customer” and “Product”.” · “Customer”나 “Product” 같은 다의어에서 이 혼란이 되풀이되는 것을 거듭 본다.  
“It's usually worthwhile to depict these using a context map.” · 이런 관계는 대개 context map으로 그려 두면 쓸모가 있다.  
2026-12-13 열람.  
[martinfowler.com/bliki/BoundedContext.html](https://martinfowler.com/bliki/BoundedContext.html)

### 참고문헌 12

**용어집이 제값을 하나** · “On a one-day build, skip it. And an unreviewed, agent-authored glossary is worse than none: it fills with confident claims that later sessions treat as true.” · 하루짜리 작업이면 건너뛰어라. 그리고 검토하지 않은, 에이전트가 쓴 용어집은 없느니만 못하다. 나중 세션이 사실로 받아들일 확신에 찬 주장으로 채워진다. (70번째 줄 마지막 두 문장)  
“On that reading, the glossary's value is keeping you and your reviewers aligned with what the agent is doing, not making the agent better.” · 그렇게 읽으면 용어집의 값은 에이전트를 낫게 하는 것이 아니라 나와 리뷰어가 에이전트의 일과 어긋나지 않게 하는 데 있다. (70번째 줄. 앞 문장이 에이전트는 평이한 영어 설명에도 똑같이 반응한다는 반론을 소개한다)  
[docs/engineering/domain-modeling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md#L69-L70)

### 참고문헌 13

**자동 호출이 가장 약하다** · “In practice, automatic invocation is the weakest part of the skill.” · 실제로는 자동 호출이 이 스킬의 가장 약한 부분이다. (9번째 줄 둘째 문장)  
“If a grilling session runs and `GLOSSARY.md` is unchanged at the end, that is what happened. Invoke it by name alongside the other skill.” · 그릴링 세션이 끝났는데 GLOSSARY.md가 그대로면 그 일이 일어난 것이다. 다른 스킬과 함께 이름으로 불러라. (9번째 줄 넷째·다섯째 문장, 링크 표기 생략)  
[docs/engineering/domain-modeling.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md#L9)

### 참고문헌 14

**조건마다 이유와 ADR이 되는 결정의 예** · “a future reader will look at the code and wonder "why on earth did they do it this way?"” · 나중에 읽는 사람이 코드를 보고 “도대체 왜 이렇게 했지?” 하고 궁금해할 것이다. (37번째 줄, 둘째 조건의 설명)  
“If a decision is easy to reverse, skip it: you'll just reverse it. If it's not surprising, nobody will wonder why. If there was no real alternative, there's nothing to record beyond "we did the obvious thing."” · 쉽게 되돌릴 수 있으면 건너뛰어라. 그냥 되돌리면 된다. 의외가 아니면 아무도 이유를 궁금해하지 않는다. 진짜 대안이 없었다면 “뻔한 일을 했다” 말고 적을 것이 없다. (40번째 줄 전체)  
ADR이 되는 결정 일곱 가지는 44번째 줄부터 50번째 줄까지. 바꾸는 데 한 분기가 걸릴 기술 선택은 46번째 줄, 코드에 보이지 않는 제약(규정, 파트너 API 계약)은 49번째 줄.  
[skills/engineering/domain-modeling/ADR-FORMAT.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/domain-modeling/ADR-FORMAT.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/domain-modeling/ADR-FORMAT.md#L36-L50)
