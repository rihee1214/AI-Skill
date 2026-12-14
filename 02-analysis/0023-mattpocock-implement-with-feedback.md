# 6장 · 피드백 루프로 구현하기: 테스트 하나씩, 티켓 하나씩, 리뷰는 알맞은 때에

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Pocock은 에이전트가 자신이 작성한 코드의 실제 동작에 관해 피드백을 받지 못하면 작업 결과를 모른 채 다음 단계로 넘어간다고 봅니다. tdd는 그 피드백의 규칙을 담은 참고서(모델 호출 스킬)입니다. 테스트는 미리 합의한 경계에서 공개 인터페이스로 동작을 검사합니다. 한 번에 테스트 하나만 작성해 실패하는지 확인한 뒤 통과시킵니다. 리팩터링은 이 순환에서 빼 code-review로 넘겼습니다. 리뷰는 비교할 변경 사항이 모두 준비됐을 때 요청합니다. implement는 티켓 하나를 현재 브랜치에 커밋한 뒤 리뷰합니다. code-review가 커밋된 변경만 비교하기 때문입니다(문서 페이지는 아직 “리뷰 → 커밋”으로 적어 원문끼리 어긋납니다). implement-spec은 티켓을 작업 그래프로 읽어 하위 에이전트에게 나눠 맡깁니다. 모든 티켓이 통합 브랜치에 모인 뒤 리뷰를 한 번 요청합니다. code-review가 명세 전체와 비교하므로 중간에 실행하면 아직 만들지 않은 티켓이 모두 실패로 보입니다.

## 이 장에서 기억할 판단

