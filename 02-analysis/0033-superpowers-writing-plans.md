# 3장 · 구현 계획 쓰기: writing-plans

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · Git `522986da` · [원본 이력](수업별-원본-이력.md)

수업: [0033 구현 계획 쓰기](../lessons/0033-superpowers-writing-plans.html) · 복습 노트: [HTML](../reference/0033-superpowers-writing-plans.html)

## 이 장에서 기억할 판단

1. 계획을 쓰던 최신 모델이 코드를 통째로 적다가 프로젝트 전체를 구현하려 들자 Vincent는 계획의 독자를 “정확한 인터페이스와 테스트만 알면 그 언어답게 코드를 쓰는 엔지니어”로 고쳐 쓰고 그가 알 수 없는 결정만 적으라고 했으며 그래서 에이전트는 함수 본문 대신 파일 경로, 시그니처, 설계 문서의 값, 테스트를 계획에 적습니다. [[#참고문헌 2|2)]] [[#참고문헌 4|4)]]
2. 계획은 코드를 대신 써 버리는 쪽과 “TBD”처럼 아무것도 정하지 않는 쪽 두 방향으로 실패할 수 있어 원문은 “구현자가 쓸 수 있는 합리적인 것이 딱 하나일 때 단계가 완성된다”는 기준을 두었고 에이전트는 단계마다 이 기준으로 본문을 비울지 값을 더 적을지 정합니다. [[#참고문헌 9|9)]]

## 한 문단 요약

writing-plans는 여러 단계로 된 작업의 설계 문서가 승인된 뒤, 코드를 건드리기 전에 구현 계획을 씁니다. [[#참고문헌 1|1)]] 계획을 얼마나 자세히 쓸지는 독자를 누구로 보느냐에 달려 있습니다. README는 여전히 “판단력 없는 신입”도 따라 할 계획을 말하지만, 6.4.2는 계획을 쓰던 모델이 프로젝트 전체를 구현하려 들자 스킬 본문의 독자를 인터페이스와 테스트만 알면 코드를 잘 쓰는 엔지니어로 바꿨습니다. [[#참고문헌 3|3)]] [[#참고문헌 4|4)]] 그래서 계획에는 그가 알 수 없는 결정(파일 경로, 시그니처, 설계 문서의 값, 테스트의 단언, 확인 명령)만 적고 본문은 맡깁니다. [[#참고문헌 2|2)]] 단계는 완전할 필요 없이 모호하지 않으면 되고 이 기준이 코드를 대신 쓰는 실패와 아무것도 정하지 않는 실패를 함께 막습니다. [[#참고문헌 9|9)]] 머리말 칸, 자체 점검, 실행 방식 묻기, 계획 커밋을 둘러싼 불일치는 수업의 심화 읽기에 있습니다. [[#참고문헌 5|5)]] [[#참고문헌 7|7)]] [[#참고문헌 8|8)]]

## 기억할 원문

**그가 알 수 없는 것은 당신이 내린 결정, 곧 어느 파일, 어떤 이름과 시그니처, 설계 문서의 어떤 값, 어떤 테스트인지다. 그것을 적어라.** [[#참고문헌 2|2)]]

6.4.2는 “맥락 없음, 의심스러운 취향”이라는 묘사를 이 문장으로 바꿨습니다. 계획을 쓰다 프로젝트 전체를 구현하려 드는 모델이 있었기 때문입니다. [[#참고문헌 4|4)]]

**구현자가 그 단계에서 쓸 수 있는 합리적인 것이 딱 하나일 때 단계는 완성이다. 완전할 필요는 없고 모호하지 않으면 된다.** [[#참고문헌 9|9)]]

코드보다 긴 계획은 코드를 대신 쓴 것이고 아무것도 정하지 않는 줄(“TBD” 등)은 반대편 실패입니다.

**작업의 구현자는 자기 작업만 본다. 이웃 작업이 쓰는 이름과 타입은 이 블록으로 안다.** [[#참고문헌 5|5)]]

Interfaces 블록이 있는 이유입니다. 실행 쪽 스크립트 task-brief는 머리말과 작업 하나만 잘라 지시서를 만듭니다. [[#참고문헌 6|6)]]

**설계 문서가 어떤 입력을 말하지 않았다고 그 입력이 프로그램을 깨뜨려도 된다는 허락은 아니다.** [[#참고문헌 5|5)]]

그런 입력 다섯을 Review Focus에 적고 테스트를 해당 작업에 넣습니다. 평가에서 구현자 모두가 같은 오류를 냈던 일이 이 칸의 근거입니다. [[#참고문헌 10|10)]]

**이것은 스스로 하는 점검표다. 보조 에이전트에게 보내는 것이 아니다.** [[#참고문헌 7|7)]]

## 한눈에 보는 규칙

| 항목 | 내용 |
| --- | --- |
| 단계 종류 넷 | 테스트 단계는 테스트 이름과 단언, 코드 단계는 시그니처·파일·설계 문서의 값(본문은 정해지지 않는 알고리즘이나 정해진 문구일 때만), 확인 단계는 명령과 통과 출력, 다른 작업 참조는 그 작업의 Interfaces [[#참고문헌 9\|9)]] |
| 크기 | 단계는 확인할 수 있는 결과가 있는 행동 하나(예전 “2~5분”). 작업은 자기 테스트 순환을 갖고 리뷰어 한 번의 검토 가치가 있는 가장 작은 단위 [[#참고문헌 11\|11)]] |
| 머리말 | For agentic workers, Goal, Architecture, Tech Stack, Spec, Global Constraints, Review Focus. 작업은 Files, Interfaces, 다섯 단계 [[#참고문헌 5\|5)]] |
| 7.1.0의 세 수정 | “(recommended)” 삭제, Modify 예시의 줄 번호 삭제, 커밋 예시의 `feat:` 삭제 [[#참고문헌 12\|12)]] |
| 자체 점검 다섯 | 설계 문서 범위, 단계 훑기, 타입 일관성, Review Focus, 비율 [[#참고문헌 7\|7)]] |
| 실행 인계 | 방식을 이미 말했으면 검토만 묻는다. 아니면 Subagent-driven과 Native 중 고르게 하고 이 계획에 맞는 쪽을 이유와 함께 권한다 [[#참고문헌 8\|8)]] |

## 판단의 근거

- 원문이 밝힌 이유: 계획이 코드를 옮겨 적고 프로젝트를 통째로 구현하려 들었다(6.4.2). 줄 번호는 앞 작업이 낡게 하고 `feat:`는 다른 프로젝트에 그대로 옮겨졌다(7.1.0). 구현자 모두가 암시된 입력에서 같은 오류를 냈다(6.4.1). [[#참고문헌 4|4)]] [[#참고문헌 12|12)]] [[#참고문헌 10|10)]]
- 해석: 셋 다 에이전트가 템플릿의 예시를 일반 규칙으로 따라 한다는 관찰에서 나왔다.

## 배경지식과 비용

- Kent Beck의 Canon TDD: 시나리오 목록 → 하나만 테스트로 → 통과 → 필요하면 리팩터링 → 반복. 테스트를 쓸 때의 결정은 주로 인터페이스 결정이고 내부는 나중에 정한다. 계획이 시그니처와 단언을 정하고 본문을 맡기는 구분과 맞닿아 있다(해석). Vincent가 이 글을 참고했다는 뜻은 아니다. [[#참고문헌 13|13)]]
- 원문: 위치 선호와 미리 정한 실행 방식은 사용자를 따른다. 비율 점검과 범위 확인이 지나친 계획을 거른다. [[#참고문헌 1|1)]] [[#참고문헌 7|7)]] [[#참고문헌 8|8)]]
- 해석: 시그니처와 파일 구조가 일찍 굳어 구현 중에 바꾸기 어렵다. “유능한 구현자” 가정과 9/9 결과는 특정 모델로 잰 것이다. [[#참고문헌 4|4)]]
- 원문끼리 어긋나는 곳: writing-plans에는 계획을 커밋하라는 지시가 없고 sdd-repo 주석은 “커밋하지 않은 채 둔다”고 하는데 7.1.0 릴리스 노트와 using-git-worktrees는 “방금 커밋한 계획”을 전제로 확인 단계를 둔다. [[#참고문헌 14|14)]] [[#참고문헌 15|15)]]

## 원본 경로

- `01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md` (204줄, 딸린 파일 없음)
- 비교용 7.0.2(커밋 `22f0b463`): `skills/writing-plans/SKILL.md`. 로컬 보관본은 없어 고정 커밋 링크로 확인한다.
- 관련: `RELEASE-NOTES.md`, `README.md`, `skills/subagent-driven-development/scripts/task-brief`, `docs/superpowers/specs/2026-06-10-strict-cost-sdd-design.md`, `docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md`

## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 7.1.0 · 2026-12-14 수집 · 원본 이력 522986da. 원본 링크는 보관본과 고정 커밋 522986dabe61efd8bee711a6ffe30df679cf6195를 가리킵니다.

### 참고문헌 1

**writing-plans의 적용 조건과 저장 위치**  
“Use when you have a spec or requirements for a multi-step task, before touching code” · 여러 단계로 된 작업의 설계 문서나 요구사항이 있을 때, 코드를 건드리기 전에 쓴다. (3번째 줄 description 전체)  
“**Save plans to:** `docs/superpowers/plans/YYYY-MM-DD-<feature-name>.md`” · 계획은 docs/superpowers/plans/YYYY-MM-DD-<기능 이름>.md에 저장하라. (16번째 줄) 17번째 줄은 사용자의 위치 선호가 이 기본값보다 앞선다고, 12번째 줄은 시작할 때 이 스킬을 쓴다고 알리라고 적는다.  
[skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L1-L17)

### 참고문헌 2

**계획의 독자(Overview)**  
“Write implementation plans for an engineer who has not seen this codebase or this spec. Assume they write idiomatic code in the project's language once they know the exact interface and the exact test, and that they will make a reasonable choice wherever the plan leaves one open. What they cannot know is what you decided: which files, which names and signatures, which values from the spec, which tests prove each task. Document those. Give them the whole plan as bite-sized tasks. DRY. YAGNI. TDD. Frequent commits.” · 이 코드베이스도 이 설계 문서도 본 적 없는 엔지니어를 위해 구현 계획을 써라. 정확한 인터페이스와 테스트를 알면 그 언어답게 코드를 쓰고, 계획이 열어 둔 곳에서는 합리적으로 고른다고 가정하라. 그가 알 수 없는 것은 당신이 내린 결정, 곧 어느 파일, 어떤 이름과 시그니처, 설계 문서의 어떤 값, 각 작업을 증명할 어떤 테스트인지다. 그것을 적어라. 계획 전체를 잘게 나눈 작업으로 줘라. DRY. YAGNI. TDD. 자주 커밋.  
10번째 줄 전체. 본문 인용은 둘째·셋째·넷째 문장이고 [...]는 둘째 문장 뒷부분을 줄인 자리다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L10)

### 참고문헌 3

**README의 신입 엔지니어 문장과 기본 흐름 2단계**  
“After you've signed off on the design, your agent puts together an implementation plan that's clear enough for an enthusiastic junior engineer with poor taste, no judgement, no project context, and an aversion to testing to follow.” · 당신이 설계를 승인하면 에이전트는 구현 계획을 짠다. 열정은 넘치지만 취향이 나쁘고, 판단력이 없고, 프로젝트 맥락을 모르고, 테스트를 싫어하는 신입 엔지니어도 따라 할 만큼 분명한 계획이다. (42번째 줄의 첫 문장)  
“**writing-plans** - Activates with approved design. Breaks work into bite-sized tasks. Every task has exact file paths and verification steps.” · 승인된 설계와 함께 적용된다. 일을 잘게 나눈 작업으로 쪼갠다. 작업마다 정확한 파일 경로와 확인 단계가 있다. (312번째 줄)  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L42-L312)  
7.1.0 릴리스 노트 132번째 줄은 README를 흐름 순서에 맞게 고쳤다고 적는다(워크트리 준비를 계획 승인 뒤로, 마지막 브랜치 리뷰 설명 추가). 42번째 줄은 바뀌지 않았다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L132)

### 참고문헌 4

**6.4.2: 결정을 적는 계획, 유능한 독자**  
“Some frontier models, including Opus 5.5, could get overzealous during plan writing and, with certain prompting, would sometimes try to implement the entire project while designing the plan.” · Opus 5.5를 비롯한 일부 최신 모델은 계획을 쓰며 지나치게 열을 내, 어떤 지시에서는 계획을 설계하다 프로젝트 전체를 구현하려 들었다. (274번째 줄의 셋째 문장)  
“This replaces "zero context, questionable taste." Steps are now sized as "one action with a checkable result" instead of "2-5 minutes."” · 이것이 “맥락 없음, 의심스러운 취향”을 대신한다. 단계 크기는 이제 “2~5분” 대신 “확인할 수 있는 결과가 있는 행동 하나”다. (280번째 줄의 둘째·셋째 문장)  
274번째 줄 마지막 부분은 원래 보고를 재현해 보니 임시 빌드가 사라지고 계획에 드는 시간이 4분의 1, 토큰이 약 3분의 1로 줄었다고, 278번째 줄은 “What a Step Contains”가 “No Placeholders”를 대신하며 임시 문구는 반대편 실패로 여전히 짚는다고, 279번째 줄은 비율 점검을, 281번째 줄은 새 스킬로 쓴 계획이 Sonnet 5에서 심어 둔 결함 시험 9/9를 통과해 코드를 다 적은 계획과 같았다고, 282번째 줄은 plan-document-reviewer-prompt.md를 지웠다고 적는다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L272-L282)

### 참고문헌 5

**계획 머리말과 작업 템플릿**  
“**Every plan MUST start with this header:**” · 모든 계획은 이 머리말로 시작해야 한다. (54번째 줄)  
“A task's implementer sees only their own task; this block is how they learn the names and types neighboring tasks use.” · 작업의 구현자는 자기 작업만 본다. 이웃 작업이 쓰는 이름과 타입은 이 블록으로 안다. (105번째 줄부터 106번째 줄까지)  
“The spec is a vision document: it says what the software must do, not everything it will meet, and its silence on an input is not permission for that input to break the program.” · 설계 문서는 비전 문서다. 소프트웨어가 해야 할 일을 말하지 만날 모든 것을 말하지 않는다. 어떤 입력에 대한 침묵은 그 입력이 프로그램을 깨뜨려도 된다는 허락이 아니다. (82번째 줄부터 85번째 줄까지)  
머리말은 56번째 줄부터 90번째 줄까지(For agentic workers 59, Goal 61, Architecture 63, Tech Stack 65, Spec 67–68, Global Constraints 70–75, Review Focus 77–87), 작업 템플릿은 94번째 줄부터 138번째 줄까지(Files 97–100, Interfaces 102–106, 단계 1~5는 108–137). [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L52-L138)

### 참고문헌 6

**7.1.0: 지시서에 머리말이 들어가다**  
“**Each task brief includes the plan's goal and global constraints.** Implementers used to miss requirements above the first task.” · 작업 지시서마다 계획의 목표와 전역 제약이 들어간다. 전에는 구현자가 첫 작업 위의 요구를 놓쳤다. (48번째 줄)  
49번째 줄은 마지막 작업의 지시서가 다음 계획 수준 제목에서 끝나 계획 작성자를 위한 검토·인계 메모가 섞이지 않게 됐다고, 50번째 줄은 두 실행 스킬이 계획의 마무리 점검을 계획에서 직접 읽어 마지막 리뷰 전에 돌린다고 적는다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L45-L50)  
7.0.2 절 180번째 줄은 작업 제목이 영어가 아니면 “Task” 낱말을 써야 한다고 알려 준다고 적는다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L180)

### 참고문헌 7

**자체 점검**  
“This is a checklist you run yourself — not a subagent dispatch.” · 이것은 스스로 하는 점검표다. 보조 에이전트에게 보내는 것이 아니다. (165번째 줄의 둘째 문장)  
167번째 줄부터 175번째 줄까지는 다섯 항목(설계 문서 범위, 단계 훑기, 타입 일관성, Review Focus, 비율), 177번째 줄은 문제를 그 자리에서 고치고 다시 점검하지 않으며 작업이 없는 요구를 찾으면 작업을 더한다고 적는다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L163-L177)

### 참고문헌 8

**실행 인계**  
“If they have already explicitly supplied an execution method, ask them to review the plan and confirm it captures what they want; wait for that review before implementation, then use the preserved method.” · 사용자가 실행 방식을 이미 분명히 정했으면 계획을 검토해 원하는 것이 담겼는지 확인해 달라고 하라. 구현 전에 그 검토를 기다린 뒤 정해 둔 방식을 써라. (182번째 줄부터 184번째 줄까지)  
181번째 줄은 계획 링크를 건네라고, 185번째 줄은 그 밖의 경우 검토와 함께 실행 방식을 고르게 하라고, 191번째·192번째 줄은 두 선택지와 비용, 194번째 줄은 이 계획에 권할 쪽과 그 이유(작업끼리 인터페이스에 얼마나 기대는지, 작업 수, 나간 실수의 비용)를, 198번째 줄은 방식이 이미 정해졌을 때의 질문을, 200번째 줄부터 204번째 줄까지는 고른 쪽을 필수 하위 스킬로 적는다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L179-L204)

### 참고문헌 9

**단계에 담을 것(What a Step Contains)**  
“A step is done when the implementer can write exactly one reasonable thing from it. That is the whole requirement: unambiguous, not complete.” · 구현자가 그 단계에서 쓸 수 있는 합리적인 것이 딱 하나일 때 단계는 완성이다. 요구는 그것뿐이다. 완전함이 아니라 모호하지 않음. (142번째 줄부터 143번째 줄까지)  
“A plan is the set of decisions the implementer cannot make alone. A plan longer than the code it describes has written the code instead.” · 계획은 구현자가 혼자 내릴 수 없는 결정의 모음이다. 설명하는 코드보다 긴 계획은 코드를 대신 쓴 것이다. (157번째 줄부터 158번째 줄까지)  
146번째 줄부터 155번째 줄까지는 테스트·코드·확인·다른 작업 참조의 네 종류를, 158번째 줄부터 161번째 줄까지는 아무것도 정하지 않는 줄의 예(“TBD”, “handle edge cases”, “add appropriate validation”, “write tests for the above”, 어느 작업도 정의하지 않은 타입이나 함수)와 자체 점검이 두 실패를 다 잡는다고 적는다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L140-L161)

### 참고문헌 10

**6.4.1: Review Focus를 넣은 이유**  
“In evals, every implementer shipped the same crash on an input the spec implied but never named; this section exists to catch that.” · 평가에서 모든 구현자가 설계 문서가 암시만 하고 이름은 대지 않은 입력에서 같은 충돌을 냈다. 이 절은 그것을 잡으려고 있다.  
308번째 줄의 마지막 문장. 같은 줄 앞부분은 이 절에 설계 문서가 암시하지만 어느 작업의 테스트도 건드리지 않는 입력이나 실패 유형을 다섯 개까지 적고 각각을 코드를 맡은 작업의 테스트로 고정한다고 적는다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L305-L308)

### 참고문헌 11

**작업 크기와 단계 크기**  
“A task is the smallest unit that carries its own test cycle and is worth a fresh reviewer's gate.” · 작업은 자기 테스트 순환을 갖고 새 리뷰어의 검토 한 번을 받을 가치가 있는 가장 작은 단위다. (36번째 줄부터 37번째 줄까지)  
“**Each step is one action with a checkable result:**” · 단계 하나는 확인할 수 있는 결과가 있는 행동 하나다. (45번째 줄)  
37번째 줄부터 41번째 줄까지는 준비·설정·뼈대·문서 단계를 그것이 필요한 작업에 합치고 리뷰어가 한 작업은 반려하며 옆 작업은 승인할 수 있는 곳에서만 나누며 작업마다 따로 테스트할 수 있는 결과로 끝난다고, 46번째 줄부터 50번째 줄까지는 다섯 예를 적는다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md#L34-L50)  
6.0.0 릴리스 노트 507번째 줄은 이렇게 쓴 계획이 수정 한 차례로 끝났고 대조군은 두세 차례에서 네 차례가 필요했으며 실제 버그를 냈다고 적는다. [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L501-L507)

### 참고문헌 12

**7.1.0 Writing Plans 항목과 7.0.2와의 차이**  
“**The plan header leaves the choice of executor open.** It used to recommend subagents even when the agent recommended working inline.” · 계획 머리말이 실행 방식 선택을 열어 둔다. 전에는 에이전트가 직접 실행을 권할 때도 보조 에이전트를 권했다. (41번째 줄)  
“**The template identifies files by path alone.** Earlier tasks can make line numbers stale before you get to the edit.” · 템플릿이 파일을 경로로만 가리킨다. 앞 작업이 그 편집에 닿기 전에 줄 번호를 낡게 만들 수 있다. (42번째 줄)  
“**The sample commit message drops the `feat:` prefix.** Agents copied it into projects that used other commit styles.” · 예시 커밋 메시지에서 feat: 접두사를 뺀다. 에이전트가 다른 커밋 형식을 쓰는 프로젝트에 그것을 옮겨 썼다. (43번째 줄)  
[RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L39-L43)  
7.0.2 보관본의 같은 파일은 59번째 줄에 “(recommended)”, 99번째 줄에 `existing.py:123-145`, 136번째 줄에 `"feat: add specific feature"`를 적는다. 두 보관본을 diff로 비교하면 바뀐 줄은 이 셋뿐이다. [skills/writing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-02--22f0b463e7a5/files/skills/writing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/writing-plans/SKILL.md#L59-L136)

### 참고문헌 13

**Kent Beck, “Canon TDD” (2023년 12월 11일)**  
“Write a list of the test scenarios you want to cover” · 다룰 테스트 시나리오 목록을 써라. “Turn exactly one item on the list into an actual, concrete, runnable test” · 목록의 항목 딱 하나를 실제로 실행할 수 있는 구체적인 테스트로 바꿔라. “Change the code to make the test (& all previous tests) pass (adding items to the list as you discover them)” · 그 테스트(와 이전 테스트 모두)가 통과하도록 코드를 바꿔라(새로 발견한 항목은 목록에 더한다). “Optionally refactor to improve the implementation design” · 필요하면 구현 설계를 낫게 리팩터링하라. “Until the list is empty, go back to #2” · 목록이 빌 때까지 2번으로 돌아가라.  
“It's in the writing of this test that you'll begin making design decisions, but they are primarily interface decisions.” · 설계 결정은 이 테스트를 쓰면서 시작되지만, 그것은 주로 인터페이스 결정이다.  
“Chill. There will be plenty of time to decide how the internals will look later.” · 진정하라. 내부가 어떻게 생길지는 나중에 정할 시간이 넉넉하다. (테스트 목록 단계에서 구현 설계 결정을 섞는 실수에 대한 설명) [newsletter.kentbeck.com/p/canon-tdd](https://newsletter.kentbeck.com/p/canon-tdd) · 2026-12-14 열람

### 참고문헌 14

**“writing-plans는 계획을 커밋하지 않은 채 둔다”**  
“An executor working in a linked worktree commonly holds an absolute path to the plan in the main checkout (writing-plans leaves the plan uncommitted there), and its workspace and commits belong to the worktree it is working in.” · 연결된 워크트리에서 일하는 실행자는 흔히 주 작업 폴더에 있는 계획의 절대 경로를 갖고 있고(writing-plans는 거기에 계획을 커밋하지 않은 채 둔다), 그 작업 공간과 커밋은 지금 일하는 워크트리에 속한다.  
7번째 줄부터 10번째 줄까지. [skills/subagent-driven-development/scripts/sdd-repo](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/scripts/sdd-repo) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/scripts/sdd-repo#L7-L13)  
시험 1070번째 줄부터 1072번째 줄까지의 주석도 같은 말을 적는다. [tests/claude-code/test-sdd-workspace.sh](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/tests/claude-code/test-sdd-workspace.sh) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/tests/claude-code/test-sdd-workspace.sh#L1070-L1072)

### 참고문헌 15

**“방금 커밋한 계획”**  
“Some tools start from the remote default branch, leaving behind the plan you just committed.” · 어떤 도구는 원격 기본 브랜치에서 시작해 방금 커밋한 계획을 두고 간다. (7.1.0 릴리스 노트 27번째 줄의 둘째 문장) [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L27)  
“A native tool may start the new worktree from the remote default branch instead of `<START_HEAD>`, leaving behind unpushed local commits such as a just-written plan.” · 하네스 고유 도구는 새 워크트리를 START_HEAD 대신 원격 기본 브랜치에서 시작해, 방금 쓴 계획 같은 밀어 올리지 않은 로컬 커밋을 두고 갈 수 있다. (63번째 줄의 셋째 문장) [skills/using-git-worktrees/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-git-worktrees/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md#L63)
