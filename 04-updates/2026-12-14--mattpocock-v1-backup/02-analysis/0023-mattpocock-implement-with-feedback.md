# 6장 · 피드백 루프로 구현하기: 테스트 하나씩, 티켓 하나씩, 작업 그래프 한 번에

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

Pocock은 에이전트가 자기 코드가 어떻게 도는지 피드백을 받지 못하면 앞을 보지 못한 채 일한다고 봅니다. tdd는 그 피드백의 규칙을 담은 참고서(모델 호출 스킬)입니다. 테스트는 공개 인터페이스로 동작을 보고 기대값은 코드와 독립된 출처에서 가져오며 미리 합의한 테스트 경계에서만 씁니다. 인터페이스 모양이 문제면 codebase-design의 어휘를 빌립니다. 루프는 실패하는 테스트 하나와 최소 구현 하나를 되풀이하고 리팩터링은 code-review로 넘깁니다. implement는 티켓 하나를 현재 브랜치에서 만들어 커밋한 뒤 리뷰합니다. implement-spec은 티켓을 작업 그래프로 읽어 하위 에이전트마다 worktree를 주고 통합 브랜치에 모은 뒤, 모든 티켓이 끝나면 리뷰를 한 번 부릅니다.

## 기억할 원문

**자기가 만든 코드가 실제로 어떻게 돌아가는지 알려 주는 피드백이 없으면 에이전트는 앞을 보지 못한 채 일한다.** [[#참고문헌 1|1)]]

처방은 정적 타입, 브라우저 접근, 자동 테스트입니다.

**미리 합의한 테스트 경계에서만 테스트하라.** [[#참고문헌 2|2)]]

모든 것을 테스트할 수 없으니 노력을 중요한 경로와 복잡한 로직에 쓰려는 것입니다. 주 흐름에서는 to-spec이 이 합의를 먼저 받아 둡니다.

**한꺼번에 쓴 테스트는 상상한 동작을 검증한다.** [[#참고문헌 2|2)]]

테스트를 몽땅 먼저 쓰는 수평 슬라이스를 막습니다. 테스트 하나, 구현 하나를 되풀이합니다.

**리팩터링은 루프에 들어가지 않는다.** [[#참고문헌 2|2)]]

에이전트가 이 단계를 거의 하지 않았고 구현과 리뷰는 다른 세션이 낫다는 이유로 2026년 6월에 뺐습니다. 리팩터링은 code-review가 맡습니다. 스킬 설명은 아직 "red-green-refactor"라고 씁니다. [[#참고문헌 3|3)]]

**implement는 계획을 다시 열지 않는다.** [[#참고문헌 5|5)]]

앞에서 정한 것을 커밋으로 바꾸기만 합니다. 인터뷰도 다른 접근 제안도 없습니다.

**티켓은 단계 목록이 아니다. 서로 막는 관계로 이어진 작업 그래프다.** [[#참고문헌 6|6)]]

implement-spec은 지금 시작할 수 있는 티켓을 동시에 하위 에이전트에게 줍니다.

## 배운 개념

- 테스트 경계(seam): 내부를 들여다보지 않고 동작을 관찰하는 공개된 자리. 인터페이스가 곧 테스트하는 면이라 tdd는 모양이 문제일 때 codebase-design을 부릅니다. [[#참고문헌 2|2)]]
- 반패턴 세 가지: 구현에 묶인 테스트, 동어반복 테스트, 수평 슬라이스. [[#참고문헌 2|2)]]
- 목은 시스템 경계에서만: 외부 API, 데이터베이스(때때로), 시간과 난수, 파일 시스템(때때로). [[#참고문헌 4|4)]]
- implement의 피드백 배치: 타입 검사와 파일 하나짜리 테스트는 자주, 전체 테스트는 끝에 한 번. 커밋한 뒤 code-review(커밋된 차이만 봄). [[#참고문헌 5|5)]]
- implement-spec의 장치: 티켓마다 새 하위 에이전트와 worktree, 보고 전에 통합 브랜치 최신 상태 합치기, 위치만 건네는 소통, 첫 병합 뒤 조건부 초안 PR, 끝에 code-review 한 번, worktree 정리. [[#참고문헌 6|6)]]

## 판단 근거: 두 구현 스킬

| | implement | implement-spec |
| --- | --- | --- |
| 다음 티켓을 고르는 쪽 | 사람 | 지휘 에이전트 |
| 경계 합의 | 그 자리에서 물을 수 있음 | 대화가 없으니 명세나 티켓에 적어 둠 |
| code-review | 티켓마다, 커밋 뒤 | 모든 티켓이 끝난 뒤 한 번(중간에 돌리면 만들지 않은 티켓이 실패로 보임) |
| 전제 | 지금 브랜치가 맞는지 사람이 확인 | 하위 에이전트를 백그라운드로 돌리고 worktree를 주는 하네스. 아니면 느린 implement |

근거: [[#참고문헌 5|5)]] [[#참고문헌 6|6)]] [[#참고문헌 7|7)]]

## 배경지식과 비용

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. tdd 원문은 Beck이나 Fowler를 인용하지 않습니다.

- Beck의 Canon TDD는 목록을 모두 테스트로 바꾼 뒤 하나씩 통과시키는 것을 실수로 꼽습니다. [[#참고문헌 8|8)]] Fowler는 TDD를 망치는 가장 흔한 방법이 리팩터링 단계를 소홀히 하는 것이라고 씁니다. [[#참고문헌 9|9)]]
- **원문** tdd는 이 변경이 루프를 돌 가치가 있는지 정하지 않고 에이전트가 구현을 먼저 써도 받아들입니다. implement-spec은 리뷰 뒤 수정을 언제 멈출지 아직 정하지 않았습니다. [[#참고문헌 3|3)]] [[#참고문헌 7|7)]]
- **해석** 경계 합의에 사람의 시간과 판단이 들고 리뷰를 건너뛰면 리팩터링도 사라지며 implement-spec에서 마지막 리뷰가 놓친 것은 아무도 보지 않습니다.
- 판단 단계에서 다룰 질문: 독립된 정답이 없는 변경에서 루프를 돌릴지는 누가 정할까? implement와 implement-spec은 일의 어떤 성질로 가를까?

[수업 질문](../lessons/0023-mattpocock-implement-with-feedback.html#recall) · [수업](../lessons/0023-mattpocock-implement-with-feedback.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0023-mattpocock-implement-with-feedback.html)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**셋째 실패** · "Without feedback on how the code it produces actually runs, the agent will be flying blind." · 자기가 만든 코드가 실제로 어떻게 돌아가는지 알려 주는 피드백이 없으면 에이전트는 앞을 보지 못한 채 일한다.  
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

**implement** · "Run typechecking regularly, single test files regularly, and the full test suite once at the end." · 타입 검사와 테스트 파일 하나씩은 자주, 전체 테스트는 끝에 한 번 돌려라. (SKILL.md 13번째 줄) · "It never reopens the plan." · 계획을 다시 열지 않는다. (문서 페이지 5번째 줄 첫 문장)  
SKILL.md 커밋 15번째 줄, 리뷰 17번째 줄. [skills/engineering/implement/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/implement/SKILL.md) · [docs/engineering/implement.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/implement.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement/SKILL.md#L7-L17)

### 참고문헌 6

**implement-spec/SKILL.md** · "The tickets are not a list of steps. They are a **task graph** with blocking relationships between them." · 티켓은 단계 목록이 아니다. 서로 막는 관계로 이어진 작업 그래프다.  
13번째 줄의 첫째·둘째 문장. 새 컨텍스트 창 15번째 줄, 위치를 가리키는 소통 17번째 줄, 단계 23번째 줄부터 42번째 줄까지. [skills/engineering/implement-spec/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/implement-spec/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/implement-spec/SKILL.md#L13-L42)

### 참고문헌 7

**implement-spec 문서 페이지** · "If it runs mid-run, every unbuilt ticket reads as a failure." · 실행 중간에 돌리면 아직 만들지 않은 티켓이 모두 실패로 읽힌다.  
48번째 줄의 셋째 문장. 하네스 전제 22번째 줄, implement와의 차이 40번째 줄, 경계 52번째 줄. [docs/engineering/implement-spec.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/implement-spec.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/implement-spec.md#L22-L52)

### 참고문헌 8

**배경지식: Canon TDD** · "Mistake: convert all the items on the Test List into concrete tests, then make them pass one at a time." · 실수: 테스트 목록의 항목을 모두 구체적인 테스트로 바꾼 뒤 하나씩 통과시킨다.  
Kent Beck, "Canon TDD", 2023-12-11. 2026-12-13 확인. [newsletter.kentbeck.com/p/canon-tdd](https://newsletter.kentbeck.com/p/canon-tdd)

### 참고문헌 9

**배경지식: Fowler의 TDD 요약** · "The most common way that I hear to screw up TDD is neglecting the third step." · 내가 듣기로 TDD를 망치는 가장 흔한 방법은 셋째 단계를 소홀히 하는 것이다.  
Martin Fowler, "TestDrivenDevelopment", 2023-12-11. 2026-12-13 확인. [martinfowler.com/bliki/TestDrivenDevelopment.html](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
