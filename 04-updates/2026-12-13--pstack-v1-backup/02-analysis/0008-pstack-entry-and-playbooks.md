# 6장 · 입구와 플레이북: poteto-mode는 무엇을 읽고 어떻게 고르나

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

poteto-mode의 SKILL.md는 고정 규칙 11개, 원칙 24개, 자율 범위, 보조 에이전트 규칙, 답변 규칙, 플레이북 고르기로 이루어집니다. 고정 규칙은 조건이 맞으면 스킬을 부르고 실험으로 가릴 갈림길은 시제품으로 정합니다. 넘긴 일은 worker.md를 먼저 읽는 poteto-agent가 킥오프의 기준대로 합니다. 플레이북은 점수표 없이 요청을 읽어 고르고 단계를 할 일 목록에 먼저 옮깁니다. 플레이북 하나는 책임 한 줄, 번호 단계, Reply 줄로 일을 묶습니다.

## 기억할 원문

**원칙은 이번 세션에 파일을 직접 읽은 것만 답변에 댑니다.** [[#참고문헌 1|1)]]

“Cite only principles whose leaf SKILL.md you read this session.” · 답변에 나온 원칙 이름은 에이전트가 그 파일을 읽었다는 뜻이어서 판단의 근거를 따라갈 수 있습니다.

**실험으로 가릴 수 있는 갈림길은 묻지 않고 시제품으로 정합니다.** [[#참고문헌 2|2)]]

“A fork you could settle by running something → prototype it per `playbooks/prototype.md` instead of asking.” · 사용자에게 남는 질문은 실험으로 가릴 수 없는 취향과 제품 방향입니다.

**보조 에이전트는 킥오프의 통과 기준 위에 검사를 더하지 않습니다.** [[#참고문헌 3|3)]]

“The bar in your kickoff is the whole bar.” · 보조 에이전트는 킥오프의 통과 기준 위에 검사나 검토 라운드를 더하지 않습니다. 그래서 일을 맡기는 쪽이 기준을 정확히 적어야 합니다.

**플레이북을 고르면 그 단계를 할 일 목록에 가장 먼저 옮깁니다.** [[#참고문헌 4|4)]]

“Copy its steps into the todolist tool first.” · 고르는 규칙에 점수표는 없고 요청을 읽어 고릅니다. 맞는 것이 없으면 figure-it-out으로 갑니다.

**Feature에서 구현 모양이 여럿이면 arena로 넘겨 검토를 분리합니다.** [[#참고문헌 5|5)]]

“the gain is review separation, not lines saved” · Feature에서 구현 모양이 여럿 가능하면 arena로 넘깁니다. 코드를 쓴 쪽과 고르는 쪽을 나눠 두려는 규칙이어서 laziness-protocol도 이 규칙을 넘어서지 못합니다.

**poteto-help는 도움 질문에 일을 시작하지 않습니다.** [[#참고문헌 6|6)]]

“For a help question, don't start the work.” · poteto-help는 답과 보낼 요청 하나만 건네고 일은 시작하지 않습니다. pstack 실행에는 실제 토큰이 들기 때문입니다.

## 고정 규칙 11개

| 상황 | 해야 할 일 |
| --- | --- |
| 첫 메시지 | 목표와 그것을 이루는 가장 작은 변경을 다시 말하고 진행합니다. 보조 에이전트 지시문, PR의 Why, 최종 보고도 목표로 시작합니다. |
| 에이전트를 띄울 때 | 킥오프 첫 줄은 `worker.md`를 먼저 읽으라는 지시입니다. 나머지는 목표와 과제만 씁니다. |
| 실행해 보면 가릴 갈림길 | 묻지 말고 Prototype 플레이북대로 시제품을 만듭니다. |
| 코드 | 데이터 모양부터 이름 붙입니다. 함수 경계를 넘으면 architect, 여러 갈래면 swarm, 겨루기면 arena, 이견 있는 설계면 interrogate. |
| 글(답변 포함) | unslop. 문서, PR 설명, 커밋 메시지는 technical-writing. |
| 커밋 전 · 검토 전 | 커밋 전에는 `/deslop`, 검토 전에는 no-comments. |
| UI, IDE, CLI를 내보낼 때 | `control-ui`나 `control-cli`로 확인합니다. |
| 측정한 숫자 | benchmark-checklist로 점검합니다. |
| PR 상태 · 초록불 스택 | Cursor 내장 babysit 스킬이 아니라 Babysit 플레이북. 초록불 스택 병합은 Shipping 플레이북. |
| 봇 리뷰 댓글 | 하나씩 타당한지 따집니다. |
| 길거나 지켜보지 않는 일 | show-me-your-work로 결정 기록을 남깁니다. |

근거는 poteto-mode SKILL.md 19–29번째 줄입니다. [[#참고문헌 2|2)]]

## 플레이북 하나의 모양

1. **제목.** `### Bug fix`처럼 이름입니다.
2. **책임 한 줄.** 굵은 “You own …” 문장으로 에이전트가 무엇을 책임지는지 밝힙니다. 19개에 있습니다. Investigation은 답을, Prototype은 코드가 아니라 설계 결정을 맡는다고 적습니다.
3. **번호 단계.** 할 일 목록에 옮겨지는 부분이고 그 안에서 스킬과 원칙을 부릅니다. 앞에 태도를 적은 문단이 붙기도 합니다.
4. **Reply 줄.** 마지막 `**Reply:**` 줄이 사용자에게 돌려줄 것을 적습니다. Babysit과 Opening a PR을 뺀 20개에 있습니다.

## 플레이북 22개

| 플레이북 | 단계 | 언제 | 핵심 단계 | 돌려주는 것 |
| --- | --- | --- | --- | --- |
| Investigation | 4 | 읽기만 하는 질문 | 코드 추적, 동기 질문이면 why | 출처를 단 설명이나 추천 |
| Bug fix | 6 | 결함 | 직접 재현, 원인을 이분 탐색으로 좁히기 | 원인, 수정, 실패하던 재현과 통과한 재현의 출력 |
| Perf issue | 6 | 측정된 느림을 한 번 고칠 때 | 기준 trace를 뜨고 싼 방법부터 시도 | 전후 수치, 차이, 결과물 경로 |
| Hillclimb | 8 | 지표 하나를 목표까지 꾸준히 | 측정 장치 고정, 변경 하나·측정 하나·유지 또는 되돌림 반복 | 기준에서 최종까지의 변화, 받아들인 수정, 기록 경로 |
| Runtime forensics | 5 | 살아 있는 프로세스의 증상 | 프로파일을 떠서 좁히고 계측으로 증명 | 진단과 소스 위치. 고치지 않음 |
| Trace forensics | 6 | 이미 떠 둔 프로파일 | sqlite로 바꿔 질의하고 소스 줄까지 | 진단, 소스 위치, 짝 캡처 확인 여부 |
| Feature | 8 | 새 동작 | architect, 처리량 점검, 위임 | 만든 것, 고른 이유, 남은 결정 |
| Refactoring | 8 | 동작은 그대로, 구조만 | 지금 동작을 테스트로 먼저 고정 | 바뀐 구조, 동등성 증명, 읽는 부담의 변화 |
| Prototype | 6 | 설계나 동작의 갈림길 | 임시 폴더에 버릴 시안을 만들어 나란히 비교 | 시안, 증거, 추천. 버릴 것임을 밝힘 |
| Visual parity | 5 | 두 구현의 화면을 픽셀까지 | 기준 스크린숏부터, 이미지 차이 0까지 | 컴포넌트별 차이 결과, 남은 것 |
| Authoring a skill | 4 | SKILL.md 쓰기·고치기 | create-skill로 쓰고 머리말과 링크 검사 | 스킬 요약, 설계 결정, 검사 메모 |
| Eval | 7 | 스킬·프롬프트 변경의 효과 | 시험임을 숨긴 후보들, 모델 이름을 모르는 채점자 | 채점 기준, 판정, 채택 추천 |
| Babysit | 번호 없음 | PR을 병합 직전까지 | 모드 선언, 충돌·리뷰·CI 순서, 리베이스 안 함 | Reply 줄 없음. 병합하지 않음 |
| Shipping | 6 | 초록불 스택 병합 | 코드를 안 쓴 검증자가 PR마다 확인, 아래부터 병합 | PR별 판정과 판정자, 병합 확인 |
| Autonomous run | 6 | 멈추지 않고 끝까지 | 확인할 수 있는 종료 조건부터 | 종료 조건, 반영한 것과 버린 것 |
| Autopilot-full | 7 | 독립된 PR 대기열을 병합까지 | PR마다 담당 에이전트, swarm 검증을 거친 것만 병합 | ketchup 방식으로 PR별 상태와 판정 |
| Autopilot-stack | 2 | 병합 없는 자동 진행 | Autopilot-full을 검증된 상태에서 멈춤 | PR별 판정 목록 |
| Session pickup | 5 | 이전 에이전트의 일 이어받기 | 이전 기록을 믿고 끝난 일은 다시 하지 않음 | 멈춘 곳, 재개 지점, 결과 |
| Pause safely | 4 | 명시적으로 멈추라 할 때만 | `wip:` 커밋과 재개 메모 | 현재 위치, 재개 첫 행동 |
| Multi-phase plan | 5 | 여러 단계·PR에 걸친 계획 | 계획 파일만 쓰고 구현하지 않음 | 계획 경로, PR 의존 관계 |
| Worktree cleanup | 6 | 디스크를 되찾을 때 | 점검 스크립트로 분류, 사용 중인지 확인 후 삭제 | 전후 용량, 지운 것, 남긴 이유 |
| Opening a PR | 번호 없음 | 다른 플레이북의 끝 | 작은 커밋, 정해진 제목과 본문 | Reply 줄 없음 |

단계 수와 돌려주는 것은 22개 파일에서 직접 옮겼습니다. [[#참고문헌 7|7)]]

[수업](../lessons/0008-pstack-entry-and-playbooks.html) · [수업 질문](../lessons/0008-pstack-entry-and-playbooks.html#recall) · [복습 노트](../reference/0008-pstack-entry-and-playbooks.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**원칙을 대는 규칙** “The Principles section below grounds every trigger.” · 아래 원칙 절이 모든 트리거의 근거다.  
15번째 줄의 첫 문장. 인용은 둘째·셋째 문장, 경로 안내는 11번째 줄. [poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L11-L15)

### 참고문헌 2

**고정 규칙** “The remaining triggers live only here:” · 나머지 트리거는 여기에만 있다.  
17번째 줄. 11개 규칙은 19번째 줄부터 29번째 줄까지, 시제품 규칙은 21번째 줄, 데이터 모양은 22번째 줄의 첫 문장. [poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L17-L29)

### 참고문헌 3

**worker.md** “Your kickoff overrides one only when it says so in so many words.” · 킥오프는 그렇다고 분명히 말할 때만 규칙을 바꾼다.  
1번째 줄의 넷째 문장. 운영자 문장은 둘째 문장, 표는 3번째 줄부터 11번째 줄까지. [poteto-mode/worker.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/worker.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/worker.md#L1-L11)

### 참고문헌 4

**플레이북 고르는 규칙** “Large, cross-cutting, or unattended work, or a task no playbook fits, routes to the” · 크거나 여러 부분에 걸치거나 지켜보지 않는 일, 맞는 플레이북이 없는 일은 figure-it-out으로 간다.  
108번째 줄의 셋째 문장. 본문 인용은 첫째·둘째 문장. [poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L106-L110)

### 참고문헌 5

**Feature** “Mandatory: no skip-with-reason escape, and Laziness Protocol does not override it” · 의무다. 이유를 대고 건너뛸 수 없고 Laziness Protocol도 넘어서지 못한다.  
12번째 줄(4단계) 가운데. 처리량 점검은 7번째 줄부터 11번째 줄까지. [playbooks/feature.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/feature.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/feature.md#L1-L21)

### 참고문헌 6

**일을 시작하지 않는 이유** “A message that asks for work, such as "use pstack to fix this bug", is not a help question.” · 일을 요청하는 메시지는 도움 질문이 아니다.  
11번째 줄의 첫 문장. 인용은 9번째 줄의 둘째·셋째 문장, 보기는 19번째 줄부터 23번째 줄까지. [poteto-help/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-help/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-help/SKILL.md#L9-L23)

### 참고문헌 7

**플레이북 22개** “Investigation, Bug fix, Perf issue, Hillclimb, Runtime forensics, Trace forensics, Feature, Refactoring, Prototype, Visual parity, Authoring a skill, Eval, Babysit, Shipping, Autonomous run, Autopilot-full, Autopilot-stack, Session pickup, Pause safely, Multi-phase plan, Worktree cleanup, Opening a PR.” · 플레이북 22개의 이름.  
poteto-mode SKILL.md 110번째 줄. 단계 수와 돌려주는 것은 22개 파일의 번호 단계와 Reply 줄에서 옮겼다. [playbooks/](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L110)
