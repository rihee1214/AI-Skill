# 10장 · 증명하고 내보내기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

검증은 대개 사람을 기다리는 가장 느린 단계여서 pstack은 에이전트가 스스로 증명하게 하는 도구를 둡니다. 첫 요청에 끝의 조건을 적고 변경에 맞는 확인과 증거물을 받습니다. create-verification-skill은 저장소를 인터뷰해 앱을 띄우고 조작하고 증거를 남기는 검증 스킬과 기능 지도를 만들고 한 번 돌려 본 뒤 넘깁니다. 아무도 조작하지 않는 길에는 정해 둔 범위의 모든 경우를 따지는 형식 검증을 쓰고 실패를 본 적 없는 검사는 믿지 않습니다. blast-radius는 안전의 근거 하나를 다섯 단계로 증명하고 benchmark-checklist는 수치를 일곱 질문으로 따집니다. Opening a PR은 증거를 1분짜리 본문에 싣습니다. Babysit은 병합 직전에서 멈추고 Shipping은 코드를 쓰지 않은 에이전트의 판정을 받은 PR만 아래부터 병합합니다. 병합 여부, 위험한 일, 명세, 제품 코드는 사람에게 남습니다.

## 기억할 원문

원문: “Make the agent able to do it, and you stop being the bottleneck.”

