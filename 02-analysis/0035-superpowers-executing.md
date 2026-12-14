# 5장 계획을 실행하기 · 실행 방식은 사용자가 고르고 고치지 못하면 담당자를 바꾸고 독립 문제만 동시에

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

## 이 장에서 기억할 판단

1. 작업마다 새 보조 에이전트와 리뷰어를 쓰면 가장 꼼꼼한 대신 작업마다 새 컨텍스트 비용이 들기 때문에, 원문은 사용자가 작업마다 리뷰를 원하거나 계획이 길면 subagent-driven-development를 권하고 사용자가 비용을 줄이려고 직접 실행을 골랐거나 보조 에이전트 도구가 없으면 executing-plans를 쓰게 했으며 직접 실행하는 에이전트는 테스트를 통과해야 다음 작업으로 넘어가고 마지막에 별도의 리뷰어가 전체 변경을 다시 확인하게 합니다.
2. 같은 구현자에게 계속 고치게 하면 자기 문제를 보지 못해 수정이 끝나지 않기 때문에, 원문은 한 작업의 수정을 다섯 라운드로 묶고, 4라운드부터는 더 높은 성능의 모델을 쓰는 새 구현 보조 에이전트에게 넘기게 했으며 지휘 에이전트는 루프를 일찍 끝내려고 판정하지 않고 다섯째 라운드 뒤에도 남은 지적만 하나씩 판정해 기록합니다.
3. 서로 무관한 실패를 하나씩 조사하면 시간이 낭비되지만 같은 파일이나 자원을 건드리는 에이전트는 서로 방해하기 때문에, 원문은 독립된 문제 영역마다 에이전트를 하나씩 동시에 보내되 공유 상태가 있으면 쓰지 말라고 했고, SDD는 구현 보조 에이전트를 동시에 보내지 말라고 했으므로, 에이전트는 원인이 다른 실패의 조사만 동시에 맡기고 같은 작업 공간에서 구현할 작업은 하나씩 보냅니다.

## 한 문단 요약

writing-plans가 두 실행 방식 가운데 하나를 권하고 사용자가 고릅니다. subagent-driven-development(SDD)는 작업마다 지시서 파일 하나만 든 새 구현 보조 에이전트를 보내고 새 리뷰어가 명세 준수와 코드 품질을 한 번에 판정합니다. 지적은 다섯 라운드까지의 수정 루프로 처리합니다. 1~3라운드는 처음 구현자를 이어서 부르고, 4~5라운드는 더 높은 성능의 모델을 쓰는 새 구현 보조 에이전트에게 넘기며 판정은 다섯째 라운드 뒤에만 합니다. executing-plans는 사용자가 직접 실행을 골랐거나 보조 에이전트 도구가 없을 때 씁니다. 작업 요구사항은 지시서에서, 이전 진행 상황은 진행 기록에서 확인하고 테스트를 통과해야 다음 작업으로 넘어가며 마지막에 별도의 리뷰어가 전체 변경을 다시 확인합니다. dispatching-parallel-agents는 공유 상태 없는 독립 문제가 둘 이상일 때만 에이전트를 동시에 보내고, SDD의 구현 작업은 하나씩 보냅니다.

## 기억할 원문

