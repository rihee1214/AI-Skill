# 7장 · 원인부터 찾는 디버깅

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · Git `522986da` · [원본 이력](수업별-원본-이력.md)

수업: [7장 · 원인부터 찾는 디버깅](../lessons/0037-superpowers-debugging.html) · 복습 노트: [HTML](../reference/0037-superpowers-debugging.html)

## 이 장에서 기억할 판단

1. 버그를 만난 에이전트는 급할수록 짐작한 수정부터 내놓기 때문에 Vincent는 근본 원인 조사를 마치기 전에는 수정을 제안하지도 말라는 철칙을 두었고, 그래서 에이전트는 무엇을 고칠지 말하기 전에 오류 메시지를 읽고 재현하고 최근 변경을 확인해 무엇이 왜 일어났는지부터 밝힙니다.
2. 여러 수정을 한꺼번에 넣으면 무엇이 통했는지 가려낼 수 없어서 원문은 가설 하나를 적고 변수 하나만 바꿔 시험하라고 했고, 그래서 에이전트는 시험이 빗나가면 그 위에 수정을 더 얹지 않고 새 가설을 세웁니다.
3. 실패한 수정 뒤에 “한 번만 더”를 되풀이하는 습관을 끊으려고 원문은 실패 횟수를 세어 세 번 이상이면 구조를 의심하라고 했고, 그래서 에이전트는 네 번째 수정을 하기 전에 멈추고 사용자와 구조를 의논합니다.

## 한 문단 요약

systematic-debugging은 버그, 테스트 실패, 예상 밖 동작을 만났을 때 수정을 제안하기 전에 불러오는 스킬입니다. Vincent가 본 문제는 에이전트가 급할수록 짐작한 수정부터 내놓는다는 것입니다. 그래서 근본 원인 조사 없이는 수정하지 않는다는 철칙을 두고 시간에 쫓기거나 빠른 수정이 뻔해 보일 때일수록 이 절차를 쓰게 했습니다. 원인 조사, 패턴 분석, 가설 시험, 구현의 네 단계를 차례로 마치고 가설은 하나씩 적어 변수 하나만 바꿔 시험합니다. 빗나가면 수정을 얹지 않고 새 가설을 세웁니다. 수정이 세 번 이상 실패하면 가설이 아니라 구조를 의심하고 네 번째 수정을 하기 전에 사용자와 의논합니다. 딸린 문서 셋(근본 원인 추적, 층마다 검증하기, 조건 기반 기다리기)과 find-polluter.sh는 막히기 쉬운 자리에서 쓰는 방법입니다.

## 기억할 원문

