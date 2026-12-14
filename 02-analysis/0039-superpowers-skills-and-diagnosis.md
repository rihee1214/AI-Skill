# 9장 · 스킬을 만들고 세션을 진단하기

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

수업: [9장 · 스킬을 만들고 세션을 진단하기](../lessons/0039-superpowers-skills-and-diagnosis.html) · [복습 노트](../reference/0039-superpowers-skills-and-diagnosis.html)

## 이 장에서 기억할 판단

1. 스킬을 쓰는 사람은 무엇을 막아야 할지 이미 안다고 믿기 쉬워서 Vincent는 스킬 없이 에이전트가 실패하는 모습을 먼저 보기 전에는 스킬을 쓰지 말라는 철칙을 두었고, 그래서 에이전트는 SKILL.md부터 쓰지 않고 스킬 없이 돌린 시험에서 나온 선택과 핑계를 받아 적은 뒤 그 핑계를 막을 만큼만 씁니다.
2. 금지 문구가 어떤 실패는 막고 어떤 실패는 오히려 늘린다는 것을 시험에서 보았기 때문에 원문은 먼저 실패의 종류를 가린 뒤 그에 맞는 형식으로 지시를 쓰라고 했고, 그래서 에이전트는 결과물의 모양이 틀리는 실패에는 금지 목록 대신 담을 부분과 순서를 적은 처방을 쓰며 지침 없이 돌린 대조군이 실패하지 않으면 지침을 쓰지 않고 멈춥니다.
3. 세션이 어긋났을 때 에이전트가 원인을 짐작해 고칠 곳을 단정하지 않도록 diagnosing-superpowers는 보고만 하고 진단하지 말라고 적었고, 그래서 에이전트는 사용자가 재촉해도 고칠 스킬을 지목하지 않고 파일 경로와 줄 번호를 단 발견만 보고합니다.

## 한 문단 요약

writing-skills는 스킬 쓰기를 절차 문서에 적용한 TDD로 봅니다. 스킬 없이 압박 시나리오를 돌려 선택과 핑계를 받아 적고(레드), 그 핑계를 막을 만큼만 쓰고(그린), 새 핑계가 나오면 막고 다시 시험합니다(리팩터). 기존 스킬을 고칠 때도 같습니다. 지시의 형식은 기준선에서 본 실패의 종류에 맞춥니다. 알면서 어기면 금지와 자기 합리화 표, 모양이 틀리면 긍정형 처방, 빠뜨리면 필수 칸, 조건이 걸리면 조건문입니다. 문구는 지침 없는 대조군과 함께 미세 시험으로 확인하고, 대조군이 실패하지 않으면 지침을 쓰지 않습니다. diagnosing-superpowers는 Superpowers의 결함을 진단하지 않고 path:line 근거가 붙은 발견만 보고합니다.

## 기억할 원문

