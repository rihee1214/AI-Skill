# 구조 개관 · pstack은 어떻게 움직이나

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

사용자는 poteto-mode에 목표와 함께 작업을 마쳤는지 어떻게 확인할지도 알려 줍니다. poteto-mode는 목표를 다시 말하고 원칙을 읽은 뒤 플레이북을 골라 단계를 할 일 목록에 옮깁니다. 맞는 플레이북이 없으면 figure-it-out으로 보냅니다. 해당 단계나 규칙에서 요구할 때만 작업 스킬을 부릅니다. 일을 넘겨받은 보조 에이전트는 worker.md부터 읽습니다. 코드를 바꾸는 플레이북은 대부분 PR 열기로 끝나지만 조사·진단·계획 플레이북은 PR을 만들지 않습니다. 스킬 59개 가운데 58개는 모델이 스스로 부를 수 없으니 요청에는 스킬 순서 대신 목표, 완료 확인, 증거, 이미 아는 것, 진짜 제약을 씁니다.

## 기억할 원문

**다른 스킬은 상황에 따라 쓰는 것이며 필요할 때 poteto-mode가 대신 써 줍니다.** [[#참고문헌 1|1)]]

그래서 스킬이 59개인데도 시작은 두 단계(setup-pstack, poteto-mode)면 됩니다.

**스킬 59개 가운데 58개는 모델이 스스로 부를 수 없습니다.** [[#참고문헌 2|2)]]

스킬은 사용자가 직접 부르거나 poteto-mode가 실행 중에 부를 때만 쓰입니다. 플레이북 단계나 poteto-mode의 규칙이 필요로 할 때 부릅니다.

**요청에 스킬 순서를 늘어놓지 않습니다. 특정 선택을 바꾸고 싶을 때만 스킬 이름을 댑니다.** [[#참고문헌 3|3)]]

플레이북이 이미 순서를 정해 두었고, 손으로 쓴 순서는 단계를 바꾸거나 빠뜨리기 쉽습니다.

**모든 플레이북이 PR로 끝나지는 않습니다.** [[#참고문헌 4|4)]]

Opening a PR 문서는 “다른 모든 플레이북의 끝에서 불린다”고 하지만 조사 플레이북은 PR을 만들지 않습니다. 마지막 단계에서 PR 열기를 부르는 플레이북은 22개 가운데 7개입니다(Bug fix, Perf issue, Hillclimb, Feature, Refactoring, Visual parity, Authoring a skill). 22개 전체 표는 [수업의 심화 표](../lessons/0002-pstack-architecture.html#playbook-endings)에 있습니다.

**poteto-mode는 에이전트를 띄울 때마다 지시문 첫 줄에 worker.md를 먼저 읽으라고 적습니다.** [[#참고문헌 5|5)]]

운영자의 규칙은 슬래시 명령으로만 불리는 스킬 안에 있어서 이 방법 말고는 다른 에이전트에게 전해지지 않습니다.

**주장마다 증거를 붙이거나 측정·추론·짐작 가운데 무엇인지 표시합니다.** [[#참고문헌 6|6)]]

직접 돌려 볼 수 있는 확인은 사람에게 넘기지 않습니다.

## 여섯 층

| 층 | 들어 있는 것 | 하는 일 |
| --- | --- | --- |
| 1. 입구 (3개) | `poteto-mode`, `poteto-help`, `setup-pstack` | poteto-mode가 요청을 받아 플레이북을 고릅니다. poteto-help는 어떤 스킬을 쓸지 안내만 하고 일은 시작하지 않습니다. setup-pstack은 역할별 모델을 정합니다. |
| 2. 플레이북 (22개) | `skills/poteto-mode/playbooks/*.md` | 작업 종류별 단계 목록입니다. 버그 수정 플레이북을 예로 들면 재현, 원인 좁히기, 수정 계획, 같은 환경에서 확인, 커밋 정리, PR 열기의 여섯 단계입니다. |
| 3. 작업 스킬 (32개) | `how`, `why`, `architect`, `arena`, `tdd`, `unslop` 등 | 플레이북 단계나 poteto-mode의 규칙이 필요로 할 때 불려 나오는 도구입니다. 코드 이해, 설계, 만들기, 검증, 기록을 맡습니다. 전체 목록은 [카탈로그](../reference/pstack-catalog.html)에 있습니다. |
| 4. 원칙 스킬 (24개) | `skills/principle-*` | 판단 기준입니다. poteto-mode 안에 원칙 목록이 있고, 적용할 원칙은 해당 파일을 끝까지 읽습니다. ([개관의 원칙 지도](../lessons/0001-pstack-philosophy.html#map)) |
| 5. 위임 규칙 (3개 파일) | `agents/poteto-agent.md`, `agents/comment-sicko.md`, `skills/poteto-mode/worker.md` | 일을 넘겨받은 보조 에이전트가 따르는 규칙입니다. poteto-agent는 일반 작업을, Comment Sicko는 주석 검토만 맡습니다. poteto-mode는 에이전트를 띄울 때마다 지시문 첫 줄에 worker.md를 먼저 읽으라고 적습니다. |
| 6. 설정과 연결 | 모델 규칙 파일, `docs/harness/claude-code.md`, `automations/benny/`, `skills/*/scripts/` | 역할별 모델을 적은 규칙 파일, Cursor 이름을 Claude Code 이름으로 바꿔 읽는 대응표, 꺼진 상태로 들어 있는 자동화 꾸러미, 반복 작업을 맡는 스크립트(PR 감시, 워크트리 점검, 결정 기록)입니다. |

스킬 35개와 플레이북 22개의 전체 목록은 [스킬 카탈로그](../reference/pstack-catalog.html)에 있습니다.

## 요청을 처리하는 순서

1. poteto-mode가 첫 답에서 목표와 가장 작은 변경을 다시 말한다.
2. 원칙 목록을 읽는다. 적용할 원칙은 파일을 끝까지 읽는다.
3. 플레이북을 고르고 단계를 그대로 할 일 목록에 옮겨 적는다. 맞는 플레이북이 없거나 큰 일이면 figure-it-out으로 보낸다.
4. 플레이북 단계나 poteto-mode의 규칙이 필요로 할 때 작업 스킬을 부른다. 버그 수정에서 architect는 함수 경계를 넘을 때만 거치고 tdd는 값싼 로컬 테스트가 있을 때만 따른다. 테스트가 비싸거나 통합이 무겁거나 불분명하면 tdd를 건너뛴다.
5. 넘긴 일은 worker.md를 먼저 읽는 poteto-agent가 역할별 모델로 처리한다.
6. 같은 환경에서 확인하고 코드를 바꾸는 플레이북이면 PR 열기 플레이북으로 마무리한다. 조사·진단·계획 플레이북은 PR을 만들지 않는다. 조사하다 코드를 바꿔야 하면 사용자에게 돌려주고 Bug fix나 Feature로 다시 보낸다.
7. 바뀐 결정과 원칙, 증거를 붙여 답한다.

그림으로 보려면 수업의 [실행 순서도](../lessons/0002-pstack-architecture.html#fig-flow-figure)를 여세요.

## 요청에 넣을 것과 뺄 것

- **넣을 것.** 목표, 통과와 실패가 갈리는 완료 확인, 보고 싶은 증거, 이미 아는 것, 진짜 제약(먼저 재현해, 아직 코드는 고치지 마 등).
- **뺄 것.** 방법과 스킬 순서를 지정하거나 처음부터 원인을 추측해 적지 않는다. 스킬 이름은 특정 선택을 바꿀 때만 댄다.
- **플레이북을 바꾸는 말.** “new task”라고 해야 플레이북을 새로 고른다. “don't change any code yet”은 요청을 조사 플레이북에 묶는다.

## 배경지식과 비용

- **배경지식.** 여섯 층은 Dijkstra가 말한 관심사 분리 [[#참고문헌 7|7)]]로, poteto-mode 한 곳이 요청을 받아 플레이북으로 넘기는 모양은 Fowler의 Front Controller [[#참고문헌 8|8)]]로 읽을 수 있습니다. Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.
- **비용과 한계 (원문).** 맞는 플레이북이 없는 일은 figure-it-out으로 보내고, “new task”를 말하지 않으면 이전 플레이북으로 잘못 이어 간다고 원문이 경고합니다.
- **비용과 한계 (해석).** 입구 한 곳에서 플레이북을 잘못 고르면 뒤의 단계가 통째로 어긋나고 `/poteto-mode`를 잊으면 poteto-mode의 원칙과 플레이북이 적용되지 않습니다. 층이 여섯이라 익히는 데 시간이 들고, 문제가 어느 층에서 생겼는지 가려내기도 어렵습니다.

[수업 질문](../lessons/0002-pstack-architecture.html#recall) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

“that's it. the other skills are situational, and the mode skill uses them for you as needed.” · 그게 전부다. 다른 스킬은 상황에 따라 쓰는 것이며 필요할 때 모드 스킬이 대신 써 준다.  
43번째 줄의 첫째·둘째 문장. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L43)

### 참고문헌 2

“Only `/setup-pstack` loads from the user's words. The others load when the user types them or when `/poteto-mode` runs them, and it doesn't run every skill.” · 사용자의 말만 보고 불려 나오는 것은 /setup-pstack뿐이다. 나머지는 사용자가 직접 입력하거나 /poteto-mode가 실행할 때 불리며 poteto-mode가 모든 스킬을 실행하지도 않는다.  
145번째 줄 표의 오른쪽 칸 문장 둘. [skills/poteto-help/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-help/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-help/SKILL.md#L145)

### 참고문헌 3

“don't enumerate skills in your prompt ("use /architect, then /arena, then /interrogate..."). The playbook already sequences them, and a hand-written sequence usually reorders or drops steps the playbook would have kept. Name a skill only when you want to override a specific choice.” · 요청에 스킬을 늘어놓지 마라. 플레이북이 이미 순서를 정해 두었다. 손으로 쓴 순서는 플레이북이 지켰을 단계를 바꾸거나 빠뜨리기 쉽다. 특정 선택을 바꾸고 싶을 때만 스킬 이름을 명시하라.  
143번째 줄의 첫째·둘째·셋째 문장. [docs/guide/02-poteto-mode.md](../01-originals/cursor--pstack/files/pstack/docs/guide/02-poteto-mode.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/02-poteto-mode.md#L143)

### 참고문헌 4

“Invoked at the end of every other playbook.” · 다른 모든 플레이북의 끝에서 불린다.  
opening-a-pr.md 3번째 줄 전체. [skills/poteto-mode/playbooks/opening-a-pr.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/opening-a-pr.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/opening-a-pr.md#L3)

“No PR, no babysit, no `architect` unless the investigation precedes a code change.” · 조사가 코드 변경으로 이어지지 않는 한 PR도, PR 돌보기도, architect도 없다.  
investigation.md 12번째 줄의 첫 문장. [skills/poteto-mode/playbooks/investigation.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/investigation.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/investigation.md#L12)

### 참고문헌 5

“the first line of its kickoff is `Read <path>/worker.md before anything else.`” · “The operator's rules live in skills that only load from a slash command, so they reach another agent no other way.” · 지시문의 첫 줄은 “다른 무엇보다 먼저 worker.md를 읽어라”이다. 운영자의 규칙은 슬래시 명령으로만 불리는 스킬 안에 있으므로, 다른 에이전트에게는 이 방법 말고는 전해지지 않는다.  
20번째 줄의 첫 문장 뒷부분과 둘째 문장. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L20)

### 참고문헌 6

“Give each claim its evidence or a label (measured, inferred, or guess). Never hand the human a check you could run.” · 주장마다 증거를 붙이거나, 측정·추론·짐작 가운데 무엇인지 표시하라. 직접 돌려 볼 수 있는 확인을 사람에게 넘기지 마라.  
104번째 줄의 넷째·다섯째 문장. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L104)

### 참고문헌 7

Edsger W. Dijkstra, “On the role of scientific thought”(EWD447), 1974. 한 측면만 따로 떼어 깊이 다루되 그것이 여러 측면 가운데 하나임을 늘 아는 태도를 “the separation of concerns”라고 부른다. [E.W. Dijkstra Archive](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html)

### 참고문헌 8

Martin Fowler, *Patterns of Enterprise Application Architecture*, 14장. 요청을 모두 처리기 하나로 모은 뒤 요청마다 다른 동작을 명령 객체로 넘기는 구조. [martinfowler.com 패턴 카탈로그](https://martinfowler.com/eaaCatalog/frontController.html)