**Either dispatches a fresh subagent per task with a review after each (most thorough), or implements every task inline in the current session with one fresh review of the whole branch at the end (cheapest).** [[#참고문헌 5|5)]]

판단 ①. 꼼꼼함과 비용 가운데 무엇을 살지는 사용자가 고릅니다. 작업마다 리뷰를 원하거나 계획이 길면 SDD, 직접 실행을 골랐거나 도구가 없으면 executing-plans입니다. 둘 다 작업이 대체로 독립이어야 합니다.

**the brief is the spec, the ledger is your memory, TDD is the per-task gate, and the final reviewer is the second pair of eyes.** [[#참고문헌 3|3)]]

직접 실행이 작업마다의 리뷰어 없이 품질을 지키는 네 수단입니다. 작업 요구사항은 지시서에서, 이전 진행 상황은 진행 기록에서 확인하고 테스트를 통과해야 다음 작업으로 넘어가며 마지막에 별도의 리뷰어가 전체 변경을 다시 확인합니다.

**Adjudicate only at the cap.** [[#참고문헌 2|2)]]

판단 ②. 루프를 일찍 끝내려는 판정은 이름만 바꾼 예단입니다. 다섯 라운드 뒤에만 보류하거나 가장 작은 변경을 판정합니다. 계획 본문과 부딪치는 지적만 명세를 기준으로 바로 판정합니다.

**Dispatch one agent per independent problem domain.** [[#참고문헌 4|4)]]

판단 ③. 병렬은 독립된 문제 영역에만 씁니다. 관련된 실패, 전체를 봐야 하는 문제, 탐색형 디버깅, 같은 파일·자원을 건드릴 때는 쓰지 않습니다.

**A wrong ruling costs rework your human partner can see and undo; a session parked on a question costs their whole day** [[#참고문헌 1|1)]]

실행 중에는 묻지 않고 판정을 기록합니다. 원문은 네 가지 상황에서만 멈추고 묻기를 허용합니다. 되돌릴 수 없는 작업, 보안, 워크트리 밖 영향, 모든 길이 짐작인 계획입니다.

## 배운 개념

- **작업 하나의 순서(SDD)**: BASE 기록 → `task-brief` → 구현 보조 에이전트(구현·테스트·커밋·자기 리뷰, 상태 넷) → `review-package` → 작업 리뷰(명세 준수 + 코드 품질) → 수정 루프 → `Task N: complete`. 보조 에이전트는 세션의 기록을 물려받지 않고 지휘 에이전트가 만든 지시서만 받습니다. 구현 보조 에이전트는 동시에 보내지 않고 스스로 리뷰어를 띄우지 않습니다. [[#참고문헌 1|1)]] [[#참고문헌 6|6)]]
- **수정 루프**: 명세 ❌이거나 Critical·Important면 들어가고 Minor는 기록만 합니다. 한 라운드는 수정 한 번과 범위 재리뷰 한 번입니다. 세 번 이어서 불러도 남는 루프는 대개 구현자가 자기 문제를 보지 못한다는 뜻이라 4라운드부터 담당자와 모델을 함께 바꿉니다. 지휘 에이전트는 직접 고치지 않습니다. [[#참고문헌 2|2)]]
- **진행 기록**: `.superpowers/sdd/<계획 이름>/progress.md`, 첫 줄에 계획 경로. 압축 뒤에는 기억보다 기록과 `git log`를 믿습니다. 판정과 미룬 지적은 git에 없어서 마지막 메시지로 모두 보고합니다. [[#참고문헌 1|1)]] [[#참고문헌 7|7)]]
- **executing-plans가 부르는 스킬**: 첫 작업 전 test-driven-development(필수), 코드가 틀리면 systematic-debugging, 완료 주장에 verification-before-completion(필수), 끝에 finishing. `task-done`은 테스트가 통과할 때만 완료 줄을 남깁니다. SDD 본문에는 TDD 이름이 없습니다. [[#참고문헌 3|3)]] [[#참고문헌 12|12)]]
- **main에서 새 브랜치**: “구현해”는 main에 두라는 동의가 아닙니다. 작성자 자체 시험(Cursor CLI, 21번씩)에서 7.0.2는 21번 모두 main에 커밋했고 새 지시로는 한 번도 없었습니다. [[#참고문헌 8|8)]]

## 판단 근거와 비용

- **원문** 6.0은 리뷰어 둘을 하나로 합쳐 비슷한 품질에 약 두 배 빠르고 토큰을 50% 가까이 덜 썼다고 적습니다(작성자 자체 시험). 다섯 라운드 상한은 “Repeat until approved”뿐이던 루프에서 재리뷰마다 전체 diff를 새로 보는 바람에 지적이 끝없이 새로 나온 일에서 나왔습니다. [[#참고문헌 13|13)]] [[#참고문헌 9|9)]]
- **원문** 계획별 작업 폴더 평가에서 예상한 실패는 재현되지 않았고 변경은 구조적 근거로 승인됐다고 그대로 적습니다. [[#참고문헌 10|10)]]
- **원문** 싼 모델 지휘 에이전트 실험에서 심어 둔 결함이 5번 중 4번 배포됐습니다(작성자 자체 시험). “Cheapen mechanics, never judgment.” [[#참고문헌 11|11)]]
- **해석** 묻지 않는 대신 끝에 모아 보여 주는 판정 목록은 사람이 읽어야 의미가 있습니다.
- 원문끼리 어긋나는 곳: README의 TDD 언급과 SDD 본문, batching.md와 비용 설계 문서의 “묶어 보내기는 논지에 반함”, 수정 루프 설계 문서(BLOCKED로 멈춤)와 지금의 fix-loop.md(판정하고 계속).
- 판단 단계에서 다룰 질문: 작업 수, 작업끼리의 얽힘, 실수가 배포됐을 때의 비용 가운데 무엇을 보고 실행 방식을 골라야 할까? 끝에서 읽을 판정 목록이 길어지면 누가 어떻게 검토해야 할까?

## 복습 질문

SDD로 실행하는데 작업 3의 Important 지적이 처음 구현자를 세 번 이어서 불러도 남았습니다. 넷째 라운드는 누구에게 맡기고 왜 담당자를 바꾸는지, 지휘 에이전트가 지금 보류로 판정하고 넘어가자고 하면 원문은 어떻게 보는지 설명해 보세요.

예시 답에서는 원문이 요구한 행동(4~5라운드는 더 높은 성능의 모델을 쓰는 새 구현 보조 에이전트, 상한에서만 판정, 계획 본문과 부딪치는 지적만 바로 판정)과 독자가 추론한 대응(리뷰어가 틀렸다고 보는 근거가 계획 본문과의 충돌인지 먼저 묻기)을 나눕니다.

[수업 질문](../lessons/0035-superpowers-executing.html#recall) · [수업](../lessons/0035-superpowers-executing.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0035-superpowers-executing.html)

## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 7.1.0 · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md). 원본 링크는 보관본과 고정 커밋 522986dabe61efd8bee711a6ffe30df679cf6195를 가리킵니다. 줄 범위의 자세한 내역은 [수업 본문의 참고문헌](../lessons/0035-superpowers-executing.html)에 있습니다.

### 참고문헌 1

**SDD 머리말: 왜 보조 에이전트인가, 멈추지 않기, 네 가지 멈춤, 언제 쓰나** · “They should never inherit your session's context or history — you construct exactly what they need.” · 보조 에이전트는 당신 세션의 컨텍스트나 기록을 물려받아서는 안 된다. 필요한 것은 당신이 정확히 만들어 준다. (10번째 줄의 셋째 문장)  
“A wrong ruling costs rework your human partner can see and undo; a session parked on a question costs their whole day and buys nothing.” · 틀린 판정은 사용자가 보고 되돌릴 수 있는 재작업을 남긴다. 질문 하나에 멈춘 세션은 사용자의 하루를 통째로 쓰고 아무것도 얻지 못한다. (24번째 줄부터 25번째 줄까지)  
description은 3번째 줄, 작업마다 새 구현자·작업 리뷰·마지막 넓은 리뷰라는 요약은 8번째 줄, 핵심 원칙은 12번째 줄, 작업 사이에 멈추지 않기는 17번째 줄, 판정의 형식은 19번째 줄부터 23번째 줄까지, 네 가지 멈춤은 27번째 줄부터 31번째 줄까지. 판단 그림 35번째 줄부터 51번째 줄까지(작업이 강하게 얽혀 있으면 “Manual execution or brainstorm first”), 직접 실행과의 비교 53번째 줄부터 57번째 줄까지(54번째 줄 “Fresh subagent per task (no context pollution)”, 56번째 줄 비용 비교), 작업 하나의 순환 그림 61번째 줄부터 99번째 줄까지.  
[skills/subagent-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L1-L99)

### 참고문헌 2

**수정 루프** · “Adjudicate only at the cap. Adjudicating earlier to end a loop is pre-judging with a different name.” · 판정은 상한에 이르렀을 때만 하라. 루프를 끝내려고 그 전에 판정하는 것은 이름만 바꾼 예단이다.  
75번째 줄부터 76번째 줄까지. 계기 3번째 줄부터 5번째 줄까지, Minor는 기록으로 9번째 줄부터 13번째 줄까지, 계획과 부딪치는 지적은 명세를 기준으로 판정 14번째 줄부터 19번째 줄까지, 한 라운드와 다섯 라운드 상한 20번째 줄부터 21번째 줄까지, 1~3라운드 이어서 부르기 23번째 줄부터 27번째 줄까지, 4~5라운드 더 높은 성능의 모델을 쓰는 새 구현 보조 에이전트 29번째 줄부터 34번째 줄까지, 수정 보고 확인 36번째 줄부터 42번째 줄까지, 범위 재리뷰 44번째 줄부터 51번째 줄까지, 라운드 기록 줄 53번째 줄부터 54번째 줄까지, 직접 고치지 않기 56번째 줄부터 57번째 줄까지, 차단기와 세 갈래 판정 59번째 줄부터 73번째 줄까지(“Stop only when the defect leaves every path forward a guess.” 72번째 줄부터 73번째 줄까지), 조용히 버리기 금지 76번째 줄부터 77번째 줄까지.  
[skills/subagent-driven-development/references/fix-loop.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/references/fix-loop.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/references/fix-loop.md#L1-L77)

### 참고문헌 3

**executing-plans 머리말과 언제 쓰나** · “The plan already did the thinking. Execute it exactly, prove each step with a test you watched fail and then pass, and leave a record that survives your own forgetting.” · 생각은 계획이 이미 했다. 계획대로 정확히 실행하고 실패를 보고 통과를 본 테스트로 단계마다 증명하고 내가 잊어도 남는 기록을 남겨라. (20번째 줄부터 22번째 줄까지)  
“the brief is the spec, the ledger is your memory, TDD is the per-task gate, and the final reviewer is the second pair of eyes.” · 작업 요구사항은 지시서에서, 이전 진행 상황은 진행 기록에서 확인하고, 테스트를 통과해야 다음 작업으로 넘어가며, 마지막에 별도의 리뷰어가 전체 변경을 다시 확인한다. (17번째 줄부터 18번째 줄까지의 쌍점 뒤)  
description은 3번째 줄, 직접 실행이 포기하는 것은 12번째 줄부터 16번째 줄까지, main 금지 24번째 줄부터 26번째 줄까지, 멈추지 않기 31번째 줄부터 34번째 줄까지, 판정과 네 가지 멈춤 36번째 줄부터 47번째 줄까지. 쓰는 때 51번째 줄부터 57번째 줄까지(사용자가 직접 실행을 골랐을 때, 보조 에이전트 도구가 없을 때, 작업이 대체로 독립일 때), 중간 모델 세션으로 충분하다는 설명 59번째 줄부터 62번째 줄까지, SDD를 권하는 경우와 “the last tasks get the least of you” 64번째 줄부터 68번째 줄까지.  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L1-L68)

### 참고문헌 4

**dispatching-parallel-agents** · “**Core principle:** Dispatch one agent per independent problem domain. Let them work concurrently.” · 핵심 원칙: 독립된 문제 영역 하나에 에이전트 하나를 보내라. 동시에 일하게 두라.  
14번째 줄. description 3번째 줄, 컨텍스트 격리 문단 10번째 줄, 무관한 실패를 차례로 조사하면 시간 낭비 12번째 줄, 판단 그림 18번째 줄부터 34번째 줄까지, 쓸 때와 쓰지 말 때 36번째 줄부터 45번째 줄까지, 영역 나누기 49번째 줄부터 56번째 줄까지, 에이전트가 받을 네 가지 60번째 줄부터 64번째 줄까지, 같은 응답에서 보내면 병렬 68번째 줄부터 77번째 줄까지, 돌아온 뒤 79번째 줄부터 85번째 줄까지, 지시문의 세 성질과 예시 89번째 줄부터 113번째 줄까지, 흔한 실수 네 쌍 117번째 줄부터 127번째 줄까지, 쓰지 말 때 넷 129번째 줄부터 134번째 줄까지, 실제 세션 예 138번째 줄부터 159번째 줄까지, 확인 네 단계 163번째 줄부터 167번째 줄까지.  
[skills/dispatching-parallel-agents/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/dispatching-parallel-agents/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/dispatching-parallel-agents/SKILL.md#L1-L167)

### 참고문헌 5

**README의 넷째 단계와 다섯째 단계** · “Either dispatches a fresh subagent per task with a review after each (most thorough), or implements every task inline in the current session with one fresh review of the whole branch at the end (cheapest).” · 작업마다 새 보조 에이전트를 보내고 작업마다 리뷰하거나(가장 꼼꼼함), 현재 세션에서 모든 작업을 직접 하고 끝에 브랜치 전체를 한 번 새로 리뷰한다(가장 쌈).  
316번째 줄의 둘째 문장. 318번째 줄(5단계)은 test-driven-development가 “구현하는 동안 적용된다(Activates during implementation)”고 적습니다. 44번째 줄의 How it works는 “go”라고 하면 subagent-driven-development가 시작되고 에이전트가 몇 시간씩 계획에서 벗어나지 않고 일하는 일이 드물지 않다고 씁니다. 실행 방식 목록 355번째 줄(executing-plans: 컨텍스트 하나, 마지막 리뷰 하나)과 361번째 줄(SDD: 명세 준수와 코드 품질을 한 번에 보는 작업 리뷰).  
[README.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md#L314-L318)

### 참고문헌 6

**SDD 작업 루프 ②~⑤: 보고 처리, 작업 리뷰, 수정 루프, 완료** · “Never skip the task review, and never accept a report missing either verdict — spec compliance AND task quality are both required.” · 작업 리뷰를 건너뛰지 말고 두 판정 중 하나라도 빠진 보고는 받지 마라. 명세 준수와 작업 품질이 둘 다 필요하다.  
261번째 줄부터 263번째 줄까지의 문장. DONE이면 리뷰 묶음을 만들어 리뷰어를 보낸다 248번째 줄, 다른 상태는 handling-reports.md 250번째 줄부터 252번째 줄까지, 질문에 답하기 254번째 줄부터 256번째 줄까지, 자기 리뷰가 작업 리뷰를 대신하지 못함 263번째 줄부터 264번째 줄까지, diff 파일과 리뷰어의 세 입력 266번째 줄부터 278번째 줄까지, 전역 제약 블록 279번째 줄부터 285번째 줄까지, 열린 지시·테스트 재실행·예단 금지 286번째 줄부터 295번째 줄까지, ⚠️ 296번째 줄부터 298번째 줄까지, 수정 루프의 계기와 라운드마다 다시 읽기 304번째 줄부터 310번째 줄까지, 완료 줄 314번째 줄부터 324번째 줄까지.  
[skills/subagent-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L244-L324)

### 참고문헌 7

**SDD 준비 단계: 진행 기록** · “In real sessions, controllers that lost their place have re-dispatched entire completed task sequences — the single most expensive failure observed.” · 실제 세션에서 자리를 잃은 지휘 에이전트가 이미 끝난 작업들을 통째로 다시 보냈다. 관찰된 가장 비싼 실패다.  
111번째 줄부터 113번째 줄까지의 둘째 문장. 워크트리와 main 금지 103번째 줄부터 109번째 줄까지, 작업 폴더 116번째 줄부터 121번째 줄까지, 기록 확인과 첫 줄 122번째 줄부터 126번째 줄까지, 압축 뒤 기록과 `git log`를 믿으라 127번째 줄부터 129번째 줄까지, `git clean -fdx` 130번째 줄부터 132번째 줄까지, 계획과 명세 읽기 134번째 줄부터 138번째 줄까지, 사전 점검 140번째 줄부터 142번째 줄까지.  
[skills/subagent-driven-development/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md#L101-L142)

### 참고문헌 8

**7.1.0 릴리스 노트의 두 실행 스킬 항목** · “In Cursor CLI tests of Executing Plans, the agent committed to `main` without permission in 21 of 21 runs on v7.0.2 and in none of 21 with the new instructions.” · Cursor CLI에서 executing-plans를 시험했더니 7.0.2에서는 21번 모두 허락 없이 main에 커밋했고 새 지시로는 21번 중 한 번도 없었다.  
47번째 줄의 셋째 문장. 같은 절(45번째 줄부터 61번째 줄까지)의 나머지: 지시서에 계획의 목표와 전역 제약(48), 마지막 작업 지시서의 끝(49), 마무리 점검(50), 미룬 지적을 PR 본문에(51), 리뷰어에게 커밋 메시지 전체(52), 진행 기록에 종료 코드와 로그 이름(53), 도우미를 Bash로(54), 실패한 조회가 지시서를 지우지 않음(55), 같은 이름의 계획(56), 폴더를 막는 파일(57), 계획을 지운 뒤에도 마지막 리뷰(58), 두 리비전이 커밋인지 확인(59). 63번째 줄부터 65번째 줄까지는 requesting-code-review가 작업마다의 중복 리뷰를 건너뛴다고 적습니다. 3번째 줄부터 5번째 줄까지가 7.1.0 요약입니다. 7.0.2 절(176번째 줄부터 182번째 줄까지)은 도우미가 지금 폴더의 저장소에서 동작하고 스킬이 “by its absolute path”로 부르게 했다고 적습니다.  
[RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L45-L65)

### 참고문헌 9

**2026-07-15 수정 루프 재설계 문서** · “A loop that survives three resumes usually means the implementer cannot see its own problem” · 세 번 이어서 불러도 살아남는 루프는 대개 구현자가 자기 문제를 보지 못한다는 뜻이다.  
41번째 줄 셋째 칸의 둘째 문장. 상태 3번째 줄부터 4번째 줄까지, 네 문제(상한 없음, 누가 고치나의 세 답, 흩어진 구조, 위험 신호 형식) 13번째 줄부터 33번째 줄까지, 결정 표 37번째 줄부터 44번째 줄까지, 계획과 부딪치는 지적은 사람에게 바로 73번째 줄부터 77번째 줄까지, 맞고 뒤 작업이 기대면 BLOCKED 91번째 줄부터 95번째 줄까지, 평가 시나리오 셋 175번째 줄부터 184번째 줄까지.  
[docs/superpowers/specs/2026-07-15-sdd-fix-loop-redesign-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-07-15-sdd-fix-loop-redesign-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-07-15-sdd-fix-loop-redesign-design.md#L1-L196)

### 참고문헌 10

**2026-07-06 계획별 작업 폴더 설계와 평가 결과** · “The originally hypothesized failure — blind adoption of a stale foreign ledger — did not reproduce.” · 처음 가정한 실패, 곧 남의 낡은 기록을 그대로 받아들이는 일은 재현되지 않았다.  
평가 결과 문서 53번째 줄부터 55번째 줄까지. 25번 모두 거부 45번째 줄부터 46번째 줄까지, 구조적 근거로 관리자 승인 76번째 줄부터 81번째 줄까지, 도구 호출 9.0 대 9.6 161번째 줄부터 186번째 줄까지, 한계(셀마다 5회는 약한 신호) 531번째 줄부터 543번째 줄까지. 설계 문서 9번째 줄부터 45번째 줄까지가 문제와 실제 실패(68개 파일, 커밋된 임시 파일)입니다.  
[docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace-eval-results.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace-eval-results.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace-eval-results.md#L36-L81) · [docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-07-06-sdd-plan-scoped-workspace.md#L7-L45)

### 참고문헌 11

**2026-06-10 비용 절감 SDD 설계 문서(상태: 제안된 실험 사다리)** · “**Cheapen mechanics, never judgment.**” · 기계적인 일은 싸게 하되, 판단은 절대 싸게 하지 마라.  
27번째 줄. 상태 3번째 줄부터 4번째 줄까지, 판단 지점 여섯 33번째 줄부터 42번째 줄까지, 논지와 묶어 보내기는 논지에 반함 56번째 줄부터 62번째 줄까지, 지휘 에이전트 sonnet 실험의 탈락(“the defect shipped in 4/5 runs”) 121번째 줄부터 133번째 줄까지, 리뷰어 haiku 실험의 탈락(10개 중 0개) 205번째 줄부터 213번째 줄까지, 범위 재리뷰는 2026-06-09에 거부됨 240번째 줄부터 241번째 줄까지.  
[docs/superpowers/specs/2026-06-10-strict-cost-sdd-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-06-10-strict-cost-sdd-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-06-10-strict-cost-sdd-design.md#L1-L265)

### 참고문헌 12

**executing-plans 준비와 작업 루프** · “**REQUIRED SUB-SKILL:** load superpowers:test-driven-development now, before Task 1.” · 필수 하위 스킬: 첫 작업 전에 지금 test-driven-development를 불러오라.  
165번째 줄부터 166번째 줄까지의 첫 문장. 166번째 줄부터 168번째 줄까지는 계획의 단계가 이미 실패하는 테스트부터 쓰라고 해도 읽기를 면제하지 않는다고 합니다. 워크트리와 브랜치 114번째 줄부터 127번째 줄까지, 같은 작업 폴더와 진행 기록을 SDD와 나눠 쓰므로 중간에 실행 방식을 바꿀 수 있음 135번째 줄부터 137번째 줄까지, 기록과 이어서 하기 139번째 줄부터 157번째 줄까지, 사전 점검(Interfaces 쌍) 170번째 줄부터 178번째 줄까지, task-start와 지시서 읽기 188번째 줄부터 194번째 줄까지, 레드·그린 순서 202번째 줄부터 206번째 줄까지, `Expected:`와 세 결과(일치, 코드가 틀림→systematic-debugging, 계획이 틀림→판정) 208번째 줄부터 219번째 줄까지, 완료 계약 226번째 줄부터 234번째 줄까지, verification-before-completion 236번째 줄부터 237번째 줄까지, task-done과 완료 줄 241번째 줄부터 249번째 줄까지.  
[skills/executing-plans/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/executing-plans/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md#L112-L249)

### 참고문헌 13

**예전 릴리스 노트의 SDD·executing-plans 항목** · “installs a five-round circuit breaker with controller adjudication when it trips” · 다섯 라운드 회로 차단기를 두고 작동하면 지휘 에이전트가 판정한다.  
6.2.0(388번째 줄부터 393번째 줄까지)의 393번째 줄 가운데. 6.0.0의 SDD 절 488번째 줄부터 499번째 줄까지: 리뷰어 하나에 두 판정(492), 끝에 넓은 리뷰 한 번(493), diff와 작업 글은 파일로(495), 모델을 적으라와 리뷰어 26개 최상위 모델(496), 무엇을 무시할지 정해 주지 못함(497), 증거·보고 파일·진행 기록(499). 471번째 줄은 비슷한 품질에 약 두 배 빠르고 토큰을 50% 가까이 덜 썼다고 적습니다. 6.4.1: executing-plans가 64줄짜리 껍데기에서 다시 만들어짐 302번째 줄, 실행 방식 두 선택지 303번째 줄, 중간 모델 지휘 에이전트 327번째 줄. 7.0.1: 압축 뒤 2만 자에서 잘려 18라운드까지 수정을 반복한 일과 references/로 옮김 211번째 줄부터 215번째 줄까지. 5.0.2: 위임하는 스킬 모두에 컨텍스트 격리 원칙 757번째 줄부터 760번째 줄까지.  
[RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L388-L393)
