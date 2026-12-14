# 8장 · 리뷰와 PR: 두 축으로 따로 검토하고 본문에는 그림과 증거와 병합 위험을 싣는다

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [lessons/0025-mattpocock-review-and-pr.html](../lessons/0025-mattpocock-review-and-pr.html) · 복습 노트: [reference/0025-mattpocock-review-and-pr.html](../reference/0025-mattpocock-review-and-pr.html)

## 이 장에서 기억할 판단

1. 하위 에이전트를 실행하기 전에 브랜치 이름이 틀렸거나 변경 사항이 없는지 확인하려고 Pocock은 사용자가 준 고정점으로 비교 명령부터 검증하게 했고 에이전트는 고정점이 없으면 사용자에게 물어 커밋된 변경만 검토합니다.
2. 판정을 하나로 합치면 어떤 기준을 통과하지 못했는지 놓칠 수 있어 원문은 저장소 표준(Standards)과 원래 명세(Spec)를 서로 다른 하위 에이전트에게 맡기도록 했고 에이전트는 두 검토 결과를 별도로 보고하며 양쪽을 통틀어 심각도 1위인 문제를 뽑지 않습니다.
3. PR 본문이 긴 글로만 채워지면 무엇이 바뀌었고 얼마나 위험한지 알기 어려워서 pr은 본문을 그림, 전후 증거, 병합 위험의 세 부분으로 나눠 에이전트가 "테스트 통과"라고만 쓰지 않고 변경 전후를 보여 주며 병합 위험을 반박할 수 있는 진술로 적게 했습니다.

## 한 문단 요약

code-review(모델 호출 스킬)는 사용자가 정한 고정점에서 `git diff ...HEAD`로 merge-base 이후 커밋된 변경만 검토합니다. 고정점이 없으면 사용자에게 묻고 이름이 잘못됐거나 변경 사항이 없으면 하위 에이전트를 실행하기 전에 멈춥니다. 검토 기준은 두 가지입니다. Standards는 저장소의 표준 문서와 공통 점검 항목(Fowler의 코드 냄새 열두 가지)에, Spec은 원래 명세에 비춥니다. 하위 에이전트 둘이 각각 새 컨텍스트에서 두 기준을 하나씩 맡아 동시에 검토합니다. 두 보고를 합치거나 순위를 다시 매기지 않습니다. pr(모델 호출 스킬)은 다른 스킬이 호출하지 않습니다. 에이전트가 PR 본문을 쓸 때 직접 호출합니다. 본문은 Summary(가장 작은 그림), Evidence(전후 비교), Merge Danger(되돌릴 수 있는지와 영향 범위)의 세 칸으로 씁니다.

## 기억할 원문

