# 8장 · 증거로 끝내고 리뷰 주고받기

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 에이전트가 확인하지 않고 “다 됐습니다”라고 보고하면 사용자가 그 말을 믿고 넘어가기 때문에 Vincent는 이번 메시지에서 확인 명령을 돌리지 않았으면 통과한다고 말할 수 없다고 적었고 에이전트는 완료를 말하기 전에 명령을 새로 돌리고 그 출력을 증거로 함께 보여 줍니다.
2. 작업한 에이전트가 자기 변경을 다시 읽으면 처음 놓친 곳을 또 놓치기 쉬워 원문은 리뷰를 새 리뷰어 보조 에이전트에게 맡기되 세션 기록 대신 평가에 필요한 맥락만 골라 주라고 했고 에이전트는 대화를 통째로 넘기지 않고 무엇을 만들었는지, 무엇을 해야 하는지, 시작 커밋과 끝 커밋만 적어 보냅니다.
3. 리뷰 지적에 “맞습니다!”부터 말하고 바로 고치면 틀린 지적까지 코드에 들어가기 때문에 원문은 구현하기 전에 확인하고 사회적 편안함보다 기술적 정확성을 앞세우라고 했고 에이전트는 지적을 코드베이스와 대조한 뒤 맞으면 고치고 틀리면 기술적 근거를 들어 반박합니다.

## 한 문단 요약

세 스킬은 확인하지 않은 채 “됐다”, “맞다”고 말하는 습관을 세 자리에서 막습니다. verification-before-completion은 이번 메시지에서 돌린 확인 명령의 출력만 증거로 치고 그 출력을 보인 뒤에야 완료를 말하게 합니다. requesting-code-review는 새 리뷰어 보조 에이전트에게 세션 기록 대신 골라 만든 맥락(무엇을 만들었나, 무엇을 해야 하나, 시작·끝 커밋)을 줍니다. receiving-code-review는 시늉뿐인 동의를 막고 지적을 코드베이스와 대조한 뒤 맞으면 고쳐서 바꾼 것만 말하고 틀리면 기술적 근거를 들어 반박하게 합니다.

## 기억할 원문