**검증은 대개 사람을 기다리는 가장 느린 단계입니다.** [[#참고문헌 1|1)]]

에이전트가 검증하게 하면 사람이 병목에서 빠집니다. 건너뛰면 에이전트를 늘려도 확인 안 된 일만 쌓입니다.

원문: “A generated skill that was never executed is a draft, not a deliverable.”

**create-verification-skill은 만든 검증 스킬을 넘기기 전에 한 번 끝까지 돌립니다.** [[#참고문헌 2|2)]]

저장소를 인터뷰해 Launch, Doctor, Drive, Evidence, Cleanup, Helpers 절과 기능 지도를 씁니다.

원문: “Tests check the cases someone thought to write.”

**형식 검증은 핵심 속성 하나를 정해 둔 범위의 모든 경우에서 확인합니다.** [[#참고문헌 3|3)]]

실패하는 것을 본 적 없는 검사는 아무것도 증명하지 않습니다.

원문: “You said so. Worthless on its own.”

**blast-radius는 말로만 한 확신을 가장 낮은 1단계로 둡니다.** [[#참고문헌 4|4)]]

안전의 근거가 되는 사실 하나를 줄 가리키기, 나쁜 경우 따라가기, 실행, 앱에서 재현 쪽으로 갈 수 있는 데까지 내립니다.

원문: “It never merges, even with everything green, because merging is a different decision.”

**Babysit은 충돌, 스레드, CI 순서로 병합 직전까지 가고 멈춥니다.** [[#참고문헌 5|5)]]

충돌은 풀지 않고 보고하며 주인의 승인은 기다립니다.

원문: “Green CI and an approving bot review are not verdicts, because neither runs the change as a user would.”

**Shipping은 코드를 쓰지 않은 에이전트의 판정만 인정하고 맨 아래부터 이어진 검증 구간만 병합합니다.** [[#참고문헌 6|6)]]

검증된 PR도 아래에 검증 안 된 PR이 있으면 기다립니다.

## 도구 한눈에

| 도구 | 언제 | 하는 일 | 멈추는 곳·사람 몫 |
| --- | --- | --- | --- |
| create-verification-skill | 앱을 스크립트로 조작할 방법이 없을 때 | 저장소를 인터뷰해 검증 스킬과 기능 지도를 만들고 한 번 끝까지 증명한다. | 코드로 알 수 없는 것만 사용자에게 묻는다. |
| maintain-verification-skill | 앱이 바뀌어 기능 지도가 낡았을 때 | 소스를 읽고 모든 기능을 실제로 조작한다. clean, changed, blocked 가운데 하나. | 제품 코드는 고치지 않고 망가진 앱은 보고한다. |
| create-formal-verification-skill | 동시성, 재시도, 상태 기계, 파서처럼 버그가 비쌀 때 | 약속 하나를 맞는 도구로 모든 경우에서 확인하고 망가진 코드에서 실패를 보인다. | 요청 없이는 제품 코드를 고치지 않는다. |
| maintain-formal-verification-skill | 검증된 코드가 검사 없이 바뀐 뒤 | 결과가 아니라 코드를 보고 모델을 고친다. in sync, updated, bug, blocked. | 속성을 약하게 바꿔 통과시키지 않는다. |
| statechart | 기획자나 디자이너에게 반례를 보여야 할 때 | TLA+ 모델이나 Lean 4 증명을 Mermaid 그림으로 그리고 실제 코드에서 재현한다. | 재현되지 않으면 모델을 틀린 것으로 본다. |
| blast-radius | 다 믿기지 않는 작은 diff | grep에 안 보이는 깨짐을 찾고 안전의 근거 하나를 다섯 단계로 증명한다. | 증명 못 하면 unproven이라고 쓴다. |
| benchmark-checklist | 성능 수치를 보고하거나 근거로 삼기 전 | 일곱 질문(왜 두 배가 아닌가, 튜닝, 한계, 오류, 재현, 의미, 일어났나)에 실행 증거로 답한다. | 리미터를 못 대면 판단 불가. |
| Visual parity | 두 구현의 화면을 픽셀까지 맞출 때 | 기준 이미지를 먼저 만들고 이미지 diff가 0이 될 때까지 부품마다 옮긴다. | 기준 이미지가 틀려 보이면 멈추고 묻는다. |
| Opening a PR | 코드를 바꾸는 플레이북의 끝 | 작은 커밋, 40줄 미만 본문(Why, What changed, Scope, Tradeoffs, Blast Radius, Verification). | PR을 열어도 Babysit은 시작되지 않는다. |
| Babysit | 열린 PR을 병합 직전까지 끌고 갈 때 | drive, threads-only, check 모드. 충돌, 스레드, CI 순서. | 리베이스·force-push 금지, 결제·데이터·인증·보안은 사람에게, 병합하지 않는다. |
| Shipping | 사람이 land the stack이라고 할 때 | PR마다 따로 검증하고 아래부터 이어진 검증 구간만 하나씩 병합한다. | 천장에서 멈추고 더 가려면 새 판정을 받는다. |

[수업](../lessons/0012-pstack-prove-and-ship.html) · [수업 질문](../lessons/0012-pstack-prove-and-ship.html#recall) · [HTML 복습 노트](../reference/0012-pstack-prove-and-ship.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**검증은 가장 느린 단계**  
“"It compiles" is not evidence.” · “컴파일된다”는 증거가 아니다.  
3번째 줄의 첫 문장. 본문 인용은 5번째 줄 세 문장. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L3-L5)

### 참고문헌 2

**create-verification-skill**  
“Answer these from the codebase and only ask the user what you cannot observe” · 코드에서 답하고 관찰할 수 없는 것만 사용자에게 물어라.  
13번째 줄. 다음 에이전트는 9번째 줄의 셋째 문장, 인터뷰는 15번째 줄부터 19번째 줄까지, 여섯 절은 27번째 줄부터 32번째 줄까지, 기능 지도는 36번째 줄, 증명은 40번째 줄, 유지는 44번째 줄. [skills/create-verification-skill/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/create-verification-skill/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/create-verification-skill/SKILL.md#L9-L44)

### 참고문헌 3

**셋업의 두 검증 제안**  
“An agent that can check its own work keeps going until the check passes.” · 자기 일을 확인할 수 있는 에이전트는 확인이 통과할 때까지 계속 일한다.  
39번째 줄의 둘째 문장. 가장 큰 보상은 같은 줄의 넷째 문장, 테스트와 형식 검증은 41번째 줄의 둘째·셋째 문장, 받아들일 조건은 넷째 문장. [docs/guide/01-setup.md](../01-originals/cursor--pstack/files/pstack/docs/guide/01-setup.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/01-setup.md#L39-L41)

### 참고문헌 4

**blast-radius**  
“Find the one or two facts the whole thing depends on and prove them by running code.” · 전체가 기대는 사실 한두 개를 찾아 코드를 돌려 증명하라.  
17번째 줄의 넷째 문장. 본문 인용은 13번째 줄과 17번째 줄의 둘째 문장, 다섯 단계는 23번째 줄부터 27번째 줄까지, 여섯 단계는 33번째 줄부터 38번째 줄까지, 돌려줄 것은 42번째 줄부터 46번째 줄까지. [skills/blast-radius/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/blast-radius/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/blast-radius/SKILL.md#L9-L50)

### 참고문헌 5

**가이드의 Babysit**  
“The comment triage is skeptical, because humans and bots file real catches and noise in the same list.” · 사람과 봇이 진짜 지적과 잡음을 한 목록에 올리므로 댓글은 의심하며 가린다.  
144번째 줄의 넷째 문장. 요청 예는 141번째 줄과 147번째 줄, 본문 인용은 150번째 줄. [docs/guide/06-verify-and-ship.md](../01-originals/cursor--pstack/files/pstack/docs/guide/06-verify-and-ship.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/06-verify-and-ship.md#L138-L150)

### 참고문헌 6

**Shipping**  
“Land only the contiguous verified run rooted at the bottom.” · 맨 아래부터 이어진 검증 구간만 병합하라.  
6번째 줄의 제목. 본문 인용은 3번째 줄, 5번째 줄의 마지막 두 문장, 6번째 줄의 셋째 문장, 7번째 줄의 둘째 문장, 8번째 줄의 넷째 문장 일부, 9번째 줄과 10번째 줄의 마지막 문장. [skills/poteto-mode/playbooks/shipping.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/shipping.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/shipping.md#L3-L10)

### 참고문헌 7

**benchmark-checklist**  
“For a quick ballpark the user asked for, one run is enough.” · 사용자가 대략을 원하면 한 번이면 된다.  
11번째 줄의 첫 문장. 본문 인용은 9번째 줄의 둘째 문장, 돌리기 전은 15번째 줄부터 17번째 줄까지, 일곱 질문은 21번째 줄부터 27번째 줄까지, 보고는 31번째 줄부터 34번째 줄까지. [skills/benchmark-checklist/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/benchmark-checklist/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/benchmark-checklist/SKILL.md#L9-L34)

### 참고문헌 8

**Babysit**  
“Do not fall through to CI to look busy.” · 바빠 보이려고 CI로 넘어가지 마라.  
8번째 줄의 넷째 문장. 본문 인용은 3번째 줄, 모드는 5번째 줄, 도구는 6번째 줄, 금지는 7번째 줄, 순서는 8번째 줄, 댓글은 9번째 줄, 병합은 10번째 줄. [skills/poteto-mode/playbooks/babysit.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/babysit.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/babysit.md#L3-L10)

### 참고문헌 9

**Visual parity**  
“Equivalence is verified by image diff, not by eye.” · 같은지는 눈이 아니라 이미지 diff로 검증한다.  
3번째 줄의 마지막 문장. 기준 이미지는 둘째·셋째 문장, 다섯 단계는 5번째 줄부터 9번째 줄까지, 멈추고 묻기는 6번째 줄. [skills/poteto-mode/playbooks/visual-parity.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/visual-parity.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/visual-parity.md#L3-L9)
