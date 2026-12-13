# 3장 · 상태와 검사, 호환성을 어디에 둘 것인가

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

구조 묶음의 여섯 원칙은 상태와 검사, 호환성이 어디에 놓일지를 정합니다. model-the-domain은 상태와 규칙을 흩어진 조건문이 아니라 상태 기계나 판별 유니온 같은 구조에 담게 합니다. 분기나 잘못된 상태를 지우지 못하는 구조는 들이지 않습니다. boundary-discipline은 검사와 오류 처리를 데이터가 들어오는 경계에 모으고 안쪽에서는 타입을 믿게 합니다. type-system-discipline은 그 믿음을 컴파일러가 지키도록 불가능한 상태와 뒤바뀐 원시 값을 타입으로 막게 합니다. make-operations-idempotent는 지금 상태와 목표의 차이만 적용해 몇 번을 실행해도 같은 결과가 나오게 합니다. migrate-callers-then-delete-legacy-apis는 세 조건(옛 방식에 의존하는 외부 사용자가 없다, 한꺼번에 호환성이 깨져도 감당할 수 있다, 새 API가 단순화나 리팩터링의 일부다)을 모두 충족할 때만 호출자를 새 API로 옮기고 같은 작업에서 옛 API를 지우게 합니다. separate-before-serializing-shared-state는 여러 작업이 같은 곳에 쓰려 할 때 잠금보다 먼저 각자 따로 쓰게 나눕니다.

## 기억할 원문

원문: “The sign that you skipped this: a feature that grows an if/else chain by one more branch, or a second boolean that must stay in sync with the first.”

