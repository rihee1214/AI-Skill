# 11장 · 맡겨 두고 자리 비우기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

네 조건을 모두 충족할 때만 사람이 지켜보지 않아도 루프를 계속 실행합니다. 맡길 때는 목표, 종료 조건, 권한, 탈출구를 적되 기간을 종료 조건으로 삼지 않습니다. 큰 일은 figure-it-out이 절차부터 설계하고 판단 불가를 통과로 치지 않습니다. 루프는 반복마다 변경 하나, 검사 하나, 기록 한 줄을 남기고 기록은 덧붙이기만 합니다. 다른 회사의 모델이 기록을 검토하고 Attention 절을 덧붙입니다. 아침에는 그 절에서 검토한 모델 이름부터 확인하고, 지적이 있으면 거기서 가리키는 줄을 찾아봅니다. 다만 이 방법이 효과를 내려면 종료 조건을 제대로 정해야 합니다.

## 기억할 원문

원문: “Make the loop autonomous only after all four hold. Until then, run it while you watch.”

**네 조건은 잘된 결과를 아는 것, 에이전트에게 내 도구가 있는 것, 단계마다 멈출 수 있는 것, 반복된 실패를 검사로 바꿔 둔 것입니다.** [[#참고문헌 1|1)]]

모두 참일 때만 혼자 둡니다.

원문: “a duration is not a finish condition.”

**“4시간 동안”은 검사할 것을 주지 않습니다.** [[#참고문헌 2|2)]]

통과하거나 실패할 수 있는 술어를 줍니다.

원문: “A verdict is VERIFIED, NOT VERIFIED, or INCONCLUSIVE. Inconclusive is not a pass. Don't hide a negative.”

**figure-it-out의 판정은 세 가지뿐이고 판단 불가는 통과가 아닙니다.** [[#참고문헌 3|3)]]

원문: “One change, one check, one log row, every iteration.”

**도움이 안 된 변경은 버리고 종료 조건은 느슨하게 하지 않습니다.** [[#참고문헌 4|4)]]

원문: “Append-only. A wrong call gets a new row that supersedes it. Never edit or delete history.”

**틀린 판단도 지워지지 않고 바로잡는 새 줄로 남습니다.** [[#참고문헌 5|5)]]

끝에 대화 기록과 대조하고 다른 회사 모델이 검토합니다.

원문: “Read that section first, then the log rows it points at. You're auditing decisions, not re-reading the whole night.”

**아침에는 Attention 절에서 검토한 모델 이름을 확인하고, 지적이 있으면 그 절이 가리키는 줄과 증거 주소 순서로 읽습니다. 지적이 없으면 ‘No flags’여도 되지만 모델 이름은 있어야 합니다.** [[#참고문헌 6|6)]]

## 밤샘 계약 한눈에

| 계약의 말 | 얻는 것 |
| --- | --- |
| im going to bed | 에이전트가 묻기를 그만두고 계속 간다. |
| done means… | 목표가 반복마다 돌릴 검사가 된다. |
| fresh worktree off `<base>` | 다른 작업과 부딪히지 않는다. |
| don't ask me before committing | 권한 질문에 미리 답한다. |
| /loop | Cursor 내장 깨우기 기능으로 종료 조건을 다시 본다. |
| stop and write up why | 막다른 곳에서 목표를 바꾸지 않고 멈춘다. |

## 도구 한눈에

| 이름 | 맡는 일 |
| --- | --- |
| figure-it-out | 틀 잡기, 절차 설계, 루프, 기록, 검증과 인계의 다섯 단계로 큰 일의 절차를 설계한다. |
| Autonomous run | 종료 조건 하나를 향해 반복마다 변경, 검사, 기록 한 줄. |
| show-me-your-work | ts, phase, decision, why, evidence, result 여섯 열 TSV. `scripts/log.sh`가 칸을 한 줄로 만들고 수식으로 읽히지 않게 막는다. |
| ketchup | 마지막 메시지 이후 바뀐 것과 내가 내릴 결정을 읽기만 하며 알려 준다. |
| ketchup-video | 같은 내용을 자막 달린 슬라이드 영상으로. |
| bro | 마지막 답을 용어 없이 다시 말한다. |
| Autopilot-full | PR 대기열을 담당 하나씩 두고 검증자들이 판정한 뒤 병합까지. |
| Autopilot-stack | 병합을 뺀 Autopilot-full. |
| Pause safely | wip 커밋과 재개 노트를 남기고 멈춘다. |
| Worktree cleanup | 쓰는 중이거나 커밋 안 한 것은 남기고 워크트리를 지운다. |
| benny | Slack 보고를 분류하고 재현해 초안 PR을 만드는 Cursor 자동화 묶음. setup-benny, triage-issue-reports, reproduce-and-fix-issues. |

Claude Code에는 Cursor 자동화, Bugbot, Cursor 클라우드 에이전트, 내장 PR 도구가 없고 이런 단계는 한 줄을 남기고 건너뜁니다. 안내 파일에는 `/loop`에 대응하는 줄이 없습니다. [[#참고문헌 7|7)]]

## 배경지식과 비용

**배경지식: 자동화의 역설.** Bainbridge(1983)는 쓰지 않는 기술은 녹슬고 사람은 거의 아무 일도 없는 화면을 30분 넘게 제대로 지켜보지 못한다고 썼습니다. 네 조건의 첫째와 아침의 Attention 절을 이 관점에서 읽어 볼 수 있습니다. [[#참고문헌 8|8)]]

**배경지식: 덧붙이기 전용 기록.** NIST SP 800-92는 로그를 쓰는 사용자에게 덧붙이기 권한만 주고 이름 바꾸기나 삭제는 막으라고 권합니다. show-me-your-work의 append-only 규칙과 같은 방향입니다. [[#참고문헌 9|9)]]

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

- **원문** 제동 장치: 네 조건이 거짓이면 지켜보며 돌리기, 몇 시간짜리 실행의 확인 지점 한 번, 되돌릴 수 없는 행동은 사람에게, 탈출구, 다른 회사 모델의 사후 검토, Pause safely.
- **해석** 비용: never-block-on-the-human이 말한 “잘못된 결정”이 밤새 쌓입니다. 종료 조건을 잘못 적으면 루프는 틀린 끝을 향해 충실히 달리고 검사도 통과하며 사후 검토는 기록에 남은 것만 봅니다. [[#참고문헌 10|10)]]

판단 단계로 넘길 질문: 방향이 틀렸음을 이른 반복에서 알아채려면 확인 지점을 어디에 둬야 할까요?

[수업](../lessons/0013-pstack-run-unattended.html) · [수업 질문](../lessons/0013-pstack-run-unattended.html#recall) · [HTML 복습 노트](../reference/0013-pstack-run-unattended.html) · [전체 목차](../reference/pstack-course.html)

## 참고문헌

### 참고문헌 1

**루프보다 먼저 믿음**  
“A loop you don't trust just produces unchecked work faster, and the mess compounds with every iteration.” · 믿지 못하는 루프는 검사받지 않은 일을 더 빨리 만들 뿐이고 반복할 때마다 엉망이 불어난다.  
9번째 줄 첫 문장. 네 조건 11번째 줄부터 14번째 줄까지, 자율 조건 16번째 줄. [docs/guide/07-overnight.md](../01-originals/cursor--pstack/files/pstack/docs/guide/07-overnight.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/07-overnight.md#L9-L16)

### 참고문헌 2

**기간은 종료 조건이 아니다**  
“a duration is not a finish condition.” · 기간은 종료 조건이 아니다.  
120번째 줄 첫 문장. 본문 인용은 둘째 문장. [docs/guide/07-overnight.md](../01-originals/cursor--pstack/files/pstack/docs/guide/07-overnight.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/07-overnight.md#L120)

### 참고문헌 3

**figure-it-out**  
“Design an auditable playbook when no narrower one fits: a large migration, an ambitious multi-part change, or work a human reviews after stepping away.” · 더 좁은 플레이북이 맞지 않을 때 점검할 수 있는 플레이북을 설계하라.  
3번째 줄 설명의 첫 문장. 목적 9번째 줄, A 17번째 줄부터 23번째 줄까지, B 27번째 줄부터 34번째 줄까지, C 38번째 줄부터 42번째 줄까지, D 46번째 줄, E 50번째 줄, 답변 52번째 줄. [skills/figure-it-out/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/figure-it-out/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/figure-it-out/SKILL.md#L1-L52)

### 참고문헌 4

**루프 그림**  
“A plateau means pivot, not stop, and the finish condition never quietly relaxes to declare victory.” · 정체는 멈추라는 뜻이 아니라 방향을 틀라는 뜻이며 종료 조건은 승리를 선언하려고 조용히 느슨해지지 않는다.  
56번째 줄 셋째 문장. 그림 44번째 줄부터 54번째 줄까지, 본문 인용 56번째 줄 첫 문장. [docs/guide/07-overnight.md](../01-originals/cursor--pstack/files/pstack/docs/guide/07-overnight.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/07-overnight.md#L44-L56)

### 참고문헌 5

**규칙, 대조, 다른 회사 모델 검토**  
“At the end of the run, before handing back, check the log told the truth.” · 실행이 끝나 일을 넘기기 전에 기록이 사실을 말했는지 확인하라.  
57번째 줄 첫 문장. 규칙 52번째 줄과 53번째 줄, 대조 57번째 줄부터 63번째 줄까지, 검토 67번째 줄부터 72번째 줄까지, Attention 74번째 줄, 다른 스킬 82번째 줄. [skills/show-me-your-work/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/show-me-your-work/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/show-me-your-work/SKILL.md#L50-L82)

### 참고문헌 6

**아침 점검**  
“It stays local by default.” · 기본적으로 로컬에만 둔다.  
60번째 줄 셋째 문장. 요청 65번째 줄, 읽는 순서 68번째 줄, ketchup 70번째 줄. [docs/guide/07-overnight.md](../01-originals/cursor--pstack/files/pstack/docs/guide/07-overnight.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/07-overnight.md#L58-L70)

### 참고문헌 7

**Claude Code의 Cursor 전용 기능**  
“When a step needs one, put one line in your reply” · 단계가 그중 하나를 요구하면 답변에 한 줄을 써라.  
61번째 줄 둘째 문장 앞부분. 본문 인용은 첫 문장, 자동화 65번째 줄, 클라우드 에이전트 67번째 줄. `/loop`은 가이드 7장 35번째 줄. [docs/harness/claude-code.md](../01-originals/cursor--pstack/files/pstack/docs/harness/claude-code.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/harness/claude-code.md#L59-L68)

### 참고문헌 8

**Bainbridge, 「Ironies of Automation」**  
“physical skills deteriorate when they are not used” · 쓰지 않는 신체 기술은 녹슨다.  
*Automatica* 19(6), 1983, 775–779쪽. 위 인용은 775쪽 오른쪽 단, 30분 경계 과제는 776쪽 왼쪽 단 1.1.3절. [DOI 10.1016/0005-1098(83)90046-8](https://doi.org/10.1016/0005-1098(83)90046-8) · [PDF 사본](https://gwern.net/doc/sociology/technology/1983-bainbridge.pdf)

### 참고문헌 9

**NIST SP 800-92**  
“If so, users should have append-only privileges and no read access if possible.” · 그런 경우 사용자에게는 가능하면 덧붙이기 권한만 주고 읽기 권한은 주지 말아야 한다.  
Kent, Souppaya, 2006. 5.1.3절 Log Security(5-4쪽) 첫 항목. [nistspecialpublication800-92.pdf](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf)

### 참고문헌 10

**never-block-on-the-human**  
“Since code changes are reversible and reviewable, a wrong decision usually costs less than blocking.” · 코드 변경은 되돌릴 수 있고 검토할 수 있으므로 잘못된 결정의 비용은 대개 멈춰 서는 비용보다 작다.  
9번째 줄 넷째 문장. [skills/principle-never-block-on-the-human/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-never-block-on-the-human/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-never-block-on-the-human/SKILL.md#L9)