**잘못된 참조나 빈 변경은 병렬 하위 에이전트 둘 안이 아니라 여기서 실패해야 한다.** [[#참고문헌 1|1)]]

검토할 범위를 먼저 정해 확인합니다. 잘못된 이름이나 빈 변경은 병렬 작업을 띄우기 전에 드러나야 합니다.

**따로 보고해야 한 축이 다른 축을 가리지 않는다.** [[#참고문헌 1|1)]]

표준은 지켰는데 엉뚱한 것을 만든 코드, 요청대로 했는데 관례를 깬 코드가 있으니 두 판정을 섞지 않습니다. 마지막 요약도 축마다 가장 심각한 문제만 댑니다.

**저장소가 우선한다.** [[#참고문헌 1|1)]]

문서화된 저장소 표준이 공통 점검 항목(코드 냄새 목록)보다 우선합니다. 냄새는 언제나 "~일 수 있음"으로 보고하는 판단 사항입니다.

**모델 호출 스킬이라, 에이전트는 PR을 쓸 때마다 이 스킬을 꺼내 쓴다.** [[#참고문헌 4|4)]]

pr을 부르는 스킬은 없습니다. (해석) 주 흐름 밖에서 생기는 PR 본문까지 잡으려고 에이전트 판단에 맡긴 것으로 읽힙니다.

**되돌릴 수 있는 결정은 거꾸로 걸어 나올 수 있지만 되돌릴 수 없는 결정은 그럴 수 없다.** [[#참고문헌 3|3)]]

값싸게 되돌릴 수 있는 PR이 위험이 낮습니다. 문서는 이 판단이 검토자가 어디서 천천히 읽을지 알려 준다고 봅니다.

## 배운 개념

- 고정점과 점 세 개 비교: `git diff A...B`는 `git diff $(git merge-base A B) B`와 같습니다. 스테이징했거나 작업 폴더에만 있는 변경은 보지 않으니 먼저 커밋합니다. 그래서 implement는 커밋한 뒤 리뷰합니다. [[#참고문헌 1|1)]] [[#참고문헌 2|2)]]
- 명세를 찾는 순서: 커밋 메시지의 이슈 참조 → 인자로 받은 경로 → `docs/`·`specs/`·`.scratch/`의 명세 파일 → 사용자에게 묻기. 없으면 Spec 축은 "no spec available". [[#참고문헌 1|1)]]
- 하위 에이전트 지시: Standards는 위반마다 파일과 규칙, 냄새는 이름과 인용(냄새는 판단 사항, 도구가 잡는 것은 건너뜀). Spec은 빠진 요구, 범위 넘침, 잘못 구현한 요구를 명세 줄과 함께. 둘 다 400단어 이내. [[#참고문헌 1|1)]]
- 공통 점검 항목 열두 가지(코드의 설계 문제를 의심해 볼 코드 냄새, 원문은 smell baseline): Mysterious Name, Duplicated Code, Feature Envy, Data Clumps, Primitive Obsession, Repeated Switches, Shotgun Surgery, Divergent Change, Speculative Generality, Message Chains, Middle Man, Refused Bequest. 냄새마다 무엇인지와 고치는 방향이 붙어 있습니다. [[#참고문헌 1|1)]]
- 리팩터링이 옮겨 온 자리: 1.1.0판(PR #464)에서 tdd의 리팩터링 단계와 `refactoring.md`를 빼고 code-review에 냄새 목록을 넣었습니다. code-review 폴더에는 `SKILL.md`와 `agents/openai.yaml`뿐입니다. [[#참고문헌 5|5)]]
- pr의 세 칸: Summary는 의사코드, 호출 트리, 컴포넌트 트리, 파일 트리, Mermaid, 모양을 맞춘 diff 가운데 가장 작은 그림. Evidence는 화면이 바뀌고 환경이 갖춰져 있으면 스크린숏(S-tier), 그다음 테스트 결과나 콘솔 출력 같은 실행 증거(A-tier). Merge Danger는 되돌릴 수 있는지와 영향 범위 한 낱말. 그림 메뉴는 Dex Horthy의 show-me에서 복사해 왔습니다. [[#참고문헌 3|3)]]

## 배경지식과 비용

배경지식 (냄새 목록은 원문이 Fowler의 『Refactoring』 3장을 직접 출처로 밝힙니다. 아래 정의 글과 Google 문서는 이해를 돕는 연관 자료이며 Pocock이 참고했다는 뜻이 아닙니다)

- Fowler는 코드 냄새를 대개 더 깊은 문제와 맞닿은 겉의 신호라고 정의하고 늘 문제를 뜻하지는 않는다고 씁니다. [[#참고문헌 6|6)]] Google의 리뷰 기준은 완벽하지 않아도 코드 건강을 낫게 하면 승인하고 스타일에서는 스타일 가이드가 절대적 권위이며 고치지 않아도 되는 의견에는 "Nit:"을 붙이라고 합니다. [[#참고문헌 7|7)]]

비용과 한계

- 원문: 하위 에이전트의 보고는 가설이지 증거가 아닙니다. 실행마다 새 지적이 나와 수렴 보장이 없으니 규칙이 붙은 지적만 고치고 멈춥니다. 리뷰는 코드를 쓴 세션이 아닌 새 세션에서 합니다. 에이전트가 자기 변경을 "되돌릴 수 있음"이라 할 때 가장 의심합니다. [[#참고문헌 2|2)]] [[#참고문헌 3|3)]]
- 원문: 하위 에이전트가 `/code-review`를 다시 불러 50개 넘게 불어난 보고가 있지만 방지 문장은 하네스의 몫이라며 범위 밖으로 정했습니다. 내장 `/code-review`와 겹치는 이름은 플러그인 이름을 붙여 부릅니다. [[#참고문헌 8|8)]]
- 해석: 두 축을 합치지 않으니 무엇부터 고칠지는 사람이 정해야 합니다. 명세가 흐리면 Spec 축도 흐립니다.
- 판단 단계에서 다룰 질문: 수렴하지 않는 리뷰는 무엇을 기준으로 멈출까? 바꾼 에이전트가 내린 병합 위험 판단은 어떤 장치가 있어야 믿을 만할까?

## 복습 질문

에이전트가 code-review를 마친 뒤 "가장 심각한 문제는 `parseRow`의 Feature Envy일 수 있음, 나머지는 사소함"이라고 보고했는데, 명세에 있던 요구(내보낸 CSV 첫 줄에 열 이름)가 빠졌다는 이야기는 없습니다. 이 보고 방식이 원문의 어느 구절에 비춰 무엇을 어겼고 원문은 왜 그렇게 하지 말라고 하는지, 원문대로라면 보고는 어떤 모양이어야 하고 빠진 요구가 정말 검토됐는지 알려면 무엇을 확인해야 하는지 설명해 보세요.

예시 답에서는 원문이 요구한 행동(두 보고를 `## Standards`와 `## Spec` 아래 따로 두고 합치거나 순위를 다시 매기지 않음, 축마다 가장 심각한 문제만 적고 전체 1등은 뽑지 않음)과 원문이 댄 이유(한 축이 다른 축을 가림)를 짚습니다. 빠진 요구가 냄새보다 심각하다는 판단은 원문이 아니라 독자의 몫으로 나눕니다. 확인할 것은 Spec 덩어리가 있는지, 명세를 찾지 못해 "no spec available"이라고 적혀 있는지입니다.

[수업 질문](../lessons/0025-mattpocock-review-and-pr.html#recall)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**code-review/SKILL.md** · "A bad ref or empty diff should fail here, not inside two parallel sub-agents." · 잘못된 참조나 빈 변경은 병렬 하위 에이전트 둘 안이 아니라 여기서 실패해야 한다. (23번째 줄 둘째 문장) · "Reporting them separately stops one axis from masking the other." · 따로 보고해야 한 축이 다른 축을 가리지 않는다. (89번째 줄) · "**The repo overrides.**" · 저장소가 우선한다. (40번째 줄)  
두 축과 병렬 하위 에이전트 6번째 줄부터 11번째 줄까지, 고정점 17번째 줄부터 23번째 줄까지, 명세 출처 27번째 줄부터 32번째 줄까지, 공통 점검 항목 36번째 줄부터 56번째 줄까지, 하위 에이전트 지시 58번째 줄부터 74번째 줄까지, 모으기 78번째 줄부터 80번째 줄까지. [skills/engineering/code-review/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/code-review/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/code-review/SKILL.md#L1-L89)

### 참고문헌 2

**code-review 문서 페이지와 implement의 커밋 순서** · "The three-dot form measures from the merge-base and excludes staged and working-tree changes." · 점 세 개 형식은 merge-base에서 재며 스테이징한 변경과 작업 폴더의 변경을 뺀다. (81번째 줄 셋째 문장)  
새 세션 65번째 줄, 가설이지 증거가 아님 73번째 줄, 수렴 보장 없음 77번째 줄. `.changeset/implement-commit-before-review.md` 5번째 줄, implement/SKILL.md 15번째 줄과 17번째 줄. 점 세 개 비교는 git 공식 문서 git-diff(2026-12-13 확인). [docs/engineering/code-review.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/code-review.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/code-review.md#L65-L81) · [git-scm.com/docs/git-diff](https://git-scm.com/docs/git-diff)

### 참고문헌 3

**pr/SKILL.md, CREDITS.md, 문서 페이지** · "You can walk back through two-way doors, but not one-way doors." · 되돌릴 수 있는 결정은 거꾸로 걸어 나올 수 있지만 되돌릴 수 없는 결정은 그럴 수 없다. (SKILL.md 168번째 줄 둘째 문장)  
머리말 1번째 줄부터 10번째 줄까지, 템플릿 12번째 줄부터 33번째 줄까지, 그림 메뉴 41번째 줄부터 156번째 줄까지, Evidence 160번째 줄부터 164번째 줄까지, 영향 범위 170번째 줄. CREDITS.md 3번째 줄. 문서 페이지의 자기 판단을 믿지 말 것 31번째 줄. [skills/engineering/pr/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/pr/SKILL.md) · [CREDITS.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/pr/CREDITS.md) · [docs/engineering/pr.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/pr.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/pr/SKILL.md#L1-L170)

### 참고문헌 4

**ask-matt** · "It's model-invoked, so the agent reaches for it whenever it writes a PR." · 모델 호출 스킬이라 에이전트가 PR을 쓸 때마다 꺼내 쓴다. (32번째 줄 마지막 문장)  
모델 호출로 남길지 가르는 질문은 `.agents/invocation.md` 6번째 줄. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L32)

### 참고문헌 5

**리팩터링이 옮겨 온 기록** · "refactoring belongs to the review stage, so the refactor rule and `refactoring.md` moved out (its home is `code-review`)." · 리팩터링은 리뷰 단계에 속하므로 리팩터링 규칙과 refactoring.md를 뺐다(그 자리는 code-review다). (CHANGELOG.md 313번째 줄 마지막 문장)  
267번째 줄과 269번째 줄(code-review 승격과 냄새 목록). docs/engineering/tdd.md 31번째 줄, tdd/SKILL.md 38번째 줄. [CHANGELOG.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/CHANGELOG.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/CHANGELOG.md#L267-L313)

### 참고문헌 6

**배경지식: 코드 냄새** · "A code smell is a surface indication that usually corresponds to a deeper problem in the system." · 코드 냄새는 대개 시스템의 더 깊은 문제와 맞닿아 있는 겉의 신호다.  
Martin Fowler, "CodeSmell", 2006-02-09. 2026-12-13 확인. [martinfowler.com/bliki/CodeSmell.html](https://martinfowler.com/bliki/CodeSmell.html)

### 참고문헌 7

**배경지식: Google의 코드 리뷰 기준** · "On matters of style, the style guide is the absolute authority." · 스타일 문제에서는 스타일 가이드가 절대적 권위다.  
Google Engineering Practices, "The Standard of Code Review". 2026-12-13 확인. [google.github.io/eng-practices/review/reviewer/standard.html](https://google.github.io/eng-practices/review/reviewer/standard.html)

### 참고문헌 8

**재귀 호출과 이름 충돌** · "The harness should be responsible for stopping infinite subagent loops, not skills." · 무한한 하위 에이전트 반복을 멈추는 책임은 스킬이 아니라 하네스에 있다. (`.out-of-scope/subagent-recursion.md` 35번째 줄 첫 문장)  
docs/engineering/code-review.md 61번째 줄(50개 넘는 에이전트), `.out-of-scope/harness-name-collisions.md` 11번째 줄(이름공간을 붙여 부르기). [.out-of-scope/subagent-recursion.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/subagent-recursion.md) · [.out-of-scope/harness-name-collisions.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/harness-name-collisions.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/.out-of-scope/subagent-recursion.md#L35)