**model-the-domain: 상태와 규칙은 조건문이 아니라 상태 기계, 판별 유니온, 레지스트리 같은 구조에 담습니다.** [[#참고문헌 1|1)]]

기능 하나가 if/else 사슬에 가지를 하나 더 붙이거나 서로 맞춰 둬야 하는 불리언 둘이 보이면 이 원칙을 건너뛴 것입니다. 분기나 잘못된 상태를 지우지 못하는 구조는 들이지 않습니다.

원문: “Inside, trust the types: no re-validation and no redundant nil checks.”

**boundary-discipline: 검사와 오류 처리는 데이터가 시스템 경계를 넘는 곳에서 한 번 합니다.** [[#참고문헌 2|2)]]

시험은 둘입니다. 지금 경계를 넘는 데이터인가, 껍데기가 부르기만 하는 순수 함수로 뗄 수 있는가.

원문: “Make the compiler reject impossible states, mismatched primitives, and unhandled variants.”

**type-system-discipline: 경계에서 파싱한 결과를 컴파일러가 지키게 합니다.** [[#참고문헌 3|3)]]

의미 있는 원시 값에는 브랜드 타입을 줍니다. 바깥 데이터는 파싱 전까지 타입이 없다고 보고 타입은 스키마에서 끌어냅니다.

원문: “Read the current state, compare it to the goal, and apply only the difference.”

**make-operations-idempotent: 앞선 실행이 하려던 일이 아니라 지금 있는 상태에서 다음 단계를 정합니다.** [[#참고문헌 4|4)]]

임시 경로에 쓰고 이름을 바꿉니다. 두 번 돌리면 어떻게 되는지가 시험입니다.

원문: “Migrate callers and delete the old API in the same wave instead of preserving compatibility layers.”

**migrate-callers-then-delete-legacy-apis: 적용 조건 세 줄이 모두 맞을 때만 호출자를 옮기고 옛 API를 같은 변경 묶음에서 지웁니다.** [[#참고문헌 5|5)]]

원문 조건은 “No external users depend on backward compatibility”, “The project can absorb coordinated breaking changes”, “The new API is part of a simplification or refactor initiative”입니다. 기존 방식에 의존하는 외부 사용자가 없고 프로젝트가 여러 곳에서 호환성이 깨지는 변경을 한꺼번에 감당할 수 있으며 새 API가 단순화나 리팩터링의 일부여야 합니다. “저장소 안에서만 쓴다”는 첫째 조건의 근거일 뿐이니 나머지 둘도 확인합니다.

원문: “Two workers writing their own field into one `state.json` is still shared mutation.”

**separate-before-serializing-shared-state: 작업마다 자기 파일, 키, 브랜치를 주고 읽는 곳에서 합칩니다.** [[#참고문헌 6|6)]]

차례 정하기는 진짜 불변식일 때만 잠금 같은 구조로 합니다. 지시문은 동시성 제어가 아닙니다.

## 여섯 원칙 한눈에

| 원칙 | 발동 조건 | 무엇을 어디에 | 확인하는 법 |
| --- | --- | --- | --- |
| model-the-domain | 상태를 다루는 로직, 많은 분기, 여러 파일에 되풀이되는 모양 가정 | 상태와 규칙을 구조 하나에 | 둘째 불리언이나 늘어나는 if/else 사슬이 없는가 |
| boundary-discipline | 검증, 오류 처리, 프레임워크 어댑터 연결 | 검사를 경계에, 업무 로직을 순수 함수에 | 지금 경계를 넘는 데이터인가 |
| type-system-discipline | 타입이나 함수 시그니처 설계, 정적 타입 언어 | 검사 결과를 타입에 | 컴파일러가 불가능한 상태와 뒤바뀐 값을 막는가 |
| make-operations-idempotent | 크래시와 재시도 속에서 도는 명령, 단계, 반복 처리 | 다음 단계를 지금 상태에서 | 두 번 돌리면, 모든 지점에서 죽었다면 어떻게 되는가 |
| migrate-callers-then-delete-legacy-apis | 옛 호출자가 있는데 새 내부 API를 들일 때. 단 세 적용 조건을 모두 확인 | 호출부를 수정하면서 옛 API도 함께 삭제 | 호환성 계층이 남아 있거나 기존 코드와 새 코드가 같은 일을 하고 있지는 않은가 |
| separate-before-serializing-shared-state | 동시에 도는 작업들이 같은 파일, 브랜치, 키, 객체에 쓸 때 | 쓰는 곳을 작업마다 따로 | “잠금이 필요하다” 전에 나눌 수 있는지 봤는가 |

발동 조건은 poteto-mode 원칙 목록에서 옮겼습니다. [[#참고문헌 9|9)]] “무엇을 어디에”와 “확인하는 법”은 이 노트가 원칙 파일을 요약해 쓴 열입니다.

## typescript-best-practices 규칙 표

type-system-discipline을 TypeScript 문법으로 옮긴 스킬입니다. 첫 줄에서 이 원칙을 먼저 적용하라고 합니다. 규칙 16행과 예제 안내 한 줄의 뜻은 아래와 같습니다. [[#참고문헌 7|7)]]

| 규칙 | 뜻 |
| --- | --- |
| Discriminated unions | 여러 경우는 `kind` 이름표로 나눠 불가능한 상태를 표현할 수 없게 한다. 선택 필드를 잔뜩 둔 객체는 쓰지 않는다. |
| Branded types | 원시 값에 이름표를 붙여 섞이지 않게 하고 경계에서 한 번 검사한다. 이름표는 실제로 검사하는 타입 가드로만 붙이고 `as`로 붙이지 않는다. |
| Constructive modeling | 잘못된 값을 만들 수 없도록 자료형을 정한다. 비어 있지 않은 배열은 `[T, ...T[]]`, 짝수 길이는 `[T, T][]`, 기간은 시작과 길이로 나타낸다. |
| Simplest total type | 모든 연산이 문제없이 돌아가는 동안은 `T[]`를 유지한다. 느슨한 타입 때문에 `!`나 강제 변환, “일어날 리 없음” 오류가 필요한 곳에서만 강화한다. |
| `unknown` over `any` | 바깥 데이터는 `unknown`으로 받는다. |
| Schemas before guards | 속성을 하나씩 검사하는 가드를 손으로 쓰기 전에 저장소에 있는 스키마 도구를 쓰고 타입은 스키마에서 끌어낸다. |
| No `as` casts | `as`로 타입을 우기면 실행 중에 터질 수 있다. 검사한 뒤에만 쓴다. |
| Narrowing hierarchy | 타입을 좁히는 방법의 우선순위. 이름표로 가르기, `in`, `typeof`·`instanceof`, 직접 쓴 타입 가드, `as` 순이다. |
| Type guards | 타입 가드는 주장한 것을 실제로 검사해야 한다. 거짓말하는 가드는 `as`보다 나쁘다. 이름은 `isX`나 `hasX`로 짓는다. |
| Exhaustiveness | switch의 default 자리에 `never` 타입 변수를 두어 새 경우가 생기면 컴파일러가 오류를 내게 한다. |
| `satisfies` over `as` | 값의 모양을 검사하되 구체적인 리터럴 타입은 넓히지 않는다. |
| Boundary validation | 데이터가 들어오는 곳에서 이름 있는 도메인 타입으로 파싱하고 안에서는 타입을 믿는다. boundary-discipline을 보라고 한다. |
| Schema-derived types | 새 인터페이스를 선언하기 전에 `Pick`, `Omit`, `Parameters`, `ReturnType`, `Awaited`, `typeof`로 기존 타입에서 끌어낸다. |
| Object args | 인자는 순서 대신 객체로 넘겨 이름이 뜻을 말하게 한다. 매우 자주 도는 코드에서는 예외다. |
| Real tests | 돌릴 수 있는 것은 가짜로 대신하지 말고 실제로 돌려 시험한다. 로컬에서 돌릴 수 없는 것만 가짜로 대신한다. |
| Structured telemetry | 디버깅에 쓸 기록은 구조화된 로거로 남긴다. 내보내는 코드에 `console.log`를 두지 않는다. |
| Examples | 표 아래 줄. 규칙마다 코드 예는 `references/patterns.md`에 있다. |

## 원칙끼리 만나는 곳

- **원문에 있음.** boundary-discipline과 type-system-discipline은 둘 다 바깥 데이터를 경계에서 파싱하라고 한다. typescript-best-practices의 경계 검증 행은 boundary-discipline을 가리킨다. [[#참고문헌 7|7)]]
- **원문에 있음.** 리팩터링 플레이북은 2단계에서 model-the-domain으로 빠진 구조를 찾고 5단계에서 호출자를 옮기며 옛 API를 같은 작업에서 지운다. [[#참고문헌 8|8)]]
- **해석.** 타입을 어디까지 강화할지는 원칙 파일이 정하지 않는다. typescript-best-practices의 “가장 단순한 전체 타입” 규칙이 model-the-domain의 “억지로 하지 마라”와 같은 제동 장치 구실을 한다.

## 배경지식

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다. pstack 원문은 아래 자료를 언급하지 않습니다.

- **Parse, don’t validate.** Alexis King(2019)은 검증과 파싱의 차이를 정보를 남기느냐로 설명하고, 파싱은 되도록 시스템 경계에서 하라고 한다. 검사가 처리 코드 곳곳에 흩어진 모양은 “샷건 파싱”이다. boundary-discipline과 type-system-discipline에 닿는다. [[#참고문헌 10|10)]]
- **멱등성과 재시도.** RFC 9110은 같은 요청을 여러 번 보낸 효과가 한 번과 같으면 멱등하다고 정의하고, 그래서 연결이 끊겨도 다시 보낼 수 있다고 한다. [[#참고문헌 11|11)]] Stripe는 멱등성 키로 다시 보낸 요청이 객체를 두 번 만들지 않게 한다. [[#참고문헌 12|12)]] make-operations-idempotent는 요청을 기억하는 대신 지금 상태를 읽어 같은 목표에 이른다.

## 비용과 한계

- **원문.** model-the-domain은 모양이 분명하고 한곳에 있고 커질 것 같지 않으면 평범한 코드를 두라고 스스로 제동을 건다. [[#참고문헌 1|1)]]
- **원문.** migrate-callers-then-delete-legacy-apis는 세 조건이 맞을 때만 적용된다. [[#참고문헌 5|5)]] **해석.** 호출자가 다른 팀 저장소에 있거나 배포 시점이 다른 서비스라 한 번에 옮길 수 없을 때 어떻게 할지는 원문에 없다.
- **해석.** 상태 기계는 상태가 둘뿐인 곳에서는 읽을 것만 늘릴 수 있다. 타입을 어디까지 강화할지도 원칙 파일이 정하지 않는다.

[수업](../lessons/0005-pstack-where-state-lives.html) · [수업 질문](../lessons/0005-pstack-where-state-lives.html#recall) · [HTML 복습 노트](../reference/0005-pstack-where-state-lives.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**model-the-domain 전문**  
“Apply when writing stateful logic, or when code branches a lot or repeats a shape assumption across files.” · 상태를 다루는 로직을 쓸 때, 코드가 많이 갈라지거나 같은 모양 가정을 여러 파일에서 되풀이할 때 적용하라. (3번째 줄 설명)  
본문은 9번째 줄부터 15번째 줄까지. [skills/principle-model-the-domain/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-model-the-domain/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-model-the-domain/SKILL.md#L1-L15)

### 참고문헌 2

**boundary-discipline 전문**  
“Business logic lives in pure functions with no framework dependencies. The shell that calls them is thin.” · 업무 로직은 프레임워크에 기대지 않는 순수 함수에 둔다. 그 함수를 부르는 껍데기는 얇다. (9번째 줄의 넷째·다섯째 문장)  
본문 인용은 9번째 줄의 첫째·둘째 문장, 시험은 11번째 줄. [skills/principle-boundary-discipline/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-boundary-discipline/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-boundary-discipline/SKILL.md#L1-L11)

### 참고문헌 3

**type-system-discipline 전문**  
“Make illegal states unrepresentable, brand semantic primitives, parse external data at boundaries, exhaust variants, derive from authoritative schemas.” · 허용되지 않는 상태를 표현할 수 없게 하고 원시 값에 이름표를 붙이고 바깥 데이터는 경계에서 파싱하고 모든 경우를 처리하고 스키마에서 끌어내라. (3번째 줄 설명의 둘째 문장)  
본문 인용은 9번째 줄, 규칙은 11번째 줄부터 13번째 줄까지, TypeScript 안내는 15번째 줄. [skills/principle-type-system-discipline/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-type-system-discipline/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-type-system-discipline/SKILL.md#L1-L15)

### 참고문헌 4

**make-operations-idempotent 전문**  
“Converge to the same end state regardless of partial prior runs.” · 앞선 실행이 어디까지 했든 같은 최종 상태로 모여라. (3번째 줄 설명의 둘째 문장)  
본문은 9번째 줄부터 15번째 줄까지. [skills/principle-make-operations-idempotent/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-make-operations-idempotent/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-make-operations-idempotent/SKILL.md#L1-L15)

### 참고문헌 5

**migrate-callers-then-delete-legacy-apis 전문**  
“Apply when introducing a new internal API while old callers still exist.” · 옛 호출자가 아직 있는데 새 내부 API를 들일 때 적용하라. (3번째 줄 설명의 첫 문장, 본문 인용은 둘째 문장)  
본문은 9번째 줄과 적용 조건인 12번째 줄부터 14번째 줄까지가 전부다. [skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md#L1-L14)

### 참고문헌 6

**separate-before-serializing-shared-state 전문**  
“Apply when concurrent actors might write to the same file, branch, key, or state object.” · 동시에 움직이는 작업들이 같은 파일, 브랜치, 키, 상태 객체에 쓸 수 있을 때 적용하라. (3번째 줄 설명의 첫 문장)  
본문은 9번째 줄과 11번째 줄. [skills/principle-separate-before-serializing-shared-state/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md#L1-L11)

### 참고문헌 7

**typescript-best-practices 규칙 표**  
“Parse where data crosses in, into a named domain type.” · 데이터가 들어오는 곳에서 이름 있는 도메인 타입으로 파싱하라. (25번째 줄 경계 검증 행의 첫 문장)  
원칙을 먼저 적용하라는 안내는 10번째 줄, 규칙 표는 12번째 줄부터 29번째 줄까지. [skills/typescript-best-practices/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/typescript-best-practices/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/typescript-best-practices/SKILL.md#L10-L31)

### 참고문헌 8

**리팩터링 플레이북의 두 단계**  
“The reshape must delete branches or invalid states, not add indirection.” · 모양을 바꾸면 분기나 잘못된 상태가 지워져야 하며 간접 참조를 더하면 안 된다. (8번째 줄 2단계의 셋째 문장)  
“For API reshapes, migrate every caller and delete the old API in the same wave” · API 모양을 바꿀 때는 모든 호출자를 옮기고 옛 API를 같은 작업에서 지워라. (11번째 줄 5단계의 둘째 문장 앞부분, 본문 인용은 셋째 문장) [skills/poteto-mode/playbooks/refactoring.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/refactoring.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/refactoring.md#L8-L11)

### 참고문헌 9

**poteto-mode 원칙 목록의 구조 묶음**  
“Read the leaf skill in full for any principle you apply.” · 적용하는 원칙은 원칙 스킬을 끝까지 읽어라. (33번째 줄의 첫 문장)  
발동 조건은 50번째 줄부터 55번째 줄까지 각 항목의 첫 문장. [skills/poteto-mode/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/SKILL.md#L48-L55)

### 참고문헌 10

**Alexis King, “Parse, don’t validate” (2019-11-05)**  
“in my mind, the difference between validation and parsing lies almost entirely in how information is preserved.” · 내가 보기에 검증과 파싱의 차이는 거의 전부 정보를 어떻게 남기느냐에 있다. (“The power of parsing” 절)  
“Ideally, this should happen at the boundary of your system, before any of the data is acted upon.” · 이상적으로는 데이터를 쓰기 전에 시스템 경계에서 해야 한다. (“Parsing, not validating, in practice” 절) [lexi-lambda.github.io](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/) · 2026-12-13 확인

### 참고문헌 11

**RFC 9110 HTTP Semantics, 9.2.2절 Idempotent Methods**  
“A request method is considered "idempotent" if the intended effect on the server of multiple identical requests with that method is the same as the effect for a single such request.” · 같은 요청을 여러 번 보낸 효과가 한 번 보낸 효과와 같으면 그 요청 방식은 멱등하다. (9.2.2절 첫째 문단의 첫 문장) [rfc-editor.org](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2) · 2026-12-13 확인

### 참고문헌 12

**Stripe API 문서, Idempotent requests**  
“When creating or updating an object, use an idempotency key. Then, if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice.” · 객체를 만들거나 고칠 때 멱등성 키를 쓰면, 연결 오류가 나도 객체를 두 번 만들거나 두 번 고칠 걱정 없이 요청을 다시 보낼 수 있다. (첫 문단의 둘째·셋째 문장) [docs.stripe.com](https://docs.stripe.com/api/idempotent_requests) · 2026-12-13 확인