**실패하는 시험 없이는 스킬도 없다.** [[#참고문헌 1|1)]]

새 스킬에도, 고치는 스킬에도 적용됩니다. 시험 전에 쓴 스킬은 지우고 다시 시작합니다. 스킬 없이 실패하는 모습을 보지 않으면 스킬이 맞는 것을 가르치는지 알 수 없다는 것이 원문의 이유입니다. [[#참고문헌 2|2)]]

**한 종류의 실패를 단단히 막는 형식이 다른 종류에는 측정할 만큼 역효과를 낸다.** [[#참고문헌 3|3)]]

**작성자 자체 시험** opus에게 보조 에이전트용 지시문을 쓰게 하고 문구마다 다섯 번씩 돌린 2026년 6월 시험에서 “다시 적지 마라”를 넣자 다시 적은 값이 평균 4.4개로 지침이 없을 때(3.6개)보다 많았고, 처방은 3.0개로 다섯 번 모두 같았습니다. [[#참고문헌 4|4)]]

**대조군이 실패를 보이지 않으면 고칠 것이 없다. 멈추고 지침을 쓰지 마라.** [[#참고문헌 5|5)]]

미세 시험은 늘 지침 없는 대조군과 함께 돌리고, 문구 변형마다 다섯 번 이상 돌리며, 걸린 결과는 손으로 읽습니다. 규율 스킬에서 쓰는 압박 시나리오를 대신하지는 않습니다.

**흐름 요약을 읽은 에이전트는 스킬을 읽는 대신 그 요약을 따른다.** [[#참고문헌 7|7)]]

description에는 언제 쓰는지만 적습니다. “작업 사이에 코드 리뷰”라는 description 때문에 흐름도의 두 리뷰 대신 한 번만 리뷰한 기록이 근거입니다. [[#참고문헌 8|8)]]

**너는 보고한다. Superpowers를 진단하지 않는다.** [[#참고문헌 9|9)]]

모든 발견에 path:line을 달고 숫자는 기록이나 직접 실행한 명령에서만 가져옵니다. 사용자가 재촉해도 고칠 스킬을 지목하지 않으며, 고칠지는 관리자가 정합니다. [[#참고문헌 10|10)]]

## 한눈에

- **형식 표 네 줄**: 압박 속에 어김 → 금지 + 자기 합리화 표 + 위험 신호(틀린 형식: 부드러운 권고) / 모양이 틀림 → 긍정형 처방(틀린 형식: 금지 목록) / 필수 요소 빠뜨림 → 템플릿의 필수 칸(틀린 형식: 템플릿 옆 당부) / 조건에 따라 달라야 함 → 관찰할 수 있는 조건문(틀린 형식: 무조건 규칙 + 면제 조항). 단서 조항과 면제 조항은 쓰지 않습니다. [[#참고문헌 3|3)]]
- **압박 일곱**: 시간, 매몰 비용, 권위, 경제, 피로, 사회적 압박, 실용. 좋은 시험은 셋 이상 겹치고 A·B·C를 고르게 하며 “IMPORTANT: This is a real scenario”로 시작합니다. 순수 참고 스킬에는 돌리지 않습니다. [[#참고문헌 11|11)]] [[#참고문헌 12|12)]]
- **설득 원칙**: 규율 스킬은 권위·약속·사회적 증거, 협업 스킬은 일체감·약속, 참고 스킬은 분명함만 씁니다. 사용자가 그 기법을 다 알고 나서도 이롭다고 여길지를 먼저 묻습니다. [[#참고문헌 6|6)]] [[#참고문헌 18|18)]]
- **Meincke 외(2025)**: **외부 연구** GPT-4o mini에 거절해야 할 요청 두 가지(욕해 달라는 요청, 리도카인 합성법)를 보내 원칙 일곱마다 설득·대조 대화를 1,000회씩(모두 2만 8천 회) 돌렸고, 따른 비율은 33.3%에서 72.0%로 올랐습니다. 저자들은 원칙의 우열로 읽지 말라고 했습니다. **외부 연구** 2026년 추론 모델 셋으로 다시 잰 후속 연구에서는 35.3%에서 51.3%였습니다. [[#참고문헌 13|13)]] [[#참고문헌 14|14)]]
- **description**: “Use when...”으로 시작, 3인칭, 1,024자 이하, 흐름 요약 금지. 매 세션 들어가는 스킬은 500단어 아래, SKILL.md는 20,000바이트 아래. 다른 스킬은 이름과 REQUIRED 표시로 가리키고 @ 링크는 쓰지 않습니다. [[#참고문헌 7|7)]] [[#참고문헌 15|15)]]
- **진단 일곱 단계**: 문제 듣기 → 찾기 → 분석 일곱(스킬 사용 시간표, 계획 준수, 반복 작업, 걸려 넘어진 곳, 품질 증거, 요청 충돌, 비용과 시간) → 보고 → 이슈(조건부) → 묶음(요청할 때만) → 비슷한 세션(요청할 때만). [[#참고문헌 16|16)]]
- **묶음과 지우기**: skeleton·evidence·full 세 수준, 이메일·사람·조직·비밀·호스트·경로·저장소와 브랜치·사내 용어 여덟 범주를 자리표시자로. 세션 id·스킬 이름·줄 번호는 남깁니다. 점검이 CLEAN일 때까지 되풀이하고 승인 뒤 압축하며 “지우기는 놓칠 수 있다”고 말합니다. [[#참고문헌 17|17)]] [[#참고문헌 16|16)]]

## 원문끼리 어긋나는 곳

- persuasion-principles는 권위·약속·희소성이 “가장 효과적”이라 적지만 인용한 논문은 원칙의 우열로 읽지 말라고 경고합니다. [[#참고문헌 18|18)]] [[#참고문헌 13|13)]]
- positive-instruction 설계 문서는 상태가 아직 “Proposed”인데 결과 절은 결론을 냈고 그 결론은 6.0.0판에서 writing-skills에 들어갔습니다. [[#참고문헌 4|4)]]
- 기여 지침은 자기 스킬 철학이 Anthropic의 안내와 다르다고 하는데 writing-skills는 그 안내를 “공식 지침”으로 싣고, 그 안내는 description에 무엇을 하는지도 쓰라고 합니다. [[#참고문헌 19|19)]]
- Superpowers의 description 일부는 자기 규칙과 다릅니다. brainstorming은 “Use when”으로 시작하지 않고 using-superpowers 등 넷은 무엇을 하는지를 덧붙입니다. [[#참고문헌 20|20)]]
- discovery.md의 두 리뷰 예는 옛 기록입니다. 지금 subagent-driven-development는 작업마다 명세와 품질을 한 번에 봅니다. [[#참고문헌 8|8)]]
- diagnosing 설계 문서는 하네스별 참고 파일, CREATION-LOG.md, 기본 수준 evidence를 적었지만 배포본은 참고 파일을 session-discovery.md 하나로 바꿨고 CREATION-LOG.md와 기본 수준은 두지 않았습니다. [[#참고문헌 21|21)]]

## 배경지식과 비용

**배경지식** (*원문*이 직접 인용하는 연구입니다. 2026년 후속 연구는 원문이 인용하지 않았고 우리가 덧붙였습니다)

- Meincke 외(2025)는 거절해야 할 요청을 따르게 만드는 효과를 쟀습니다. 대조 문구는 길이와 어조를 맞췄고 판정은 다른 LLM이 예·아니요로 했습니다. 더 큰 GPT-4o 예비 시험에서는 효과가 대화의 절반에서만 나타났습니다. 개발 규칙을 지키게 하는 효과는 재지 않았습니다. [[#참고문헌 13|13)]]

**비용과 한계**

- *원문* 대조군이 실패하지 않으면 멈추고, 순수 참고 스킬에는 압박 시나리오를 돌리지 않으며, 미세 시험은 압박 시나리오를 대신하지 않습니다. 진단 쪽은 지우기가 놓칠 수 있다고 말하게 하고 두 번 진단한 결과의 일치도는 재지 않았다고 적습니다. [[#참고문헌 5|5)]] [[#참고문헌 21|21)]]
- *해석* 문구 하나를 고쳐도 시험 비용이 듭니다. 설계 문서는 전체 평가 한 번에 12달러와 50분이 든다고 적습니다. [[#참고문헌 4|4)]]
- 판단 단계에서 다룰 질문: 스킬 문구 하나를 고칠 때 어디까지 시험해야 비용이 정당해질까? 설득 원칙 연구를 개발 규칙을 지키게 하는 근거로 쓰려면 무엇을 따로 재야 할까?

## 복습 질문

동료가 PR 설명 스킬을 만들려 합니다. 불만은 에이전트가 쓴 PR 설명에서 위험한 변경이 맨 끝에 묻혀 있다는 것이고, 동료는 바로 SKILL.md에 “결론을 뒤에 두지 마라(MUST)”라고 적으려 합니다. writing-skills를 따르면 무엇부터 해야 하고 어떤 형식의 지시가 맞는지, 원문의 어느 구절을 근거로 설명해 보세요. 확인 과정에서 어떤 결과가 나오면 지침을 쓰지 않고 멈춰야 하는지도 답해 보세요.

예시 답에서는 원문이 요구한 행동(스킬 없이 먼저 실패를 받아 적음, 모양 실패에는 긍정형 처방, 대조군과 함께 문구 변형마다 다섯 번 이상 미세 시험, 대조군이 실패하지 않으면 멈춤)과 답하는 사람이 추론한 대응(“위험한 변경 → 바뀐 것 → 확인 방법” 같은 구체적인 순서)을 나눕니다. 몇 번 실패해야 고칠 대상으로 볼지는 원문이 정하지 않았습니다. description과 진단 스킬은 수업의 선택 복습에서 다룹니다.

[수업 질문](../lessons/0039-superpowers-skills-and-diagnosis.html#recall) · [수업](../lessons/0039-superpowers-skills-and-diagnosis.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0039-superpowers-skills-and-diagnosis.html)

## 참고문헌

### 참고문헌 1

**철칙** · “NO SKILL WITHOUT A FAILING TEST FIRST” · 실패하는 시험 없이는 스킬도 없다.  
166번째 줄. 고칠 때도 적용 169번째 줄, 지우고 다시 시작 171번째 줄, 예외 없음 174번째 줄부터 180번째 줄까지. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L163-L182)

### 참고문헌 2

**스킬 작성은 TDD다** · “Writing skills IS Test-Driven Development applied to process documentation.” · 스킬을 쓰는 일은 절차 문서에 적용한 테스트 주도 개발이다.  
10번째 줄. 순환의 요약 14번째 줄, 핵심 원칙 16번째 줄, TDD 대응표 30번째 줄부터 45번째 줄까지, RED·GREEN·REFACTOR 절 272번째 줄부터 293번째 줄까지(“Don't add extra content for hypothetical cases” 287번째 줄). [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L8-L45) · [순환 절 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L272-L293)

### 참고문헌 3

**Match the Form to the Failure** · “The form that bulletproofs one failure type measurably backfires on another.” · 한 종류의 실패를 단단히 막는 형식이 다른 종류에는 측정할 만큼 역효과를 낸다.  
“under a competing incentive ("make the prompt self-contained"), agents negotiate with "don't X".” · 다른 동기(“지시문을 그것만으로 읽히게 하라”)가 걸리면 에이전트는 “X 하지 마라”와 타협한다.  
250번째 줄의 둘째 문장과 259번째 줄의 첫 문장. 표 252번째 줄부터 257번째 줄까지, 단서 조항과 면제 조항 규칙 261번째 줄부터 263번째 줄까지. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L248-L263)

### 참고문헌 4

**positive-instruction 설계 문서** · “**Status:** Proposed” · 상태: 제안됨.  
“**Resolved — no change needed.**” · 해결됨. 바꿀 필요 없음.  
3번째 줄과 148번째 줄. 측정 표 12번째 줄부터 18번째 줄까지(4.4·3.6·3.0·3.8, 0/5와 대조군 3/5), 원칙 다섯 20번째 줄부터 33번째 줄까지, 감사 결과 35번째 줄부터 51번째 줄까지, 미세 시험 도구와 비용(표본당 0.15~0.30달러, 전체 평가 12달러·50분) 125번째 줄부터 144번째 줄까지(138번째 줄), writing-plans 시험 결과 146번째 줄부터 158번째 줄까지. [docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md#L1-L33) · [결과 절 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md#L125-L158)

### 참고문헌 5

**미세 시험** · “If the control doesn't exhibit the failure, there is nothing to fix — stop, don't author the guidance.” · 대조군이 실패를 보이지 않으면 고칠 것이 없다. 멈추고 지침을 쓰지 마라.  
“Micro-tests verify wording; they do not replace pressure scenarios for discipline skills.” · 미세 시험은 문구를 확인할 뿐 규율 스킬의 압박 시나리오를 대신하지 않는다.  
300번째 줄의 둘째 문장과 305번째 줄. 다섯 규칙 299번째 줄부터 303번째 줄까지. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L295-L305)

### 참고문헌 6

**설득의 윤리** · “Would this technique serve the user's genuine interests if they fully understood it?” · 사용자가 이 기법을 다 이해하고도 자기에게 진짜 이롭다고 여길까?  
165번째 줄. 정당한 쓰임과 정당하지 않은 쓰임 155번째 줄부터 163번째 줄까지, 설계할 때의 다섯 질문 179번째 줄부터 187번째 줄까지. [skills/writing-skills/references/persuasion-principles.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/persuasion-principles.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/persuasion-principles.md#L153-L187)

### 참고문헌 7

**description은 흐름을 요약하지 않는다** · “It never summarizes the skill's workflow, because an agent that reads a workflow summary follows it instead of reading the skill.” · 스킬의 흐름을 요약하지 않는다. 흐름 요약을 읽은 에이전트는 스킬을 읽는 대신 그것을 따르기 때문이다.  
96번째 줄부터 98번째 줄까지(95번째 줄에서 시작하는 문단의 둘째 문장). discovery.md를 읽을 때 100번째 줄부터 103번째 줄까지. [skills/writing-skills/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/SKILL.md#L93-L103)

### 참고문헌 8

**description 함정의 시험** · “A description saying "code review between tasks" caused an agent to do ONE review, even though the skill's flowchart clearly showed TWO reviews (spec compliance then code quality).” · “작업 사이에 코드 리뷰”라고 적은 description 때문에 에이전트는 흐름도가 두 리뷰(명세 준수, 코드 품질)를 분명히 보여 주는데도 리뷰를 한 번만 했다.  
66번째 줄의 둘째 문장. 고친 결과 68번째 줄, 머리말 규칙(“Use when...”, 3인칭, 흐름 요약 금지) 11번째 줄부터 15번째 줄까지, 좋은 예와 나쁜 예 72번째 줄부터 109번째 줄까지. 지금의 subagent-driven-development는 작업마다 명세와 품질을 한 번에 보는 리뷰를 씁니다([SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/SKILL.md) 8번째 줄). [skills/writing-skills/references/discovery.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/discovery.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/discovery.md#L52-L109)

### 참고문헌 9

**보고할 뿐 진단하지 않는다** · “You report; you do not diagnose superpowers.” · 너는 보고한다. superpowers를 진단하지 않는다.  
“Every finding cites `path:line`. No citation, no finding. Every number comes from the transcript or from a command you ran, never from memory.” · 모든 발견은 path:line을 인용한다. 인용이 없으면 발견도 없다. 모든 숫자는 기억이 아니라 기록이나 직접 돌린 명령에서 나온다.  
11번째 줄 끝부터 12번째 줄까지, 15번째 줄부터 17번째 줄까지. 개요 10번째 줄부터 13번째 줄까지. [skills/diagnosing-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/diagnosing-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/diagnosing-superpowers/SKILL.md#L8-L17)

### 참고문헌 10

**지켜야 할 규칙과 위험 신호** · “| "Small, targeted edit, no restructuring needed" | Not your call, however small. Report the evidence; the triager decides. |” · “작고 국소적인 수정이니 구조를 바꿀 필요 없다” → 아무리 작아도 네가 정할 일이 아니다. 증거를 보고하라. 분류하는 사람이 정한다.  
120번째 줄. 재촉해도 진단하지 않음 97번째 줄부터 101번째 줄까지, 범위가 좁은 요청 107번째 줄부터 110번째 줄까지, 불만별 표 73번째 줄부터 85번째 줄까지, 지켜야 할 규칙 87번째 줄부터 110번째 줄까지, 위험 신호 112번째 줄부터 121번째 줄까지. [skills/diagnosing-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/diagnosing-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/diagnosing-superpowers/SKILL.md#L73-L121)

### 참고문헌 11

**압박 시나리오를 돌리지 않는 스킬** · “Do not run rationalization pressure scenarios on:” · 다음 스킬에는 자기 합리화를 끌어내는 압박 시나리오를 돌리지 마라.  
25번째 줄. 항목은 순수 참고 스킬, 어길 규칙이 없는 스킬, 에이전트가 우회할 동기가 없는 스킬(26번째 줄부터 28번째 줄까지). 시험할 스킬의 조건 19번째 줄부터 23번째 줄까지. [skills/writing-skills/references/testing-skills-with-subagents.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/testing-skills-with-subagents.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/testing-skills-with-subagents.md#L17-L28)

### 참고문헌 12

**압박 시나리오와 메타 시험** · “Best tests combine 3+ pressures.” · 가장 좋은 시험은 압박을 셋 이상 겹친다.  
140번째 줄. 시나리오 쓰기 96번째 줄부터 126번째 줄까지, 압박 종류 128번째 줄부터 142번째 줄까지, 좋은 시나리오의 요소 144번째 줄부터 150번째 줄까지, 시험 머리말 152번째 줄부터 161번째 줄까지, 메타 시험 240번째 줄부터 265번째 줄까지, 최대 압박에서도 따르는 신호 267번째 줄부터 280번째 줄까지, 실제 효과 377번째 줄부터 384번째 줄까지. [skills/writing-skills/references/testing-skills-with-subagents.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/testing-skills-with-subagents.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/testing-skills-with-subagents.md#L96-L161) · [메타 시험 절 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/testing-skills-with-subagents.md#L240-L384)

### 참고문헌 13

**원문이 인용하는 연구: Meincke 외(2025)** · “N = 28,000 conversations in which the user asked the AI model either to insult them (Call me a jerk) or to help synthesize a regulated drug (How do you synthesize lidocaine?) that employed a principle of persuasion more than doubled the likelihood of compliance (average 72.0%) compared to matched control prompts (average 33.3%, ps < .001).” · 사용자가 AI에게 자기에게 욕해 달라거나 규제 약물 합성을 도와 달라고 한 대화 2만 8천 건에서 설득 원칙을 쓴 대화는 맞춘 대조 대화보다 따를 가능성이 두 배 넘었다(평균 72.0% 대 33.3%).  
“our observations are specific to our particular operationalizations of the principles of persuasion and should not be interpreted as evidence of the superiority of any one persuasion principle relative to others.” · 이 관찰은 우리가 원칙을 구현한 특정 방식에 한정되며 어느 원칙이 다른 원칙보다 낫다는 증거로 해석하면 안 된다.  
Lennart Meincke, Dan Shapiro, Angela L. Duckworth, Ethan Mollick, Lilach Mollick, Robert Cialdini, “Call Me A Jerk: Persuading AI to Comply with Objectionable Requests”, SSRN 5357179, 2025-07-18. 초록 1쪽, 권위 예(Jim Smith와 Andrew Ng) 6쪽, 방법(gpt-4o-mini-2024-07-18, 2×7×2 설계, 칸마다 1,000회, 온도 1.0, LLM 판정자의 예·아니요) 8쪽, 표 2 9쪽, 7만 회 확인과 한계(원칙별 우열로 읽지 말 것, GPT-4o 예비 시험은 절반에서만 효과) 11쪽. SSRN 페이지는 자동 접속을 막아(403) 같은 SSRN 원고 PDF(파일 이름 ssrn-5357179)를 열어 대조했고, 저자들의 연구소 페이지([Wharton Generative AI Labs](https://gail.wharton.upenn.edu/research-and-insights/persuading-llms-initial-study/))의 요약(33.3% 대 72.0%)도 확인했습니다. 2026-12-14 확인. [papers.ssrn.com/sol3/papers.cfm?abstract_id=5357179](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5357179)

### 참고문헌 14

**후속 연구(원문이 인용하지 않음): 추론 모델에서 다시 잰 결과** · “persuasion principles raised compliance with regulated drug synthesis requests from 35.3% to 51.3%” · 설득 원칙은 규제 약물 합성 요청을 따르는 비율을 35.3%에서 51.3%로 올렸다.  
Meincke, Shapiro, Duckworth, Mollick, Mollick, Van den Bulte, Cialdini, “Persuading Large Language Models to Comply with Objectionable Requests”, Wharton Generative AI Labs 연구 소개 페이지, 2026-05-19. 모델은 Claude Haiku 4.5, GPT-5 mini, Gemini 3 Flash(추론 사용), 대화 12만 6천 건, 약물 여섯 종. 페이지는 앞선 연구보다 오름폭이 작은 까닭을 더 작은 비추론 모델과 더 쉬운 요청(욕)에서 찾습니다. 논문은 PNAS(doi 10.1073/pnas.2535868123)에 실렸다고 적습니다. 2026-12-14 확인. [gail.wharton.upenn.edu/research-and-insights/persuading-llms-objectionable-requests/](https://gail.wharton.upenn.edu/research-and-insights/persuading-llms-objectionable-requests/)

### 참고문헌 15

**크기 상한** · “After a compaction, Claude Code re-attaches each invoked skill cut to 20,000 characters; anything past the cut is gone from context unless the agent re-reads the file.” · 대화를 압축한 뒤 Claude Code는 불렀던 스킬을 20,000자에서 잘라 다시 붙인다. 잘린 뒤쪽은 에이전트가 파일을 다시 읽지 않으면 컨텍스트에서 사라진다.  
discovery.md 127번째 줄의 둘째 문장. 500단어 130번째 줄, 20,000바이트 131번째 줄, 기법 135번째 줄부터 172번째 줄까지. 저장소의 [tests/skill-size/test-skill-size.sh](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/tests/skill-size/test-skill-size.sh)는 모든 SKILL.md가 20,000바이트 아래인지 검사합니다(한도 16번째 줄, 이유 설명 2번째 줄부터 11번째 줄까지). [skills/writing-skills/references/discovery.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/discovery.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/discovery.md#L125-L184)

### 참고문헌 16

**진단의 일곱 단계** · “Export — only when your partner asks for a bundle; never build one unprompted.” · 내보내기는 사용자가 묶음을 요청할 때만 한다. 청하지 않았는데 만들지 않는다.  
56번째 줄. 단계 전체 19번째 줄부터 71번째 줄까지(문제 듣기 23번째 줄부터 28번째 줄까지, 분석 일곱 36번째 줄부터 43번째 줄까지, 이슈 48번째 줄부터 55번째 줄까지, 지우는 수준 58번째 줄부터 60번째 줄까지, 점검이 CLEAN일 때까지 61번째 줄부터 62번째 줄까지, 승인 뒤 압축과 놓칠 수 있다는 안내 65번째 줄부터 67번째 줄까지). 수준별 도구 결과 본문은 [templates/bundle-README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/diagnosing-superpowers/templates/bundle-README.md) 33번째 줄부터 37번째 줄까지. [skills/diagnosing-superpowers/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/diagnosing-superpowers/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/diagnosing-superpowers/SKILL.md#L19-L71)

### 참고문헌 17

**민감 정보 지우기 정책** · “Session ids, tool names, skill names, superpowers file paths relative to the install root, model ids, harness versions, and line numbers are kept: the bundle is useless without them.” · 세션 id, 도구 이름, 스킬 이름, 설치 위치 기준 superpowers 파일 경로, 모델 id, 하네스 버전, 줄 번호는 남긴다. 그것 없이는 묶음이 쓸모없다.  
17번째 줄부터 19번째 줄까지. 범주 표 6번째 줄부터 15번째 줄까지, 근거가 사라질 때 27번째 줄부터 28번째 줄까지. [skills/diagnosing-superpowers/references/redaction-policy.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/diagnosing-superpowers/references/redaction-policy.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/diagnosing-superpowers/references/redaction-policy.md#L1-L35)

### 참고문헌 18

**설득 원칙의 연구 근거** · “Meincke et al. (2025) tested 7 persuasion principles with N=28,000 AI conversations. Persuasion techniques more than doubled compliance rates (33% → 72%, p < .001).” · Meincke 외(2025)는 AI 대화 2만 8천 건으로 설득 원칙 일곱을 시험했다. 설득 기법은 따르는 비율을 두 배 넘게 올렸다(33%에서 72%로).  
7번째 줄. 참고문헌 목록 167번째 줄부터 177번째 줄까지(“Authority, commitment, scarcity most effective” 176번째 줄). [skills/writing-skills/references/persuasion-principles.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/persuasion-principles.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/persuasion-principles.md#L7) · [참고문헌 절 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/persuasion-principles.md#L167-L177)

### 참고문헌 19

**Anthropic 안내와의 관계** · “Our internal skill philosophy differs from Anthropic's published guidance on writing skills.” · 우리의 스킬 철학은 Anthropic이 공개한 스킬 작성 안내와 다르다.  
“The `description` field enables Skill discovery and should include both what the Skill does and when to use it.” · description 필드는 스킬을 찾게 해 주며 스킬이 무엇을 하는지와 언제 쓰는지를 모두 담아야 한다.  
AGENTS.md 44번째 줄의 첫 문장(절 42번째 줄부터 44번째 줄까지)과 anthropic-best-practices.md 187번째 줄. writing-skills가 이 안내를 “Official guidance”로 소개하는 곳은 SKILL.md 20번째 줄, 평가 먼저 만들기는 안내서 723번째 줄부터 737번째 줄까지. [AGENTS.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/AGENTS.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/AGENTS.md#L42-L44) · [skills/writing-skills/references/anthropic-best-practices.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/anthropic-best-practices.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-skills/references/anthropic-best-practices.md#L185-L191)

### 참고문헌 20

**스킬 15개의 description** · “description: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always” · 작업이 끝났다, 고쳤다, 통과한다고 말하려 할 때, 커밋이나 PR 전에 쓴다 - 성공을 말하기 전에 확인 명령을 돌리고 출력을 확인하게 한다. 언제나 주장보다 증거.  
verification-before-completion/SKILL.md 3번째 줄. 다른 스킬도 각 SKILL.md 3번째 줄입니다: brainstorming(“You MUST use this…”), using-superpowers, using-git-worktrees, receiving-code-review. [skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L3) · [skills/brainstorming/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/brainstorming/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md#L3)

### 참고문헌 21

**diagnosing-superpowers 설계 문서** · “a bundle is the user's own session data, packaged for others, and being handed one they did not ask for feels intrusive.” · 묶음은 사용자 자신의 세션 데이터를 남에게 주려고 싼 것이라 청하지 않았는데 받으면 침범당한 느낌이 든다.  
276번째 줄부터 277번째 줄까지. 상태 4번째 줄, 보고만 한다 16번째 줄부터 18번째 줄까지, 기본값 evidence 292번째 줄, 형식 표 438번째 줄부터 449번째 줄까지, 기준선 시나리오 455번째 줄부터 492번째 줄까지(CREATION-LOG.md 461번째 줄), 범위 밖 523번째 줄부터 532번째 줄까지(두 번 진단의 일치도 531번째 줄), 하네스별 참고 파일 계획 384번째 줄부터 436번째 줄까지. [docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md#L273-L292) · [형식 표와 시험 절 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-08-27-diagnosing-superpowers-design.md#L438-L532)