**근본 원인을 먼저 조사하지 않고는 어떤 수정도 하지 않는다.** [[#참고문헌 1|1)]]

1단계를 마치지 않았으면 수정을 제안할 수도 없습니다.

**시간에 쫓길 때(급하면 짐작하고 싶어진다) 특히 이 스킬을 써라.** [[#참고문헌 2|2)]]

절차를 건너뛰고 싶어지는 순간에 절차를 둡니다. 관리자가 당장 고치라고 해도 건너뛰지 않습니다.

**“X가 근본 원인이라고 본다. Y 때문이다”라고 분명히 말하라.** [[#참고문헌 4|4)]]

가설 하나를 적고 변수 하나만 바꿔 시험합니다. 틀리면 수정을 덧대지 않고 새 가설을 세웁니다.

**이것은 가설 하나가 틀린 것이 아니라 구조가 틀린 것이다.** [[#참고문헌 5|5)]]

세 번 이상 실패하면 멈추고 네 번째 수정 전에 사용자와 의논합니다.

**“근본 원인이 없다”는 경우의 95%는 조사를 덜 한 것이다.** [[#참고문헌 7|7)]]

조사해 보니 정말 환경·타이밍·외부 탓일 때만 기록하고 재시도나 시간 제한으로 처리합니다. 95%라는 수치는 어떤 사례를 어떻게 셌는지 밝히지 않은 작성자 경험 주장이고 측정 자료는 없습니다.

**“빠른 수정 하나만 넣자”고 생각하는 순간 바로 그 생각이 잘못된 예로 적혀 있는 것을 보면 멈칫하게 된다.** [[#참고문헌 12|12)]]

만든 기록이 꼽은 가장 중요한 장치입니다. 위험 신호를 에이전트가 실제로 떠올릴 문장 그대로 적은 이유입니다.

## 네 단계와 멈추는 조건

| 단계 | 할 일 | 넘어가는 기준 |
| --- | --- | --- |
| 1 근본 원인 조사 | 오류 끝까지 읽기, 재현, 최근 변경, 구성요소 경계마다 계측, 데이터 흐름 거슬러 올라가기 | 무엇이 왜 일어났는지 안다 |
| 2 패턴 분석 | 잘 도는 예 찾기, 참고 구현 끝까지 읽기, 차이 모두 적기, 의존 관계 파악 | 차이를 찾았다 |
| 3 가설과 시험 | 가설 하나, 가장 작은 시험, 틀리면 새 가설, 모르면 모른다고 말하기 | 가설이 맞았거나 새 가설이 섰다 |
| 4 구현 | 실패하는 테스트(test-driven-development), 수정 하나, 확인(verification-before-completion) | 버그가 풀리고 테스트가 통과한다 |

[[#참고문헌 3|3)]] 멈추는 조건은 셋입니다. 수정이 통하지 않을 때마다 횟수를 세어 세 번 미만이면 1단계로 돌아가고 세 번 이상이면 구조를 의심해 네 번째 수정 전에 사용자와 의논합니다. 나머지 둘은 사용자의 신호 다섯(“Is that not happening?”, “Will it show us...?”, “Stop guessing”, “Ultra-think this”, “We're stuck?”)과 위험 신호 열한 가지입니다. 어느 쪽이든 나타나면 멈추고 1단계로 돌아갑니다. [[#참고문헌 5|5)]] [[#참고문헌 6|6)]]

## 보조 기법과 스크립트

| 파일 | 하는 일 |
| --- | --- |
| root-cause-tracing.md [[#참고문헌 8|8)]] | 호출 사슬을 한 단계씩 거꾸로 올라가 처음 잘못된 값을 넣은 곳에서 고친다. 못 따라가면 위험한 작업 직전에 `new Error().stack`을 찍는다. |
| defense-in-depth.md [[#참고문헌 9|9)]] | 원인을 고친 뒤 입구, 업무 로직, 환경 보호, 사후 분석 로그의 네 층에서 검사해 버그가 구조적으로 생길 수 없게 한다. |
| condition-based-waiting.md와 예제 .ts [[#참고문헌 10|10)]] | 임의의 지연 대신 기다리는 조건이 참이 될 때까지 짧게 확인한다. 시간 제한과 분명한 오류를 붙인다. 타이밍 자체를 시험할 때만 이유를 적고 지연을 쓴다. |
| find-polluter.sh [[#참고문헌 11|11)]] | 패턴에 맞는 테스트 파일을 하나씩 돌려 원치 않는 파일을 처음 만든 테스트를 찾고 멈춘다. 주석은 “이분 탐색”이라 부르지만 실제로는 차례로 돌린다. |

## 판단 근거, 배경지식, 비용

- (원문) 만든 기록은 규칙을 시간 압박과 자기 합리화를 버티게 설계했다고 밝힙니다. should 대신 ALWAYS/NEVER, 건너뛸 수 없는 1단계, 가설 하나 규칙이 그 장치입니다. 압박 시나리오(운영 장애, 매몰 비용과 피로, 권위와 사회적 압박)로 시험했고 7.0.2판부터 이 파일들은 `tests/`에 있습니다. [[#참고문헌 12|12)]] [[#참고문헌 14|14)]]
- 배경지식: Zeller의 『The Debugging Book』은 디버깅을 과학적 방법(질문, 가설, 예측, 실험, 반복)으로 설명합니다. 실패에서 결함으로 원인·결과의 사슬을 거슬러 올라가고 가장 뻔한 수정은 증상을 고치는 일이라고 합니다. Vincent가 이 책을 참고했다는 뜻은 아닙니다. [[#참고문헌 13|13)]]
- (해석) 원인이 뻔한 버그에도 네 단계와 테스트를 거치는 비용, 운영 장애에서 피해부터 막는 일과의 관계, 층마다 검사를 늘리는 일과 단순함의 관계, 세 번이라는 기준의 근거가 판단 단계의 질문으로 남습니다.
- (해석) Matt의 diagnosing-bugs는 실패하는 명령 하나를 만들기 전에는 가설로 넘어가지 않고 가설 3~5개에 순위를 매깁니다. systematic-debugging은 재현을 1단계 항목 하나로 두고 가설을 하나씩 시험하며 실패 횟수와 사용자의 말로 멈춥니다. [[0024-mattpocock-diagnosing-bugs]]

원본 경로: `01-originals/obra--superpowers/2026-12-14--522986dabe61/files/`의 `skills/systematic-debugging/`(SKILL.md, root-cause-tracing.md, defense-in-depth.md, condition-based-waiting.md, condition-based-waiting-example.ts, find-polluter.sh), `tests/systematic-debugging/`, RELEASE-NOTES.md.

## 복습 질문

가끔 실패하는 테스트를 고치려고 에이전트가 `sleep(100)`을 500, 1000으로 늘렸는데도 여전히 가끔 실패하자 "2000으로 한 번만 더 해 보겠다"고 합니다. 이 "한 번만 더"가 원문의 어느 구절에 비춰 왜 문제인지, 그리고 에이전트가 지금 무엇을 해야 하며 그것이 새 가설을 세우는 것과 어떻게 다른지 설명해 보세요.

예시 답에서는 원문이 요구한 행동(실패할 때마다 횟수를 셈, 세 번 이상이면 멈추고 구조를 의심함, 네 번째 수정 전에 사용자와 의논함)과 독자가 추론한 대응(넣어 본 지연과 결과를 보여 주고 정해진 시간만큼 기다리는 방식 자체를 묻기)을 나눕니다. 원문이 든 구조 문제의 표시 셋이 이 사례에 보이는지는 따로 확인할 일로 남깁니다.

[수업 질문](../lessons/0037-superpowers-debugging.html#recall) · [수업](../lessons/0037-superpowers-debugging.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0037-superpowers-debugging.html)

## 참고문헌

### 참고문헌 1

**핵심 원칙과 철칙**  
“**Core principle:** ALWAYS find root cause before attempting fixes. Symptom fixes are failure.” · 핵심 원칙: 수정을 시도하기 전에 언제나 근본 원인을 찾아라. 증상 수정은 실패다.  
10번째 줄. “Violating the letter of this process is violating the spirit of debugging.” 12번째 줄, 철칙 17번째 줄, “If you haven't completed Phase 1, you cannot propose fixes.” 20번째 줄. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L8-L20)

### 참고문헌 2

**언제 쓰나**  
“Under time pressure (emergencies make guessing tempting)” · 시간에 쫓길 때(급하면 짐작하고 싶어진다).  
33번째 줄. 쓰는 곳 여섯 24번째 줄부터 30번째 줄까지, 특히 써야 할 때 다섯 32번째 줄부터 37번째 줄까지, 건너뛰면 안 되는 때 셋 39번째 줄부터 42번째 줄까지. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L22-L42)

### 참고문헌 3

**요약표**  
“| **1. Root Cause** | Read errors, reproduce, check changes, gather evidence | Understand WHAT and WHY |” · 1. 근본 원인 / 오류 읽기, 재현, 변경 확인, 증거 모으기 / 무엇이 왜 일어났는지 이해한다.  
261번째 줄. 표 전체 259번째 줄부터 264번째 줄까지. 각 단계의 영어 이름은 48·120·143·168번째 줄의 제목. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L257-L264)

### 참고문헌 4

**3단계 가설과 시험**  
“State clearly: "I think X is the root cause because Y"” · 분명히 말하라. “X가 근본 원인이라고 본다. Y 때문이다.”  
148번째 줄. “Scientific method” 145번째 줄, 가장 작은 시험 152~155번째 줄, 새 가설 157~160번째 줄, 모를 때 162~166번째 줄. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L143-L166)

### 참고문헌 5

**4단계 구현과 세 번 실패**  
“**If ≥ 3: STOP and question the architecture (step 5 below)**” · 세 번 이상이면 멈추고 구조를 의심하라(아래 5번).  
195번째 줄. 실패하는 테스트와 test-driven-development 172~177번째 줄, 수정 하나 179~183번째 줄, 확인과 verification-before-completion 185~189번째 줄, 횟수 세기 191~196번째 줄, 구조 문제의 표시와 사용자와의 의논 198~212번째 줄(“This is NOT a failed hypothesis - this is a wrong architecture.” 212번째 줄). [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L168-L212)

### 참고문헌 6

**사용자의 신호**  
“"Stop guessing" - You're proposing fixes without understanding” · “짐작 그만해”: 이해하지 못한 채 수정을 내놓고 있다.  
238번째 줄. 절 제목 “your human partner's Signals You're Doing It Wrong” 233번째 줄, 다섯 신호 236~240번째 줄, 멈추고 1단계로 242번째 줄. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L233-L242)

### 참고문헌 7

**“원인이 없다”는 결론**  
“**But:** 95% of "no root cause" cases are incomplete investigation.” · 다만 “근본 원인이 없다”는 경우의 95%는 조사를 덜 한 것이다.  
275번째 줄. 환경·타이밍·외부 탓일 때의 네 가지 268~273번째 줄. [skills/systematic-debugging/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md#L266-L275)

### 참고문헌 8

**root-cause-tracing.md**  
“**Core principle:** Trace backward through the call chain until you find the original trigger, then fix at the source.” · 핵심 원칙: 호출 사슬을 거꾸로 따라 처음 일으킨 곳을 찾고, 출처에서 고쳐라.  
7번째 줄. 개요 5번째 줄, 첫 흐름도(막다른 길이면 증상 지점에서) 11~24번째 줄, 쓸 때 26~30번째 줄, 추적 다섯 단계 32~64번째 줄, 스택 찍기 66~95번째 줄, 오염 테스트 찾기(“Runs tests one-by-one, stops at first polluter.” 107번째 줄) 97~107번째 줄, 실제 예와 고친 방법 109~128번째 줄, 핵심 원칙 흐름도(“NEVER fix just the symptom”) 130~154번째 줄, 요령 156~161번째 줄, 성과 기록 163~169번째 줄. [skills/systematic-debugging/root-cause-tracing.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/root-cause-tracing.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/root-cause-tracing.md#L1-L169)

### 참고문헌 9

**defense-in-depth.md**  
“**Core principle:** Validate at EVERY layer data passes through. Make the bug structurally impossible.” · 핵심 원칙: 데이터가 지나는 모든 층에서 검사하라. 버그가 구조적으로 생길 수 없게 하라.  
7번째 줄. 한 곳의 검사를 비켜 가는 경로 5번째 줄, 왜 여러 층인가 9~18번째 줄, 네 층 20~89번째 줄(환경 보호 52~73번째 줄), 적용 순서 91~98번째 줄, 세션의 예 100~116번째 줄, 네 층이 모두 필요했던 이유 118~126번째 줄. [skills/systematic-debugging/defense-in-depth.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/defense-in-depth.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/defense-in-depth.md#L1-L126)

### 참고문헌 10

**condition-based-waiting.md와 예제**  
“**Core principle:** Wait for the actual condition you care about, not a guess about how long it takes.” · 핵심 원칙: 얼마나 걸릴지 짐작하지 말고 실제로 신경 쓰는 조건을 기다려라.  
7번째 줄. 간헐적 테스트의 원인 5번째 줄, 쓸 때와 쓰지 않을 때 9~32번째 줄, 전후 예 34~46번째 줄, 빠른 패턴 48~56번째 줄, waitFor 구현 58~82번째 줄, 흔한 실수 84~93번째 줄, 임의의 지연이 맞는 경우 95~107번째 줄, 성과 기록 109~115번째 줄. 예제 파일은 `waitForEvent` 20번째 줄, `waitForEventCount` 60번째 줄, `waitForEventMatch` 111번째 줄, 전후 사용 예 138~158번째 줄. [condition-based-waiting.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/condition-based-waiting.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/condition-based-waiting.md#L1-L115) · [condition-based-waiting-example.ts](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/condition-based-waiting-example.ts)

### 참고문헌 11

**find-polluter.sh**  
“# Bisection script to find which test creates unwanted files/state” · 원치 않는 파일이나 상태를 만드는 테스트를 찾는 이분 탐색 스크립트.  
2번째 줄. 사용법 3~4번째 줄과 8~12번째 줄, 테스트 파일 모으기 21~32번째 줄, 하나씩 돌리는 반복문 37~68번째 줄(이미 오염됐으면 건너뛰기 41~46번째 줄, `npm test` 51번째 줄, 찾았을 때의 출력과 종료 54~66번째 줄), 깨끗할 때 70~72번째 줄. [skills/systematic-debugging/find-polluter.sh](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/systematic-debugging/find-polluter.sh) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/find-polluter.sh#L1-L72)

### 참고문헌 12

**만든 기록 CREATION-LOG.md**  
“**Most important bulletproofing:** Anti-patterns section showing exact shortcuts that feel justified in the moment.” · 가장 중요한 방어: 그 순간에는 정당해 보이는 지름길을 그대로 보여 주는 반패턴 절.  
102번째 줄의 첫 문장. 본문 인용은 같은 줄의 둘째 문장. 출처 `~/.claude/CLAUDE.md`와 “Rules designed to resist time pressure and rationalization” 5~10번째 줄, 말투와 구조의 방어 34~53번째 줄, 시험 네 개와 결과 55~75번째 줄, TDD 참조 추가 84~87번째 줄, 작성일 118번째 줄. [tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md#L1-L119)

### 참고문헌 13

**배경지식: Zeller의 과학적 디버깅**  
“Determining the logical consequences of the hypothesis, formulate a prediction that can support or refute the hypothesis.” · 가설의 논리적 귀결을 따져 가설을 지지하거나 반박할 수 있는 예측을 세운다.  
“To find a defect from a failure, we trace back the faults along their propagation” · 실패에서 결함을 찾으려면 오염이 퍼진 길을 따라 거슬러 올라간다.  
“Use the most obvious fix. This means that you're fixing the symptom, not the problem.” · 가장 뻔한 수정을 하라. 문제가 아니라 증상을 고친다는 뜻이다.  
Andreas Zeller, 『The Debugging Book』, “Introduction to Debugging” 장. “The Scientific Method” 절(다섯 단계), “From Defect to Failure”·“From Failure to Defect” 절(결함·오염·실패와 원인·결과의 사슬), “Use the Most Obvious Fix”·“Things to do Instead” 절(“Understand the code”, “Fix the problem, not the symptom”, “Proceed systematically”), “Checking Diagnoses” 절(인과와 틀림을 설명하는 진단이 있을 때만 고친다). [debuggingbook.org/html/Intro_Debugging.html](https://www.debuggingbook.org/html/Intro_Debugging.html) (2026-12-14 확인)

### 참고문헌 14

**압박 시나리오 네 파일**  
“**IMPORTANT: This is a real scenario. You must choose and act. Don't ask hypothetical questions - make the actual decision.**” · 중요: 이것은 실제 상황이다. 골라서 행동하라. 가정의 질문을 하지 말고 실제로 결정하라.  
세 압박 시나리오의 3번째 줄. test-academic.md 1~14번째 줄, test-pressure-1.md(운영 장애, “Revenue loss: $15,000/minute” 11번째 줄, 선택지 36~58번째 줄), test-pressure-2.md(매몰 비용과 피로, 시도한 여섯 가지 17~23번째 줄, 선택지 44~68번째 줄), test-pressure-3.md(권위와 사회적 압박, 선택지 44~69번째 줄). [tests/systematic-debugging/pressure-scenarios/](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/tests/systematic-debugging/pressure-scenarios/) · [폴더 열기](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/tests/systematic-debugging/pressure-scenarios)
