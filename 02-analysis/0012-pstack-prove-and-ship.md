# 10장 · 증명하고 내보내기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

사람이 직접 검증할 때까지 기다리면 이 단계에서 시간이 가장 많이 걸립니다. 그래서 pstack은 에이전트가 스스로 결과를 검증하게 합니다. 검증 스킬로는 앱을 직접 조작해 동작을 확인하고 형식 검증으로는 아무도 실행해 보지 않은 경로까지 살핍니다. blast-radius는 “안전하다”를, benchmark-checklist는 “빨라졌다”를 증거로 바꿉니다. Opening a PR은 증거를 본문에 싣지만 읽기만 하는 Investigation은 PR을 열지 않습니다. Babysit은 병합 직전에서 멈추고 Shipping은 코드를 쓰지 않은 에이전트의 판정을 받은 PR만 아래부터 병합합니다. 병합할지는 사람이 정합니다.

## 기억할 원문

원문: “Make the agent able to do it, and you stop being the bottleneck.”

**검증은 대개 사람을 기다리는 가장 느린 단계입니다.** [[#참고문헌 1|1)]]

에이전트가 검증하게 하면 사람이 병목에서 빠집니다. 건너뛰면 에이전트를 늘려도 확인 안 된 일만 쌓입니다.

원문: “A generated skill that was never executed is a draft, not a deliverable.”

**create-verification-skill은 만든 검증 스킬을 넘기기 전에 한 번 끝까지 돌립니다.** [[#참고문헌 2|2)]]

정리한 뒤에도 증거가 남아 있어야 통과입니다.

원문: “A check that you have never seen fail proves nothing.”

**형식 검증은 핵심 속성 하나를 정해 둔 범위의 모든 경우에서 확인하고 망가뜨린 코드에서 검사가 실패하는 모습부터 보입니다.** [[#참고문헌 3|3)]]

통과는 모델이나 범위를 덮을 뿐 시스템 전체를 덮지 않습니다.

원문: “You said so. Worthless on its own.”

**blast-radius는 말로만 한 확신을 가장 낮은 1단계로 둡니다.** [[#참고문헌 4|4)]]

안전의 근거가 되는 사실을 줄 가리키기, 나쁜 경우 따라가기, 실행, 앱에서 재현 쪽으로 싸게 갈 수 있는 데까지 내리고 증명하지 못하면 unproven이라고 씁니다.

원문: “Answer each question with evidence from a run, not a guess about the code.”

**benchmark-checklist의 일곱 질문은 실행 증거로 답합니다.** [[#참고문헌 5|5)]]

재현은 비교하는 양쪽을 각각 5번 이상 번갈아 돌려 중앙값과 범위로 봅니다. 차이가 있다면서 병목을 대지 못하거나 한쪽을 튜닝하지 않았거나 4번과 7번을 확인하지 못했으면 판단 불가입니다.

원문: “It never merges, even with everything green, because merging is a different decision.”

**Babysit은 충돌, 스레드, CI 순서로 병합 직전까지 가고 멈춥니다.** [[#참고문헌 6|6)]]

충돌은 풀지 않고 보고하며 주인의 승인은 기다립니다.

원문: “Green CI and an approving bot review are not verdicts, because neither runs the change as a user would.”

**Shipping은 코드를 쓰지 않은 에이전트의 판정만 인정하고 맨 아래부터 이어진 검증 구간만 병합합니다.** [[#참고문헌 7|7)]]

검증된 PR도 아래에 검증 안 된 PR이 있으면 기다립니다.

## 도구 한눈에

| 도구 | 언제 | 하는 일 | 멈추는 곳·사람 몫 |
| --- | --- | --- | --- |
| create-verification-skill | 앱을 스크립트로 조작할 방법이 없을 때 | 저장소를 인터뷰해 검증 스킬과 기능 지도를 만들고 한 번 끝까지 증명한다. | 코드로 알 수 없는 것만 사용자에게 묻는다. 대역에서 증명했으면 대역이 대신한 단계는 미검증으로 남긴다. |
| maintain-verification-skill | 앱이 바뀌어 기능 지도가 낡았을 때. 가이드는 하루 한 번 이상 | 소스를 읽고 모든 기능을 실제로 조작한다. clean, changed, blocked 가운데 하나. | 제품 코드는 고치지 않고 망가진 앱은 보고한다. |
| create-formal-verification-skill | 동시성, 재시도, 상태 기계, 파서처럼 버그가 비쌀 때 | 약속 하나를 맞는 도구로 모든 경우에서 확인하고 망가진 코드에서 실패를 보인다. | 요청 없이는 제품 코드를 고치지 않는다. |
| maintain-formal-verification-skill | 검증된 코드가 검사 없이 바뀐 뒤 | 결과가 아니라 코드를 보고 모델을 고친다. in sync, updated, bug, blocked. | 속성을 약하게 바꿔 통과시키지 않는다. |
| statechart | 기획자나 디자이너에게 반례를 보여야 할 때 | TLA+ 모델이나 Lean 4 증명을 Mermaid 그림으로 그리고 실제 코드에서 재현한다. | 재현되지 않으면 모델을 틀린 것으로 본다. |
| blast-radius | 다 믿기지 않는 작은 diff | grep에 안 보이는 깨짐을 찾고 안전의 근거 하나를 다섯 단계로 증명한다. | 증명 못 하면 unproven이라고 쓴다. |
| benchmark-checklist | 성능 수치를 보고하거나 근거로 삼기 전 | 일곱 질문(왜 두 배가 아닌가, 튜닝, 한계, 오류, 재현, 의미, 일어났나)에 실행 증거로 답한다. 재현은 양쪽을 각각 5번 이상 번갈아 돌려 중앙값과 범위를 낸다. | 차이가 있다면서 병목을 대지 못하거나 한쪽이 튜닝되지 않았거나 4번·7번을 못 봤으면 판단 불가. |
| Visual parity | 두 구현의 화면을 픽셀까지 맞출 때 | 기준 이미지를 먼저 만들고 이미지 diff가 0이 될 때까지 부품마다 옮긴다. | 기준 이미지가 틀려 보이면 멈추고 묻는다. |
| Opening a PR | 코드를 바꾸는 플레이북의 끝. 읽기만 하는 Investigation은 PR을 열지 않는다. | 작은 커밋, 40줄 미만 본문(Why, What changed, Scope, Tradeoffs, Blast Radius, Verification). | PR을 열어도 Babysit은 시작되지 않는다. |
| Babysit | 열린 PR을 병합 직전까지 끌고 갈 때 | drive, threads-only, check 모드. 충돌, 스레드, CI 순서. | 리베이스·force-push 금지, 결제·데이터·인증·보안은 사람에게, 병합하지 않는다. |
| Shipping | 사람이 land the stack이라고 할 때 | PR마다 따로 검증하고 아래부터 이어진 검증 구간만 하나씩 병합한다. 판정 뒤 리베이스됐으면 patch-id를 비교한다. | 천장에서 멈추고 더 가려면 새 판정을 받는다. |

## 배경지식

- **테스트의 한계.** Dijkstra: 테스트는 버그가 있음을 보일 수 있어도 없음을 보이지는 못한다. [[#참고문헌 16|16)]]
- **모델 검사.** AWS는 TLA+와 TLC로 검토와 테스트를 통과한 35단계짜리 버그를 찾았지만 실제 코드가 검증한 설계를 따르는지는 모른다고 적었다. [[#참고문헌 17|17)]]
- **상태 차트.** Harel이 1987년에 내놓은 상태 그림 표기법. 하위 상태와 동시에 진행되는 부분을 한 그림에 그린다. [[#참고문헌 18|18)]]

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

## 비용과 한계

- **원문** 대략이면 벤치마크를 한 번만 돌려도 되지만 4번·7번은 확인하고 한 번이라고 밝히며 선택지 비교는 대략으로 치지 않는다. [[#참고문헌 5|5)]] blast-radius는 싸게 갈 수 있는 데까지만 내려간다. [[#참고문헌 4|4)]] 형식 검증은 버그가 비싼 코드에만 권한다. [[#참고문헌 9|9)]]
- **해석** 검증 스킬의 매일 유지 패스, statechart의 Java·TLC 설치, Visual parity의 기준 이미지 하네스가 도구의 유지비다. 형식 검증의 통과는 모델에 대한 통과다.
- 판단 단계 질문: 검증 스킬을 매일 유지하는 값이 아끼는 확인 시간보다 커지는 프로젝트는 어떤 모습인가?

[수업](../lessons/0012-pstack-prove-and-ship.html) · [수업 질문](../lessons/0012-pstack-prove-and-ship.html#recall) · [HTML 복습 노트](../reference/0012-pstack-prove-and-ship.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**검증은 가장 느린 단계**  
“"It compiles" is not evidence.” · “컴파일된다”는 증거가 아니다.  
3번째 줄의 첫 문장. 본문 인용은 5번째 줄 세 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L3-L5)

### 참고문헌 2

**create-verification-skill**  
“Answer these from the codebase and only ask the user what you cannot observe” · 코드에서 답하고 관찰할 수 없는 것만 사용자에게 물어라.  
13번째 줄. 다음 에이전트는 9번째 줄의 셋째 문장, 인터뷰는 15번째 줄부터 19번째 줄까지, 여섯 절은 27번째 줄부터 32번째 줄까지, 기능 지도는 36번째 줄, 증명과 대역의 한계는 40번째 줄(“초안” 문장과 마지막 두 문장), 유지와 실행 주기는 44번째 줄. [skills/create-verification-skill/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/create-verification-skill/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/create-verification-skill/SKILL.md#L9-L44)

### 참고문헌 3

**create-formal-verification-skill**  
“Formal verification checks every case in a stated scope: every order of steps in a model, every input up to a bound, or every input.” · 형식 검증은 정해 둔 범위의 모든 경우를 확인한다. 모델 안의 모든 단계 순서, 어떤 크기까지의 모든 입력, 또는 모든 입력이다.  
9번째 줄의 둘째 문장. 도구 고르기는 19번째 줄, 실패를 본 검사는 24번째 줄, 발견 다루기는 25번째 줄, 범위는 26번째 줄. [skills/create-formal-verification-skill/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/create-formal-verification-skill/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/create-formal-verification-skill/SKILL.md#L9-L43)

### 참고문헌 4

**blast-radius**  
“Find the one or two facts the whole thing depends on and prove them by running code.” · 전체가 기대는 사실 한두 개를 찾아 코드를 돌려 증명하라.  
17번째 줄의 넷째 문장. 본문 인용은 13번째 줄과 17번째 줄의 둘째 문장, 싸게 갈 수 있는 데까지는 21번째 줄, 다섯 단계는 23번째 줄부터 27번째 줄까지, 여섯 단계는 33번째 줄부터 38번째 줄까지, 돌려줄 것은 42번째 줄부터 46번째 줄까지, unproven은 43번째 줄의 마지막 문장. [skills/blast-radius/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/blast-radius/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/blast-radius/SKILL.md#L9-L50)

### 참고문헌 5

**benchmark-checklist**  
“For a quick ballpark the user asked for, one run is enough.” · 사용자가 대략을 원하면 한 번이면 된다.  
11번째 줄의 첫 문장. 4번·7번 확인과 선택지 문장은 같은 줄의 나머지 문장, 본문 인용은 9번째 줄의 둘째 문장, 돌리기 전은 15번째 줄부터 17번째 줄까지, 일곱 질문은 21번째 줄부터 27번째 줄까지, 보고는 31번째 줄부터 34번째 줄까지, 판단 불가의 조건은 33번째 줄. [skills/benchmark-checklist/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/benchmark-checklist/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/benchmark-checklist/SKILL.md#L9-L34)

### 참고문헌 6

**가이드의 Babysit**  
“The comment triage is skeptical, because humans and bots file real catches and noise in the same list.” · 사람과 봇이 진짜 지적과 잡음을 한 목록에 올리므로 댓글은 의심하며 가린다.  
144번째 줄의 넷째 문장. 요청 예는 141번째 줄과 147번째 줄, 본문 인용은 150번째 줄의 둘째 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L138-L150)

### 참고문헌 7

**Shipping**  
“Land only the contiguous verified run rooted at the bottom.” · 맨 아래부터 이어진 검증 구간만 병합하라.  
6번째 줄의 굵은 제목. 문장 순서는 굵은 제목을 첫 문장으로 센다. 본문 인용은 3번째 줄, 5번째 줄의 마지막 두 문장, 6번째 줄의 넷째 문장, 예외는 6번째 줄의 다섯째·여섯째 문장, 7번째 줄의 둘째 문장, 노이즈 규칙은 7번째 줄의 셋째 문장부터, 8번째 줄의 넷째 문장 일부, 9번째 줄과 10번째 줄의 마지막 문장. [skills/poteto-mode/playbooks/shipping.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/shipping.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/shipping.md#L3-L10)

### 참고문헌 8

**maintain-verification-skill**  
“Never edit product code during a run” · 실행 중에는 제품 코드를 고치지 마라.  
21번째 줄의 둘째 문장 앞부분. 본문 인용은 9번째 줄의 첫 문장, 세 결과는 15번째 줄부터 17번째 줄까지, 모든 기능을 한 번 이상 조작하는 실행 패스는 33번째 줄. [skills/maintain-verification-skill/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/maintain-verification-skill/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/maintain-verification-skill/SKILL.md#L9-L37) 하루 한 번 이상은 가이드 6장 88번째 줄의 첫 문장: [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L88).

### 참고문헌 9

**셋업의 두 검증 제안**  
“An agent that can check its own work keeps going until the check passes.” · 자기 일을 확인할 수 있는 에이전트는 확인이 통과할 때까지 계속 일한다.  
39번째 줄의 둘째 문장. 가장 큰 보상은 같은 줄의 넷째 문장, 테스트와 형식 검증은 41번째 줄의 둘째·셋째 문장, 받아들일 조건(동시성, 재시도, 상태 기계, 파서)은 넷째 문장. [docs/guide/01-setup.md](../01-originals/cursor--pstack/files/pstack/docs/guide/01-setup.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/01-setup.md#L39-L41)

### 참고문헌 10

**maintain-formal-verification-skill**  
“Update from the code, not from the result.” · 결과가 아니라 코드를 보고 고쳐라.  
38번째 줄의 굵은 제목. 본문 인용은 9번째 줄의 셋째 문장, 네 판정은 15번째 줄부터 18번째 줄까지. [skills/maintain-formal-verification-skill/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/maintain-formal-verification-skill/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/maintain-formal-verification-skill/SKILL.md#L9-L44)

### 참고문헌 11

**statechart**  
“Draw how a TLA+ system moves between states or how a Lean 4 proof works, in the operator's words.” · TLA+ 시스템의 상태 이동이나 Lean 4 증명을 운영자의 말로 그려라.  
9번째 줄. Java와 TLC 설치는 23번째 줄의 첫 문장, 본문 인용은 138번째 줄의 마지막 문장. 기획자와 디자이너는 가이드 6장 120번째 줄. [skills/statechart/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/statechart/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/statechart/SKILL.md#L9-L138)

### 참고문헌 12

**Visual parity**  
“Equivalence is verified by image diff, not by eye.” · 같은지는 눈이 아니라 이미지 diff로 검증한다.  
3번째 줄의 마지막 문장. 기준 이미지는 둘째·셋째 문장, 다섯 단계는 5번째 줄부터 9번째 줄까지, 기준 이미지 없이는 주장도 없다는 말은 5번째 줄의 둘째 문장, 멈추고 묻기는 6번째 줄. [skills/poteto-mode/playbooks/visual-parity.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/visual-parity.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/visual-parity.md#L3-L9)

### 참고문헌 13

**Investigation은 PR을 열지 않는다**  
“Investigation requests are read-only.” · Investigation 요청은 읽기만 한다.  
5번째 줄의 첫 문장. 본문 인용 “No PR, no babysit”는 12번째 줄 첫 문장의 앞부분. [skills/poteto-mode/playbooks/investigation.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/investigation.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/investigation.md#L5-L12)

### 참고문헌 14

**Opening a PR**  
“Rebase into small, landable commits.” · 따로 병합할 수 있는 작은 커밋으로 리베이스하라.  
5번째 줄의 둘째 문장. 첫 줄 인용은 3번째 줄, 본문 형식은 7번째 줄의 둘째 문장, 감시 문장은 9번째 줄의 마지막 문장. [skills/poteto-mode/playbooks/opening-a-pr.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/opening-a-pr.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/opening-a-pr.md#L3-L9)

### 참고문헌 15

**Babysit**  
“Do not fall through to CI to look busy.” · 바빠 보이려고 CI로 넘어가지 마라.  
8번째 줄의 넷째 문장. 본문 인용은 3번째 줄, 모드는 5번째 줄, 도구는 6번째 줄, 금지는 7번째 줄, 순서는 8번째 줄, 댓글은 9번째 줄, 병합은 10번째 줄. [skills/poteto-mode/playbooks/babysit.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/babysit.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/babysit.md#L3-L10)

### 참고문헌 16

**배경지식: 테스트의 한계**  
“Program testing can be used to show the presence of bugs, but never to show their absence!” · 프로그램 테스트는 버그가 있음을 보이는 데는 쓸 수 있지만 버그가 없음을 보이지는 못한다.  
Edsger W. Dijkstra, *Notes on Structured Programming* (EWD249), T.H.-Report 70-WSK-03, 2nd ed., April 1970. “On the reliability of mechanisms” 절의 앞부분을 맺는 따름정리(Corollary). 바로 앞에서 곱셈기 하나도 모든 입력을 시험할 수 없다고 논증합니다(“We must conclude that exhaustive testing, even of a single component such as a multiplier, is entirely out of the question.”). [UT Austin EWD 아카이브 전사본](https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD249/EWD249.html) · 2026-12-13 확인.

### 참고문헌 17

**배경지식: 모델 검사**  
“The answer is that we don't.” · (실제 코드가 검증한 설계를 따르는지 어떻게 아느냐는 물음에) 답은, 우리는 모른다는 것이다.  
Chris Newcombe, Tim Rath, Fan Zhang, Bogdan Munteanu, Marc Brooker, Michael Deardeuff, *Use of Formal Methods at Amazon Web Services*, 2014-09-29. TLC가 “exhaustively checks the desired correctness properties across all of the possible execution traces”라는 설명, DynamoDB 사례의 “the shortest error trace exhibiting the bug contained 35 high level steps”와 그 버그가 설계 검토·코드 검토·테스트를 통과했다는 서술, 인용한 답은 “How do we know that the executable code correctly implements the verified design?” 문단. [Leslie Lamport의 TLA+ 사이트에 실린 PDF](https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf) · 2026-12-13 확인.

### 참고문헌 18

**배경지식: 상태 차트**  
“statecharts were intended from the start to be used by real engineers in specifying real systems” · 상태 차트는 처음부터 실제 엔지니어가 실제 시스템을 명세하는 데 쓰도록 만들어졌다.  
David Harel, Amnon Naamad, “The STATEMATE Semantics of Statecharts”, *ACM Transactions on Software Engineering and Methodology* 5(4), October 1996, pp. 293–333. 위 인용은 294쪽 첫 문단, 계층(OR-state)과 직교 구성 요소(AND-state) 설명은 297쪽, 1987년 논문이 상태 차트를 처음 내놓았다는 말은 1절 첫 문장. 1987년 원 논문은 D. Harel, “Statecharts: A visual formalism for complex systems”, *Science of Computer Programming* 8 (1987), 231–274로 이 논문의 참고문헌에 실려 있으며, 원 논문 PDF는 이번에 열지 못했습니다. [UC Berkeley 강의 자료실 사본](https://chess.eecs.berkeley.edu/design/2009/discussion/Pdf/p293-harel.pdf) · 2026-12-13 확인.