1. 에이전트가 자신이 만든 코드의 실제 동작을 모른 채 일하지 않도록 tdd는 미리 합의한 경계에서 공개 인터페이스로 동작을 검사하라고 지시하며 이에 따라 에이전트는 테스트를 쓰기 전에 검사할 경계를 적어 사용자에게 확인받습니다. [[#참고문헌 2|2)]]
2. 테스트를 한꺼번에 먼저 쓰면 상상한 동작만 검사하게 되므로 tdd의 “한 번에 한 조각” 규칙에 따라 에이전트는 테스트 하나가 실패했다가 통과하는 것을 확인한 뒤에야 다음 테스트를 쓰고 리팩터링은 리뷰 단계로 넘깁니다. [[#참고문헌 2|2)]] [[#참고문헌 3|3)]]
3. 검토할 변경 사항이 없거나 미완성 기능을 결함으로 오인하는 일을 막기 위해 에이전트는 implement를 쓸 때는 커밋한 뒤에, implement-spec을 쓸 때는 모든 티켓이 모인 뒤에 한 번 리뷰를 요청합니다. [[#참고문헌 5|5)]] [[#참고문헌 7|7)]]

## 기억할 원문

**자기가 만든 코드가 실제로 어떻게 작동하는지 알려 주는 피드백이 없으면 에이전트는 앞을 보지 못한 채 일한다.** [[#참고문헌 1|1)]]

Pocock이 제시한 해결책은 정적 타입을 쓰고 에이전트가 브라우저에 접근할 수 있게 하며 테스트를 자동화하는 것입니다.

**미리 합의한 테스트 경계에서만 테스트하라.** [[#참고문헌 2|2)]]

모든 것을 테스트할 수 없으니 중요한 경로와 복잡한 로직에 노력을 모으려는 것입니다. 주 흐름에서는 to-spec이 이 합의를 먼저 받아 둡니다.

**한꺼번에 쓴 테스트는 상상한 동작을 검증한다.** [[#참고문헌 2|2)]]

테스트를 몽땅 먼저 쓰는 수평 슬라이스를 막습니다. 테스트 하나, 구현 하나를 되풀이합니다.

**리팩터링은 이 순환에 들어가지 않는다.** [[#참고문헌 2|2)]]

에이전트가 이 단계를 거의 실행하지 않았고 구현과 리뷰는 다른 세션이 낫다는 이유로 2026년 6월에 뺐습니다. 리팩터링은 code-review가 맡습니다. 스킬 설명은 아직 "red-green-refactor"라고 씁니다. [[#참고문헌 3|3)]]

**끝나면 현재 브랜치에 커밋하라. 그다음 code-review를 불러 검토하라.** [[#참고문헌 5|5)]]

code-review는 커밋된 변경만 비교하므로 커밋을 먼저 합니다. 같은 보관본의 implement 문서 페이지는 "code-review를 실행한 뒤 커밋"으로 적어 원문끼리 어긋납니다. 이럴 때는 에이전트가 실제로 읽는 SKILL.md와 리뷰가 비교하는 범위를 확인합니다.

**모든 티켓이 끝나면 통합 브랜치에 code-review를 불러라.** [[#참고문헌 6|6)]]

implement-spec은 티켓을 작업 그래프로 읽어 선행 작업이 모두 끝나 바로 시작할 수 있는 티켓(frontier)을 하위 에이전트에게 나눠 주고, 리뷰는 마지막에 한 번 부릅니다. code-review가 명세 전체와 비교하므로 중간에 실행하면 아직 만들지 않은 티켓이 모두 실패로 보입니다. [[#참고문헌 7|7)]]

## 배운 개념

- 테스트 경계(seam): 내부를 들여다보지 않고 동작을 관찰하는 공개된 자리. 인터페이스가 곧 테스트하는 면이라 tdd는 모양이 문제일 때 codebase-design을 부릅니다. [[#참고문헌 2|2)]]
- 반패턴 세 가지: 구현에 묶인 테스트, 동어반복 테스트, 수평 슬라이스. [[#참고문헌 2|2)]]
- 목은 시스템 경계에서만: 외부 API, 데이터베이스(때때로), 시간과 난수, 파일 시스템(때때로). [[#참고문헌 4|4)]]
- implement의 피드백 배치: 타입 검사와 파일 하나짜리 테스트는 자주, 전체 테스트는 끝에 한 번. 계획을 다시 열지 않고 정해진 일을 커밋으로 바꿉니다. 커밋한 뒤 code-review(커밋된 변경만 비교). [[#참고문헌 5|5)]]
- implement-spec의 장치: 티켓마다 새 하위 에이전트와 worktree, 보고 전에 통합 브랜치 최신 상태 합치기, 위치만 건네는 소통, 첫 병합 뒤 조건부 초안 PR, 끝에 code-review 한 번, worktree 정리. [[#참고문헌 6|6)]]

## 판단 근거: 두 구현 스킬

| | implement | implement-spec |
| --- | --- | --- |
| 다음 티켓을 고르는 쪽 | 사람 | 지휘 에이전트 |
| 경계 합의 | 그 자리에서 물을 수 있음 | 대화가 없으니 명세나 티켓에 적어 둠 |
| code-review | 티켓마다, 커밋 뒤 | 모든 티켓이 끝난 뒤 한 번(중간에 실행하면 만들지 않은 티켓이 실패로 보임) |
| 전제 | 지금 브랜치가 맞는지 사람이 확인 | 하위 에이전트를 백그라운드에서 실행하고 worktree를 주는 하네스. 아니면 느린 implement |

근거: [[#참고문헌 5|5)]] [[#참고문헌 6|6)]] [[#참고문헌 7|7)]]

## 배경지식과 비용

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. tdd 원문은 Beck이나 Fowler를 인용하지 않습니다.

- Beck의 Canon TDD는 목록을 모두 테스트로 바꾼 뒤 하나씩 통과시키는 것을 실수로 꼽습니다. [[#참고문헌 8|8)]] Fowler는 TDD를 망치는 가장 흔한 방법이 리팩터링 단계를 소홀히 하는 것이라고 씁니다. [[#참고문헌 9|9)]]
- **원문** tdd는 이 변경에 실패·통과 순환을 적용할 가치가 있는지 정하지 않고 에이전트가 구현을 먼저 써도 받아들입니다. implement-spec은 리뷰 뒤 수정을 언제 멈출지 아직 정하지 않았습니다. [[#참고문헌 3|3)]] [[#참고문헌 7|7)]]
- **해석** 경계 합의에 사람의 시간과 판단이 듭니다. 리뷰를 건너뛰면 리팩터링도 함께 사라지고, implement-spec에서는 마지막 리뷰가 놓친 것은 아무도 보지 않은 채 남을 수 있습니다.
- 판단 단계에서 다룰 질문: 테스트를 하나씩 작성한다는 규칙은 어떤 문제를 예방하며 어떤 비용이 드는가? 티켓을 병렬로 구현해도 전체 개발 시간이 줄어들지 않는 이유는 무엇인가?

## 복습 질문

implement-spec 실행 중 세 번째 티켓이 병합된 뒤 따로 실행한 /code-review에서 지적이 쏟아졌을 때, 그 이유를 원문 구절로 설명하고 "중간 리뷰 결과는 전부 무시하자"는 결론에 원문이 요구한 행동과 내가 추론한 대응을 나눠 답합니다. 핵심은 아직 만들지 않은 티켓 때문에 나온 지적과 이미 구현한 기능의 실제 결함을 구분하는 것입니다.

[수업 질문](../lessons/0023-mattpocock-implement-with-feedback.html#recall) · [수업](../lessons/0023-mattpocock-implement-with-feedback.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0023-mattpocock-implement-with-feedback.html)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**셋째 실패** · "Without feedback on how the code it produces actually runs, the agent will be flying blind." · 자기가 만든 코드가 실제로 어떻게 작동하는지 알려 주는 피드백이 없으면 에이전트는 앞을 보지 못한 채 일한다.  
175번째 줄의 둘째 문장. 처방 177번째 줄. [README.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md#L167-L181)

### 참고문헌 2

**tdd/SKILL.md** · "Test only at pre-agreed seams." · 미리 합의한 테스트 경계에서만 테스트하라. (22번째 줄 첫 문장) · "Bulk tests verify _imagined_ behavior" · 한꺼번에 쓴 테스트는 상상한 동작을 검증한다. (32번째 줄 둘째 문장 앞부분) · "Refactoring is not part of the loop." · 리팩터링은 루프에 들어가지 않는다. (38번째 줄)  
codebase-design 호출 26번째 줄, 반패턴 30번째 줄부터 32번째 줄까지, 루프 규칙 36번째 줄부터 38번째 줄까지. [skills/engineering/tdd/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/tdd/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/tdd/SKILL.md#L12-L38)

### 참고문헌 3

**tdd 문서 페이지** · "There is no refactor phase. The skill dropped it in June 2026 because agents almost never performed it, and because review and implementation work better as separate sessions." · 리팩터링 단계는 없다. 에이전트가 거의 수행하지 않았고 리뷰와 구현은 다른 세션으로 하는 편이 낫기 때문에 2026년 6월에 뺐다.  
31번째 줄의 셋째·넷째 문장. 빈 곳 21번째 줄, 구현을 먼저 쓴 일 59번째 줄. [docs/engineering/tdd.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/tdd.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/tdd.md#L21-L59)

### 참고문헌 4

**mocking.md** · "Mock at **system boundaries** only" · 목은 시스템 경계에서만 써라.  
3번째 줄. 쓸 곳 5번째 줄부터 8번째 줄까지, 쓰지 않을 곳 12번째 줄부터 14번째 줄까지. [skills/engineering/tdd/mocking.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/tdd/mocking.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/tdd/mocking.md#L1-L14)

### 참고문헌 5

**implement** · "Once done, commit your work to the current branch." · 끝나면 현재 브랜치에 커밋하라. (SKILL.md 15번째 줄) · "Then call the Skill tool with "code-review" to review the work." · 그다음 code-review를 불러 검토하라. (SKILL.md 17번째 줄 첫 문장) · "It never reopens the plan." · 계획을 다시 열지 않는다. (문서 페이지 5번째 줄 첫 문장)  
SKILL.md 피드백 배치 13번째 줄. 문서 페이지의 리뷰한 뒤 커밋하는 단계 39번째 줄, 리뷰가 변경을 보지 못한다는 보고 65번째 줄. 커밋을 먼저 하게 바꾼 변경 기록 [.changeset/implement-commit-before-review.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.changeset/implement-commit-before-review.md) 5번째 줄, code-review의 비교 명령 [code-review/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/code-review/SKILL.md) 21번째 줄. [skills/engineering/implement/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/implement/SKILL.md) · [docs/engineering/implement.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/implement.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement/SKILL.md#L7-L17)

### 참고문헌 6

**implement-spec/SKILL.md** · "Once all tickets are complete, call the Skill tool with `code-review` on the integration branch." · 모든 티켓이 끝나면 통합 브랜치에 code-review를 불러라. (38번째 줄 첫 문장) · "The tickets are not a list of steps. They are a **task graph** with blocking relationships between them." · 티켓은 단계 목록이 아니다. 서로 막는 관계로 이어진 작업 그래프다. (13번째 줄의 첫째·둘째 문장)  
새 컨텍스트 창 15번째 줄, 위치를 가리키는 소통 17번째 줄, 단계 23번째 줄부터 42번째 줄까지. [skills/engineering/implement-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/implement-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement-spec/SKILL.md#L13-L42)

### 참고문헌 7

**implement-spec 문서 페이지** · "If it runs mid-run, every unbuilt ticket reads as a failure." · 작업 도중에 실행되면 아직 만들지 않은 티켓이 모두 실패로 읽힌다.  
48번째 줄의 셋째 문장. 같은 줄에 마지막 리뷰가 실제 문제를 찾을 것으로 예상하라는 문장이 있다. 하네스 전제 22번째 줄, implement와의 차이 40번째 줄, 경계 52번째 줄. [docs/engineering/implement-spec.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/implement-spec.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/implement-spec.md#L22-L52)

### 참고문헌 8

**배경지식: Canon TDD** · "Mistake: convert all the items on the Test List into concrete tests, then make them pass one at a time." · 실수: 테스트 목록의 항목을 모두 구체적인 테스트로 바꾼 뒤 하나씩 통과시킨다.  
Kent Beck, "Canon TDD", 2023-12-11. 2026-12-13 확인. [newsletter.kentbeck.com/p/canon-tdd](https://newsletter.kentbeck.com/p/canon-tdd)

### 참고문헌 9

**배경지식: Fowler의 TDD 요약** · "The most common way that I hear to screw up TDD is neglecting the third step." · 내가 듣기로 TDD를 망치는 가장 흔한 방법은 셋째 단계를 소홀히 하는 것이다.  
Martin Fowler, "TestDrivenDevelopment", 2023-12-11. 2026-12-13 확인. [martinfowler.com/bliki/TestDrivenDevelopment.html](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
