# 9장 · 만들고 다듬기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

만들기 플레이북은 바꾸기 전에 재현, 성공 기준, 동작 고정, 기준값 같은 출발점을 잡고 바꾼 뒤 같은 자리에서 다시 잽니다. 두 forensics는 진단만 돌려줍니다. Bug fix는 “도움이 될지도 모르는” 방어 코드를 가설로 보고 답에 실패하던 출력과 통과하는 출력을 붙이게 합니다. tdd는 값싼 테스트 경로가 있을 때만 씁니다. 다 만든 뒤에는 근거를 댈 수 없는 것을 걷어 냅니다. 주석을 직접 쓰지 않은 Comment Sicko가 다섯 가지 예외에 해당하는 주석만 남기고 나머지는 지웁니다.

## 기억할 원문

원문: “Say what you observed, and let the playbook demand the evidence.”

**공통 규율: 요청에는 본 것을 적습니다.** [[#참고문헌 1|1)]]

재현, 동작 고정, 측정 같은 단계는 플레이북이 채웁니다.

원문: “Belt-and-suspenders that "might help" is a hypothesis, not a fix. It does not ship.”

**Bug fix: 혹시 몰라 덧댄 방어 코드는 가설이라 내보내지 않습니다.** [[#참고문헌 2|2)]]

수정한 코드 한 줄마다 실행 결과로 근거 남기기가 있어야 합니다.

원문: “Unit tests show branch behavior, not bug absence.”

**Bug fix 4단계: 확인은 같은 화면에서 처음 재현을 다시 돌려 합니다.** [[#참고문헌 2|2)]]

답에는 실패하던 출력과 통과하는 출력을 그대로 붙입니다.

원문: “Prefer no new test over a bad test.”

**tdd: 값싼 테스트 경로가 있을 때만 실패하는 테스트를 먼저 쓰고 의도한 이유로 실패하는지 확인합니다.** [[#참고문헌 3|3)]]

넓은 설비, 운영 환경에만 있는 상태, 모호한 재현 절차가 필요하면 새 테스트를 억지로 만들지 않고 가장 가까운 실행 검사로 대신합니다.

원문: “When I am not sure a keep clause applies, the comment dies.”

**Comment Sicko: 예외 다섯 가지 말고는 지웁니다.** [[#참고문헌 4|4)]]

우리 코드의 뜻밖의 동작을 설명하는 주석은 지우고 `MUST KILL`로 코드를 고치게 합니다.

원문: “If you don't have it, ask for the same outcome in plain words: remove narrating comments, unsupported guards, dead compatibility paths, and unrelated edits.”

**/deslop 대신하기: `/deslop`은 pstack에 없습니다.** [[#참고문헌 5|5)]]

커밋 전에 이 네 가지를 말로 요청하면 같은 결과를 얻습니다.

## 만들기 도구가 요구하는 증거

| 도구 | 발동 조건 | 요구하는 증거 | 돌려주는 것 |
| --- | --- | --- | --- |
| Bug fix [[#참고문헌 2|2)]] | 버그를 고칠 때 | 직접 재현, 실행 증거로 좁힌 원인, 같은 화면에서 통과한 재현, 수정보다 먼저 커밋된 실패 | 고장, 근본 원인, 수정, 확인 방법, 실패 뒤 통과 출력 |
| tdd [[#참고문헌 3|3)]] | 요청받았거나 값싼 테스트 경로가 뻔할 때. `/tdd` | 의도한 이유로 실패한 뒤 통과하는 회귀 테스트, 아니면 가장 가까운 실행 검사 | 실패 전 테스트와 실패 내용, 통과 후 실행 |
| Feature [[#참고문헌 6|6)]] | 새 동작을 만들 때 | 코드 전에 정한 성공 기준, 맞는 화면에서 한 확인 | 만든 것, 고른 것과 이유, 처리량 점검, 남은 결정 |
| Refactoring [[#참고문헌 7|7)]] | 동작은 두고 구조만 바꿀 때 | 구조를 옮기기 전의 동작 고정, 실제 결과물로 한 동등성 증명, 줄어든 읽는 부담 | 바뀐 구조, 고정, 동등성 증명, 읽는 부담의 변화, 되돌린 것 |
| Perf issue [[#참고문헌 8|8)]] | 측정된 느림을 한 번 고칠 때 | 기준값 trace와 수정 뒤 trace, benchmark-checklist로 검사한 수치 | 기준값, 수정 뒤 수치, 차이, 결과물 경로 |
| Hillclimb [[#참고문헌 9|9)]] | 지표 하나를 목표치까지 끌어올릴 때 | 고정한 측정 도구, 변경 하나마다 전후 측정, 결정 기록 | 지표와 목표, 변화율, 유지·되돌린 횟수, 기록 경로 |
| Runtime forensics [[#참고문헌 10|10)]] | 실시간 증상의 원인만 알고 싶을 때 | 실행 중에 뜬 프로파일, 계측으로 증명한 작동 방식, 소스 위치 | 진단. 고치지 않는다. |
| Trace forensics [[#참고문헌 11|11)]] | 이미 떠 둔 프로파일이 있을 때 | 소스 위치까지 짚은 결과, 전후 비교가 없으면 “가장 강한 가설” | 진단. 고치지 않는다. |
| typescript-best-practices [[#참고문헌 12|12)]] | .ts나 .tsx 파일을 다룰 때. 직접 입력 | 아래 규칙 16개 | 코드에 적용 |

## 다듬는 도구의 분업

| 도구 | 언제 | 걷어 내는 것 |
| --- | --- | --- |
| `/deslop` [[#참고문헌 13|13)]] | 커밋 전. pstack에 없고 cursor-team-kit에 있다. | 코드의 슬롭. 없으면 말풀이 주석, 근거 없는 방어 코드, 죽은 호환 경로, 상관없는 수정을 빼라고 요청한다. |
| no-comments [[#참고문헌 14|14)]] | 검토 전. `/no-comments the diff` | 주석. 판정은 쓰지 않은 Comment Sicko가 한다. 받아들인 지적은 근본 원인에서 고치고 제약 주석은 검사로 옮기자고 제안한다. 어느 쪽이든 주석은 지운다. |
| unslop [[#참고문헌 15|15)]] | 답변을 포함한 모든 글 | AI 티. 번호가 고정된 아래 규칙 28개. |
| technical-writing [[#참고문헌 16|16)]] | 문서, RFC, README, PR 설명, 커밋 메시지 | 읽기 어려운 구조와 문장. Diátaxis(튜토리얼, 방법 안내, 레퍼런스, 설명)로 갈래를 고르고 문장 규칙 층을 적용한다. |

## 배경지식

- **리팩터링.** Martin Fowler는 관찰할 수 있는 동작은 바꾸지 않고 내부 구조를 바꾸는 일로 정의합니다. [[#참고문헌 17|17)]] 그래서 Refactoring 플레이북은 동작 고정부터 합니다.
- **TDD.** Kent Beck의 TDD는 시나리오 목록을 쓰고 하나씩 실행되는 테스트로 바꿔 통과시키는 일을 되풀이합니다. [[#참고문헌 18|18)]] pstack의 tdd는 이 가운데 실패하는 테스트 먼저만 떼어 값싼 경로가 있는 버그 수정에 씁니다.
- **측정 먼저.** Rob Pike는 병목이 뜻밖의 곳에 생기니 측정하기 전에는 속도를 손보지 말라고 썼습니다. [[#참고문헌 19|19)]] Perf issue의 기준값 trace와 같은 방향입니다.

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다. pstack 원문이 직접 쓰는 말은 Refactoring 플레이북의 characterization test 하나입니다. [[#참고문헌 7|7)]]

## 비용과 한계

- 원문: tdd는 테스트 경로가 불분명하거나 비싸거나 통합 설비에 크게 기대면 건너뛰고, 나쁜 테스트보다 테스트가 없는 편을 고릅니다. [[#참고문헌 3|3)]] Hillclimb은 남은 아이디어가 비용만큼의 가치가 없으면 멈춥니다. [[#참고문헌 9|9)]] no-comments는 제약을 코드로 옮기기 전에 승인을 기다립니다. [[#참고문헌 14|14)]]
- 해석: 운영 환경에서만 가끔 나는 버그는 재현 비용이 큽니다. 장애를 당장 막아야 할 때는 증거 없는 방어 코드를 내보내지 않는다는 규칙이 속도와 부딪칩니다. Comment Sicko의 예외 목록에는 우리 코드의 설계 이유를 적은 주석이 없어서 그 맥락은 커밋 메시지나 PR로 옮기지 않으면 함께 사라집니다.
- 판단 단계에서 물을 것: 재현이 어려운 버그에서 증거 요구는 어디까지가 적당할까요? 지운 주석이 담던 “왜”는 어디에 남겨야 할까요?

### typescript-best-practices 규칙 16개

- Discriminated unions. `kind` 필드로 변형을 나눠 불가능한 상태를 없앤다.
- Branded types. 원시 타입에 표식을 붙여 섞이지 않게 하고 경계에서 한 번 검증한다.
- Constructive modeling. 틀린 값을 만들 수 없도록 자료형을 정한다.
- Simplest total type. 느슨한 타입이 `!`나 형 변환을 강요할 때만 강하게 한다.
- unknown over any. 바깥에서 온 데이터는 `unknown`이다.
- Schemas before guards. 가드를 손으로 쓰기 전에 스키마에서 타입을 끌어낸다.
- No as casts. `as`는 검증한 뒤에만 쓴다.
- Narrowing hierarchy. 판별 필드 switch, `in`, `typeof`, 직접 만든 가드, `as` 순으로 고른다.
- Type guards. 가드는 주장을 실제로 검사한다. 거짓 가드는 `as`보다 나쁘다.
- Exhaustiveness. default에 `never` 검사를 넣어 새 변형을 놓치지 않는다.
- satisfies over as. 타입을 넓히지 않고 값을 검사한다.
- Boundary validation. 들어오는 경계에서 도메인 타입으로 파싱하고 안에서는 믿는다.
- Schema-derived types. 새 인터페이스 대신 `Pick`, `Omit` 등으로 끌어낸다.
- Object args. 인자는 객체로 넘긴다. 뜨거운 경로는 예외.
- Real tests. 돌릴 수 있는 것은 목으로 바꾸지 않는다.
- Structured telemetry. 구조화된 로그를 쓰고 `console.log`는 남기지 않는다.

### unslop 규칙 28개(번호는 원문 그대로)

- 3번. 사실 없는 꼬리 “-ing” 구절 금지.
- 5번. 막연한 출처 금지. 밝히거나 지운다.
- 7번. AI 어휘 금지. additionally, crucial, delve, enhance, foster, landscape, pivotal, showcase, testament, underscore, vibrant.
- 8번. “serves as” 대신 “is”, “has”.
- 9번. “X일 뿐 아니라 Y” 금지.
- 10번. 억지로 셋씩 묶지 않는다.
- 11번. 한 대상에 한 이름.
- 12번. 실제 척도가 아니면 “X부터 Y까지” 금지.
- 13번. 줄표와 그 대용 괄호 금지. 마침표나 쉼표.
- 14번. 쌍점은 목록이나 예시 앞에만.
- 15번. 고유명사마다 굵게 쓰지 않는다.
- 16번. 줄을 되풀이하는 굵은 이름표와 쌍점 금지.
- 17번. 제목은 첫 글자만 대문자.
- 18번. 장식용 이모지 금지.
- 19번. 곧은 따옴표.
- 20번. 챗봇 문구 금지.
- 22번. 칭찬이나 동의로 시작하지 않는다.
- 23번. 군말을 뺀다.
- 24번. 얼버무림은 “may” 하나까지.
- 25번. 뻔한 결론 대신 구체적인 사실.
- 26번. 추상 은유 명사 대신 구체적인 말.
- 27번. 느낌 대신 하는 일과 수치. 어느 문서에나 들어갈 문장은 지운다.
- 28번. 한 문장에 한 생각.
- 29번. 능동태.
- 30번. 부사 대신 강한 동사나 수치.
- 31번. 평범한 말. “leverage” 대신 “use”.
- 32번. 글자 그대로의 표현이 있으면 비유 금지.
- 33번. 온전한 문장. 화살표와 약어는 풀어 쓴다.

[수업](../lessons/0011-pstack-build-and-clean.html) · [수업 질문](../lessons/0011-pstack-build-and-clean.html#recall) · [HTML 복습 노트](../reference/0011-pstack-build-and-clean.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**공통 규율과 요청 예**  
“Say what you observed, and let the playbook demand the evidence.” · 관찰한 것을 말하고 증거 요구는 플레이북에 맡겨라.  
3번째 줄의 첫째·둘째 문장. 요청 예 10번째 줄부터 28번째 줄까지. [docs/guide/05-build-and-clean.md](../01-originals/cursor--pstack/files/pstack/docs/guide/05-build-and-clean.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/05-build-and-clean.md#L3-L31)

### 참고문헌 2

**Bug fix 플레이북**  
“The smallest change the evidence justifies ships, nothing more.” · 증거가 정당화하는 가장 작은 변경만 내보낸다.  
5번째 줄의 마지막 문장. 단계 7번째 줄부터 13번째 줄까지, 답변 형식 15번째 줄. [skills/poteto-mode/playbooks/bug-fix.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/bug-fix.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/bug-fix.md#L3-L15)

### 참고문헌 3

**tdd**  
“Confirm it fails for the intended reason.” · 의도한 이유로 실패하는지 확인하라.  
18번째 줄의 둘째 문장. 발동 조건 3번째 줄, 순서 15번째 줄부터 20번째 줄까지, 나쁜 테스트 26번째 줄, 지킬 선 30번째 줄부터 34번째 줄까지. [skills/tdd/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/tdd/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/tdd/SKILL.md#L1-L42)

### 참고문헌 4

**Comment Sicko 정의**  
“I never write application code.” · 애플리케이션 코드는 절대 쓰지 않는다.  
30번째 줄의 마지막 문장. 예외 16번째 줄부터 20번째 줄까지, 끈 22번째 줄, 자백 28번째 줄. [agents/comment-sicko.md](../01-originals/cursor--pstack/files/pstack/agents/comment-sicko.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/agents/comment-sicko.md#L12-L32)

### 참고문헌 5

**/deslop 대신하기와 분업**  
“cleanup is not optional polish.” · 정리는 선택 사항인 마무리가 아니다.  
81번째 줄 첫 문장의 쌍점 뒤. 대신하는 요청은 59번째 줄 넷째 문장, 분업은 79번째 줄. [docs/guide/05-build-and-clean.md](../01-originals/cursor--pstack/files/pstack/docs/guide/05-build-and-clean.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/05-build-and-clean.md#L59-L81)

### 참고문헌 6

**Feature 플레이북**  
“and success criteria” · 그리고 성공 기준.  
12번째 줄 첫 문장의 끝. 단계는 5번째 줄부터 17번째 줄까지, 5단계 인용 13번째 줄, 답변 형식 21번째 줄. [skills/poteto-mode/playbooks/feature.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/feature.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/feature.md#L5-L21)

### 참고문헌 7

**Refactoring 플레이북**  
“Type check and lint are not a pin.” · 타입 검사와 린트는 동작 고정이 아니다.  
7번째 줄의 마지막 문장. characterization test는 같은 줄 둘째 문장. 발동 조건 3번째·5번째 줄, 단계 7번째 줄부터 14번째 줄까지, 답변 형식 16번째 줄. [skills/poteto-mode/playbooks/refactoring.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/refactoring.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/refactoring.md#L1-L16)

### 참고문헌 8

**Perf issue 플레이북**  
“Tie every fix to a measurement, don't read source instead of measuring.” · 모든 수정을 측정값에 묶고 측정 대신 소스를 읽지 마라.  
3번째 줄의 셋째 문장. 단계 5번째 줄부터 21번째 줄까지, 답변 형식 25번째 줄. [skills/poteto-mode/playbooks/perf-issue.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/perf-issue.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/perf-issue.md#L3-L25)

### 참고문헌 9

**Hillclimb 플레이북**  
“one change, one measurement, keep or revert.” · 변경 하나, 측정 하나, 유지 아니면 되돌리기.  
5번째 줄 첫 문장의 쌍점 뒤. 단계 7번째 줄부터 19번째 줄까지(멈추는 조건 18번째 줄), 답변 형식 21번째 줄. [skills/poteto-mode/playbooks/hillclimb.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/hillclimb.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/hillclimb.md#L3-L21)

### 참고문헌 10

**Runtime forensics 플레이북**  
“The deliverable is a cited diagnosis, not a fix.” · 결과물은 수정이 아니라 근거를 댄 진단이다.  
3번째 줄의 셋째 문장. 단계 5번째 줄부터 9번째 줄까지, 답변 형식 11번째 줄. [skills/poteto-mode/playbooks/runtime-forensics.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/runtime-forensics.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/runtime-forensics.md#L3-L11)

### 참고문헌 11

**Trace forensics 플레이북**  
“A frame with no source mapping is not yet a diagnosis.” · 소스 위치가 없는 프레임은 아직 진단이 아니다.  
10번째 줄의 셋째 문장. 조건 5번째 줄, 단계 7번째 줄부터 12번째 줄까지, 답변 형식 14번째 줄. [skills/poteto-mode/playbooks/trace-forensics.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/trace-forensics.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/trace-forensics.md#L3-L14)

### 참고문헌 12

**typescript-best-practices**  
“Use when reading or editing any .ts or .tsx file.” · .ts나 .tsx 파일을 읽거나 고칠 때 써라.  
3번째 줄. 규칙 14번째 줄부터 29번째 줄까지. [skills/typescript-best-practices/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/typescript-best-practices/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/typescript-best-practices/SKILL.md#L1-L31)

### 참고문헌 13

**/deslop은 pstack에 없다**  
“not shipped here” · 여기 들어 있지 않은 것.  
259번째 줄의 절 제목. cursor-team-kit에 있다는 문장은 263번째 줄. [README.md](../01-originals/cursor--pstack/files/pstack/README.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md#L259-L263)

### 참고문헌 14

**no-comments**  
“Defer to Comment Sicko's fresh perspective.” · Comment Sicko의 새 시각에 따르라.  
11번째 줄. 단계 19번째 줄부터 24번째 줄까지(제약 주석과 승인 23번째 줄). [skills/no-comments/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/no-comments/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/no-comments/SKILL.md#L9-L24)

### 참고문헌 15

**unslop**  
“Preserve meaning and match the intended tone.” · 뜻을 지키고 의도한 어조에 맞춰라.  
9번째 줄의 셋째 문장. 규칙 13번째 줄부터 40번째 줄까지. [skills/unslop/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/unslop/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/unslop/SKILL.md#L9-L40)

### 참고문헌 16

**technical-writing**  
“One document, one mode. Don't mix modes. Split and link instead.” · 문서 하나에 갈래 하나. 섞지 말고 나눠 링크하라.  
25번째 줄. 목표 9번째 줄, 네 갈래 27번째 줄부터 30번째 줄까지. [skills/technical-writing/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/technical-writing/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/technical-writing/SKILL.md#L1-L70)

### 참고문헌 17

**배경지식: 리팩터링의 정의**  
“without changing its observable behavior” · 관찰할 수 있는 동작을 바꾸지 않고.  
Martin Fowler, “Definition Of Refactoring”, 2004-09-01. 2026-12-13 확인. [martinfowler.com/bliki/DefinitionOfRefactoring.html](https://martinfowler.com/bliki/DefinitionOfRefactoring.html)

### 참고문헌 18

**배경지식: Canon TDD**  
“Turn exactly one item on the list into an actual, concrete, runnable test” · 목록의 항목 하나를 실제로 돌아가는 구체적인 테스트로 바꿔라.  
Kent Beck, “Canon TDD”, 2023-12-11. 다섯 단계 가운데 둘째. 2026-12-13 확인. [newsletter.kentbeck.com/p/canon-tdd](https://newsletter.kentbeck.com/p/canon-tdd)

### 참고문헌 19

**배경지식: 측정 먼저**  
“Measure. Don't tune for speed until you've measured” · 측정하라. 측정하기 전에는 속도를 손보지 마라.  
Rob Pike, “Notes on Programming in C”, 1989-02-21. Complexity 절의 Rule 2 첫머리. Linköping 대학 Lysator에 보관된 사본. 2026-12-13 확인. [www.lysator.liu.se/c/pikestyle.html](https://www.lysator.liu.se/c/pikestyle.html)