**이번 메시지에서 확인 명령을 돌리지 않았다면 통과한다고 말할 수 없다.** [[#참고문헌 1|1)]]

증거에 시점이 붙습니다. 앞에서 통과한 테스트도 그 뒤 코드를 고쳤으면 증거가 아닙니다. 에이전트는 “통과할 거예요” 대신 방금 돌린 명령의 출력을 보이며 말합니다.

**리뷰어는 평가에 필요한 맥락을 골라 만든 것으로 받는다. 지금 세션의 기록은 절대 넘기지 않는다.** [[#참고문헌 3|3)]]

세션 기록을 넘기면 리뷰어가 작업물 대신 작성자의 사고 과정을 따라갑니다. [[#참고문헌 4|4)]] 에이전트는 템플릿의 네 자리만 채워 맡깁니다.

**구현하기 전에 확인하라. 짐작하기 전에 물어라. 사회적 편안함보다 기술적 정확성이 먼저다.** [[#참고문헌 21|21)]]

“You're absolutely right!”는 지시 파일을 대놓고 어기는 말로 금지됩니다. [[#참고문헌 5|5)]] [[#참고문헌 6|6)]] 확인한 뒤 맞으면 감사 대신 “Fixed. …”나 코드로 답하고 틀리면 기술적 근거로 반박합니다. [[#참고문헌 7|7)]]

## 심화에서 다룬 세부

| 주장 | 필요한 증거 | 증거가 못 되는 것 |
| --- | --- | --- |
| 테스트 통과 | 테스트 명령 출력, 실패 0 | 앞선 실행, “통과할 것” |
| 린터 오류 없음 | 린터 출력, 오류 0 | 일부만 검사, 미루어 짐작 |
| 빌드 성공 | 빌드 명령의 종료 코드 0 | 린터 통과, 로그가 괜찮아 보임 |
| 버그 수정 | 원래 증상을 다시 시험해 통과 | 코드를 바꿨으니 고쳐졌으리라는 가정 |
| 회귀 테스트가 제 몫을 함 | 레드·그린 순환 확인 | 한 번 통과 |
| 보조 에이전트가 일을 마침 | 버전 관리의 diff에 변경이 보임 | 에이전트의 “성공” 보고 |
| 요구사항 충족 | 한 줄씩 대조한 체크리스트 | 테스트 통과 |

[[#참고문헌 9|9)]]

- **다섯 단계**: 명령 정하기 → 전체를 새로 실행 → 출력·종료 코드·실패 수 읽기 → 주장과 대조 → 그때 말하기. 원문은 하나라도 빼면 “검증이 아니라 거짓말”이라고 합니다. [[#참고문헌 2|2)]]
- **위험 신호**: “should”·“probably”·“seems to”, 확인 전 만족 표현, 확인 없는 커밋·푸시·PR, 에이전트 성공 보고 믿기, 일부 확인, “이번 한 번만”, 지침, 성공을 뜻하는 모든 표현. [[#참고문헌 10|10)]] 자기 합리화 표의 “Just this once”에는 “No exceptions”로 답합니다. [[#참고문헌 20|20)]]
- **리뷰 시점과 심각도**: 필수는 큰 기능 완료 뒤와 main 병합 전, 선택은 막혔을 때·리팩터링 전·복잡한 버그 수정 뒤. 계획 실행 중이면 실행 스킬의 리뷰를 따르고 작업마다 리뷰를 덧붙이지 않습니다. [[#참고문헌 3|3)]] Critical은 바로, Important는 다음으로 넘어가기 전에 고치고 Minor는 적어 둡니다. [[#참고문헌 14|14)]]
- **code-reviewer.md**: 계획 일치·코드 품질·아키텍처·테스트·운영 준비 다섯 묶음, 명세의 침묵은 허락이 아님, 제쳐 둔 동작 목록, 읽기만 하는 리뷰, 보조 에이전트 금지, 강점→Critical/Important/Minor→권고→병합 판정. [[#참고문헌 11|11)]] [[#참고문헌 12|12)]]
- **외부 리뷰어의 다섯 확인**: 이 코드베이스에서 맞나, 기존 기능을 깨나, 지금 구현의 이유, 모든 플랫폼·버전, 리뷰어의 맥락. 확인 못 하면 말하고 묻기, 사용자의 결정과 부딪치면 먼저 논의. 사용자의 지적은 이해한 뒤 구현하되 범위가 불분명하면 묻습니다. “제대로 구현하라”는 지적에는 grep으로 쓰임부터 보는 YAGNI 검사를 합니다. [[#참고문헌 8|8)]]
- **반박할 여섯 경우**: 기존 기능을 깸, 리뷰어의 맥락 부족, YAGNI 위반, 이 스택에서 틀림, 레거시·호환성 이유, 사용자의 아키텍처 결정과 충돌. [[#참고문헌 7|7)]]

## 원문끼리 어긋나는 곳

- README 6단계는 Critical만 진행을 막는다고 쓰지만 requesting-code-review는 Important도 고치기 전에 진행하지 말라고 합니다. [[#참고문헌 13|13)]] [[#참고문헌 14|14)]]
- requesting-code-review의 예시는 `HEAD~1`을 기본 시작점으로 두고 executing-plans는 리뷰 범위가 `HEAD~1`이 아니라고 적습니다. executing-plans는 심각도 표시를 조언으로 보고 다시 매깁니다. [[#참고문헌 15|15)]]
- 2025-11-28 초안 계획의 설정 변경 검증 제안은 7.1.0 본문에 들어가지 않았습니다. [[#참고문헌 16|16)]]
- 심은 버그를 잡는 리뷰 시험은 `evals/`로 옮겼다고 하지만 이 보관본에는 `evals/`가 없습니다. [[#참고문헌 17|17)]]

## 배경지식

Vincent가 참고했다는 뜻이 아니라 이해를 돕는 1차 자료입니다. 원문은 이 문서를 인용하지 않습니다.

- Google “How to handle reviewer comments”: 리뷰어가 무엇을 요청하는지 이해했는지부터 묻고 동의하지 않을 때는 이유를 대며 말합니다. [[#참고문헌 18|18)]] “The Standard of Code Review”: 기술적 사실과 데이터가 의견과 취향보다 앞섭니다. [[#참고문헌 19|19)]]

## 비용과 한계

- **원문** 검증 규칙에는 예외가 없고(“No exceptions”), 리뷰 쪽에는 확인 못 하면 말하고 묻기, 사용자 결정과 부딪치면 멈추기 같은 제동 장치가 있습니다. [[#참고문헌 8|8)]] [[#참고문헌 20|20)]]
- **해석** 주장마다 전체 명령을 새로 돌리는 비용, 사람 리뷰어에게 감사 표현을 막는 규칙의 어색함.
- 판단 단계에서 다룰 질문: 전체 테스트가 30분 걸리는 저장소에서 ‘이번 메시지에서 전체 명령’은 어떻게 지킬까? 감사 금지가 팀의 리뷰 문화와 부딪치면 무엇이 앞설까?

## 복습 질문

외부 리뷰어가 PR에 “`parseDate`의 null 검사는 필요 없어 보입니다. 지우세요”라고 남기자 에이전트가 곧바로 “You're absolutely right! 지금 지울게요”라고 답했습니다. 이 답이 receiving-code-review의 어느 구절에 비춰 무엇을 건너뛰었는지, 확인해 보니 null을 넘기는 곳이 있을 때와 없을 때 각각 어떻게 답해야 하는지 설명해 보세요.

예시 답에서는 원문이 요구한 행동(금지 표현을 쓰지 않음, 구현하기 전에 코드베이스와 대조, 외부 리뷰어의 지적은 기존 기능을 깨는지부터 확인, 맞으면 고치고 바꾼 것만 말함, 틀리면 기술적 근거로 반박)과 독자가 추론한 대응(확인하기 어려운 경로가 남으면 바로 지우지 않고 물음)을 나눕니다. 완료 보고와 리뷰 맡기기는 수업의 선택 복습에서 따로 묻습니다.

[수업 질문](../lessons/0038-superpowers-verify-and-review.html#recall) · [수업](../lessons/0038-superpowers-verify-and-review.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0038-superpowers-verify-and-review.html)


## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 `7.1.0` · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md). 원본 링크는 보관본과 고정 커밋 522986dabe61efd8bee711a6ffe30df679cf6195를 가리킵니다.

### 참고문헌 1

**verification-before-completion의 적용 조건과 철칙** · “If you haven't run the verification command in this message, you cannot claim it passes.” · 이번 메시지에서 확인 명령을 돌리지 않았다면 통과한다고 주장할 수 없다.  
20번째 줄 전체. description은 3번째 줄(“Use when about to claim work is complete, fixed, or passing, before committing or creating PRs”), 핵심 원칙 “Evidence before claims, always.”는 10번째 줄, “Violating the letter of this rule is violating the spirit of this rule.”은 12번째 줄, 철칙 “NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE”는 17번째 줄.  
[skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L1-L20)

### 참고문헌 2

**다섯 단계 확인 절차** · “Skip any step = lying, not verifying” · 한 단계라도 건너뛰면 검증이 아니라 거짓말이다.  
35번째 줄. IDENTIFY(이 주장을 증명할 명령은?), RUN(전체 명령을 새로 끝까지), READ(출력 전체, 종료 코드, 실패 수), VERIFY(출력이 주장을 확인하나? 아니면 실제 상태를 증거와 함께, 맞으면 주장을 증거와 함께), ONLY THEN(그때에만 주장)은 25번째 줄부터 33번째 줄까지.  
[skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L22-L36)

### 참고문헌 3

**requesting-code-review의 적용 조건, 첫 문단, 리뷰 시점** · “Dispatch a code reviewer subagent to catch issues before they cascade. The reviewer gets precisely crafted context for evaluation — never your session's history.” · 문제가 연쇄로 번지기 전에 잡도록 코드 리뷰어 보조 에이전트를 보내라. 리뷰어는 평가를 위해 정확하게 만든 맥락을 받는다. 지금 세션의 기록은 절대 받지 않는다.  
8번째 줄 전체. description은 3번째 줄(“Use when completing tasks, implementing major features, or before merging to verify work meets requirements”), 핵심 원칙 “Review early, review often.”은 10번째 줄, 필수 시점(큰 기능 완료 뒤, main 병합 전)은 14번째 줄부터 16번째 줄까지, 선택 시점(막혔을 때, 리팩터링 전, 복잡한 버그를 고친 뒤)은 18번째 줄부터 21번째 줄까지, 계획 실행 중이면 실행 스킬의 리뷰 단계를 따르고 작업마다 리뷰를 덧붙이지 말라는 문장은 23번째 줄.  
[skills/requesting-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md#L1-L23)

### 참고문헌 4

**리뷰를 맡기는 이유: 자기 합리화 표** · “Hand it precisely crafted context, never your session's history. That keeps the reviewer on the work product, not your thought process.” · 정확하게 만든 맥락을 주고 세션 기록은 절대 주지 마라. 그래야 리뷰어가 네 사고 과정이 아니라 작업물을 본다.  
54번째 줄의 오른쪽 칸. 53번째 줄은 “You're the coordinator — reviewing the diff inline burns the context window you need to keep driving the work. Dispatch a reviewer subagent: the diff and the evaluation live in its context, and only the findings come back to you.”입니다.  
[skills/requesting-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md#L49-L54)

### 참고문헌 5

**금지 표현과 불분명한 지적** · “"You're absolutely right!" (explicit instruction-file violation)” · “You're absolutely right!”(지시 파일을 대놓고 어김).  
30번째 줄. “NEVER:” 아래 셋은 29번째 줄부터 32번째 줄까지(“"Great point!" / "Excellent feedback!" (performative)”, “"Let me implement that now" (before verification)”), “INSTEAD:” 아래 넷(요구 다시 말하기, 확인 질문, 틀리면 기술적 근거로 반박, 그냥 일 시작하기)은 34번째 줄부터 38번째 줄까지, 불분명한 항목이 있으면 아무것도 구현하지 말고 묻기와 그 이유 “Items may be related. Partial understanding = wrong implementation.”은 42번째 줄부터 48번째 줄까지, 1~6번 예는 50번째 줄부터 57번째 줄까지.  
[skills/receiving-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/receiving-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md#L27-L57)

### 참고문헌 6

**괄호 문구를 바꾼 설계 문서** · “The parenthetical is doing real work — it signals this phrase isn't just stylistically bad, it actively violates rules many users put in their instruction files.” · 이 괄호는 실제로 일을 한다. 이 문구가 문체만 나쁜 것이 아니라 많은 사용자가 지시 파일에 넣어 둔 규칙을 실제로 어긴다는 신호다.  
46번째 줄. 바꾸기 전 “(explicit CLAUDE.md violation)”과 바꾼 뒤 “(explicit instruction-file violation)”은 43번째 줄부터 44번째 줄까지, 하네스마다 다른 지시 파일을 읽는다는 배경은 5번째 줄부터 7번째 줄까지.  
[docs/superpowers/specs/2026-05-05-platform-neutral-config-refs-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-05-05-platform-neutral-config-refs-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-05-05-platform-neutral-config-refs-design.md#L5-L46)

### 참고문헌 7

**구현 순서, 반박, 맞는 지적 인정하기** · “**Why no thanks:** Actions speak. Just fix it. The code itself shows you heard the feedback.” · 왜 감사하지 않나: 행동이 말한다. 그냥 고쳐라. 코드 자체가 지적을 들었다는 것을 보여 준다.  
146번째 줄. 구현 순서는 100번째 줄부터 111번째 줄까지, 반박할 여섯 경우와 방법은 113번째 줄부터 127번째 줄까지, 반박하기 불편할 때는 129번째 줄, 맞는 지적 인정(“Fixed. [Brief description of what changed]”, “❌ ANY gratitude expression”)은 131번째 줄부터 148번째 줄까지, 반박이 틀렸을 때는 150번째 줄부터 162번째 줄까지.  
[skills/receiving-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/receiving-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md#L100-L162)

### 참고문헌 8

**지적한 쪽에 따라 다루기와 YAGNI 검사** · “**your human partner's rule:** "You and reviewer both report to me. If we don't need this feature, don't add it."” · 사용자의 규칙: “너와 리뷰어 모두 나에게 보고한다. 필요 없는 기능이면 넣지 마라.”  
98번째 줄. 사용자에게서 온 지적(Trusted, Still ask if scope unclear, No performative agreement, Skip to action)은 61번째 줄부터 65번째 줄까지, 외부 리뷰어의 다섯 확인과 세 갈래(틀려 보이면 반박, 확인 못 하면 “I can't verify this without [X]. Should I [investigate/ask/proceed]?”, 사용자의 이전 결정과 부딪치면 먼저 논의)는 67번째 줄부터 84번째 줄까지, “External feedback - be skeptical, but check carefully”는 86번째 줄, YAGNI 검사는 88번째 줄부터 96번째 줄까지.  
[skills/receiving-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/receiving-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md#L59-L98)

### 참고문헌 9

**주장마다 필요한 증거** · “| Agent completed | VCS diff shows changes | Agent reports "success" |” · 에이전트가 마침 | 버전 관리 diff에 변경이 보임 | 에이전트가 “성공”이라고 보고.  
47번째 줄. 표 머리(Claim, Requires, Not Sufficient)는 40번째 줄, 일곱 행은 42번째 줄부터 48번째 줄까지(Tests pass, Linter clean, Build succeeds, Bug fixed, Regression test works, Agent completed, Requirements met).  
[skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L38-L48)

### 참고문헌 10

**위험 신호** · “**ANY wording implying success without having run verification**” · 확인을 돌리지 않은 채 성공을 함축하는 어떤 표현이든.  
59번째 줄. 절 제목 “Red Flags - STOP”은 50번째 줄, 여덟 항목은 52번째 줄부터 59번째 줄까지(“Using "should", "probably", "seems to"”, “Expressing satisfaction before verification ("Great!", "Perfect!", "Done!", etc.)”, “About to commit/push/PR without verification”, “Trusting agent success reports”, “Relying on partial verification”, “Thinking "just this once"”, “Tired and wanting work over”).  
[skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L50-L59)

### 참고문헌 11

**code-reviewer.md 점검 항목 앞의 네 절** · “This process already provides every review seat the work gets; a reviewer you spawn duplicates one of them at full cost, and its verdict counts for nothing.” · 이 절차가 이미 그 일이 받을 리뷰 자리를 모두 마련한다. 네가 띄운 리뷰어는 그중 하나를 같은 비용으로 겹칠 뿐이고 그 판정은 아무것도 세지 않는다.  
58번째 줄부터 60번째 줄까지. “The spec is a vision document”(“a spec's silence is not permission”)는 33번째 줄부터 41번째 줄까지, “Declined to judge”는 43번째 줄부터 48번째 줄까지, “Read-Only Review”는 50번째 줄부터 52번째 줄까지, “You Do Not Dispatch Subagents”는 54번째 줄부터 61번째 줄까지.  
[skills/requesting-code-review/code-reviewer.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/code-reviewer.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/code-reviewer.md#L33-L61)

### 참고문헌 12

**code-reviewer.md의 점검 항목과 출력 형식** · “Categorize issues by actual severity. Not everything is Critical. Acknowledge what was done well before listing issues — accurate praise helps the implementer trust the rest of the feedback.” · 실제 심각도로 문제를 나눠라. 모든 것이 Critical은 아니다. 문제를 늘어놓기 전에 잘한 것을 인정하라. 정확한 칭찬은 구현자가 나머지 지적을 믿게 돕는다.  
97번째 줄부터 99번째 줄까지. 다섯 묶음의 점검 항목은 63번째 줄부터 93번째 줄까지, 계획에서 크게 벗어난 곳과 계획 자체의 문제는 101번째 줄부터 104번째 줄까지, 출력 형식(Strengths, Critical·Important·Minor와 각각의 예, 지적마다 파일:줄·무엇이 틀렸나·왜 중요한가·고치는 법, Recommendations, “Ready to merge? [Yes | No | With fixes]”)은 106번째 줄부터 135번째 줄까지, DO/DON'T는 137번째 줄부터 151번째 줄까지.  
[skills/requesting-code-review/code-reviewer.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/code-reviewer.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/code-reviewer.md#L63-L151)

### 참고문헌 13

**기본 흐름 6단계와 스킬 목록** · “**requesting-code-review** - Activates on whole branches, milestones, or before merging. Reviews against plan, reports issues by severity. Critical issues block progress.” · 브랜치 전체, 중요한 지점, 병합 전에 적용된다. 계획에 비춰 리뷰하고 심각도별로 문제를 보고한다. Critical 문제는 진행을 막는다.  
320번째 줄 전체. 일곱 단계는 308번째 줄부터 322번째 줄까지. What's Inside의 한 줄 설명은 349번째 줄(verification-before-completion, “Ensure it's actually fixed”), 357번째 줄(requesting-code-review, “Pre-review checklist”), 358번째 줄(receiving-code-review, “Responding to feedback”).  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L308-L358)

### 참고문헌 14

**requesting-code-review의 위험 신호** · “Argue with valid technical feedback” · 타당한 기술적 지적에 맞서기.  
62번째 줄. “Never:” 아래 네 항목(“Skip review because "it's simple"”, “Ignore Critical issues”, “Proceed with unfixed Important issues”)은 58번째 줄부터 62번째 줄까지, 리뷰어가 틀렸을 때 할 일(기술적 근거로 반박, 동작을 증명하는 코드·테스트 보이기, 설명 요청)은 64번째 줄부터 67번째 줄까지.  
[skills/requesting-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/requesting-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/SKILL.md#L56-L69)

### 참고문헌 15

**executing-plans: 심각도는 조언, 범위는 HEAD~1이 아니다** · “The reviewer's severity labels are advice; the gate is yours.” · 리뷰어의 심각도 표시는 조언이다. 문을 지키는 것은 너다.  
284번째 줄부터 285번째 줄까지. 다시 매기는 기준은 288번째 줄부터 293번째 줄까지, “BASE is what the review range is cut from, never `HEAD~1`.”는 222번째 줄. requesting-code-review의 예시는 `BASE_SHA=$(git rev-parse HEAD~1)`입니다(29번째 줄).  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L222-L293)

### 참고문헌 16

**채택되지 않은 설정 변경 검증 제안** · “`verification-before-completion` checks operations succeed but not that outcomes reflect intended configuration changes.” · verification-before-completion은 작업이 성공했는지는 확인하지만 결과가 의도한 설정 변경을 반영하는지는 확인하지 않는다.  
37번째 줄. 상태 “Draft”는 4번째 줄, OpenAI 연동 사례는 30번째 줄부터 35번째 줄까지, 제안한 “Verifying Configuration Changes” 절은 186번째 줄부터 215번째 줄 근처까지. 7.1.0의 verification-before-completion SKILL.md(120줄)에는 이 절이 없습니다.  
[docs/plans/2025-11-28-skills-improvements-from-user-feedback.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/plans/2025-11-28-skills-improvements-from-user-feedback.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/plans/2025-11-28-skills-improvements-from-user-feedback.md#L1-L37)

### 참고문헌 17

**코드 리뷰 관련 변경 기록** · “**Reviewers get full commit messages.** A subject line alone can leave out why you made a change.” · 리뷰어는 커밋 메시지 전체를 받는다. 제목 한 줄만으로는 왜 바꿨는지가 빠질 수 있다.  
52번째 줄(v7.1.0, 2026-12-11). 같은 판 65번째 줄은 작업마다 하던 중복 리뷰를 건너뛴다고, 6.4.1판 316번째 줄은 명세가 말하지 않은 동작을 합리적인 사용자의 기대로 판단하고 “Declined to judge” 목록을 둔다고, 6.3.0판 364번째 줄은 구현자와 리뷰어가 보조 에이전트를 띄우지 못하게 했다고(중복 리뷰, #2059), 5.1.0판 570번째 줄과 610번째 줄부터 616번째 줄까지는 이름 붙은 에이전트 `superpowers:code-reviewer`를 없애고 템플릿 하나로 합쳤으며 심은 버그를 잡는지 보는 시험을 넣었다가 2026-05-06에 `evals/scenarios/code-review-catches-planted-bugs.yaml`로 옮겼다고, 5.0.2판 757번째 줄부터 758번째 줄까지는 일을 맡기는 스킬에 맥락 격리 원칙을 넣었다고 적습니다.  
[RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L52-L758)

### 참고문헌 18

**배경지식: How to handle reviewer comments** · “Your first question to yourself should always be, "Do I understand what the reviewer is asking for?"” · 스스로에게 던질 첫 질문은 언제나 “리뷰어가 무엇을 요청하는지 내가 이해했나?”여야 한다.  
“Think Collaboratively” 절. “Fix the Code” 절의 “your first response should be to clarify the code itself.”와 “Writing a response in the code review tool doesn't help future code readers”, 동의하지 않을 때의 나쁜 예 “No, I'm not going to do that.”과 좋은 예 “My understanding is that using Y would be worse because of [these reasons].”, “courtesy and respect should always be a first priority”. Google Engineering Practices Documentation. 2026-12-14 확인. [google.github.io/eng-practices/review/developer/handling-comments.html](https://google.github.io/eng-practices/review/developer/handling-comments.html)

### 참고문헌 19

**배경지식: The Standard of Code Review** · “Technical facts and data overrule opinions and personal preferences.” · 기술적 사실과 데이터가 의견과 개인 취향을 이긴다.  
“Principles” 절. 중요하지 않은 지적에는 “Nit:”을 붙여 다듬기 의견일 뿐임을 알리라는 문장(“prefix it with something like “Nit: “ to let the author know that it’s just a point of polish”)은 문서 첫머리에, 같은 뜻의 문장이 “Mentoring” 절에도 있습니다. Google Engineering Practices Documentation. 2026-12-14 확인. [google.github.io/eng-practices/review/reviewer/standard.html](https://google.github.io/eng-practices/review/reviewer/standard.html)

### 참고문헌 20

**자기 합리화 표, 모범 패턴, 적용 시점** · “| "Different words so rule doesn't apply" | Spirit over letter |” · “말이 다르니 규칙이 적용되지 않는다” | 문구보다 취지.  
72번째 줄. 자기 합리화 표는 61번째 줄부터 72번째 줄까지(“Just this once” → “No exceptions”는 67번째 줄), 모범 패턴 다섯(Tests, Regression tests, Build, Requirements, Agent delegation)은 74번째 줄부터 104번째 줄까지(회귀 테스트의 “Write → Run (pass) → Revert fix → Run (MUST FAIL) → Restore → Run (pass)”는 84번째 줄), 적용 시점과 대상(“Exact phrases”, “Paraphrases and synonyms”, “Implications of success”)은 106번째 줄부터 120번째 줄까지.  
[skills/verification-before-completion/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/verification-before-completion/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md#L61-L120)

### 참고문헌 21

**receiving-code-review의 적용 조건, 핵심 원칙, 응답 순서** · “**Core principle:** Verify before implementing. Ask before assuming. Technical correctness over social comfort.” · 핵심 원칙: 구현하기 전에 확인하라. 짐작하기 전에 물어라. 사회적 편안함보다 기술적 정확성.  
12번째 줄 전체. description은 3번째 줄(“requires technical rigor and verification, not performative agreement or blind implementation”), “Code review requires technical evaluation, not emotional performance.”는 10번째 줄, 여섯 단계 READ·UNDERSTAND·VERIFY·EVALUATE·RESPOND·IMPLEMENT는 16번째 줄부터 25번째 줄까지.  
[skills/receiving-code-review/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/receiving-code-review/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md#L1-L25)
