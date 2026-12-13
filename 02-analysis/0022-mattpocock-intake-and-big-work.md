# 5장 · 들어오는 일과 큰 일: triage, wayfinder

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

triage는 내가 만들지 않은 이슈만 맡습니다. 분류 역할(`bug`, `enhancement`) 하나와 상태 역할(`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) 하나를 붙이고, 추천한 뒤 관리자를 기다리며, 그릴링보다 주장 확인을 먼저 합니다. 요청을 다듬어야 할 때만 grilling과 domain-modeling을 부릅니다. wayfinder는 한 세션에 담기지 않고 길도 보이지 않는 일을 결정 티켓의 지도로 바꾸고, 세션마다 티켓 하나를 종류(grilling, prototype, research, task)에 맞는 스킬로 푼 뒤 걷힌 지도를 to-spec에 넘깁니다. 설정이 없으면 triage는 사용자에게 setup을 실행하라고 말하고, wayfinder는 로컬 마크다운 트래커로 진행합니다.

## 기억할 원문

**to-tickets가 만든 티켓은 이미 에이전트가 맡을 수 있으니 triage하지 마라.** [[#참고문헌 1|1)]]

두 길은 `ready-for-agent` 이슈에서 만납니다. 내가 만든 티켓을 다시 triage하면 `needs-triage`가 붙어 실행기가 집어 가지 못합니다.

**분류와 상태 추천을 이유와 함께 관리자에게 말하라. 그리고 지시를 기다려라.** [[#참고문헌 2|2)]]

에이전트는 라벨을 스스로 바꾸고 넘어가지 않습니다. 확인 단계도 그릴링보다 먼저입니다.

**이미 구현된 것을 기록하면 거짓 거절이 중복 확인을 오염시킨다.** [[#참고문헌 3|3)]]

이미 구현돼 닫는 이슈는 거절 기록 `.out-of-scope/`에 쓰지 않습니다. 거절한 기능 요청만 씁니다.

**wayfinder는 기본적으로 계획이다. 산출물이 아니라 결정을 만들라.** [[#참고문헌 4|4)]]

지도의 티켓은 구현 조각 대신 정할 질문을 담습니다. 지도와 티켓에는 triage 라벨을 붙이지 않습니다.

**트래커가 주어지지 않았으면 로컬 마크다운 트래커를 기본으로 써라.** [[#참고문헌 5|5)]]

ADR 0001은 강한 의존으로 to-tickets, to-spec, triage만 꼽습니다. wayfinder는 멈추지 않고 `.scratch/`로 갑니다. 안내 문서는 로컬 마크다운을 권하지 않습니다. [[#참고문헌 6|6)]]

## 배운 개념

- triage 상태 전이: 라벨 없음 → `needs-triage` → `needs-info` / `ready-for-agent` / `ready-for-human` / `wontfix`. `needs-info`는 보고자가 답하면 `needs-triage`로 돌아옵니다. 관리자는 언제든 덮어씁니다.
- triage 다섯 단계: 맥락 모으기(중복 구현, 지난 거절 확인) → 추천하고 기다리기 → 주장 확인 → 필요하면 그릴링 → 결과 반영(지시서, 사람용 지시서, 질문 기록, 세 갈래의 wontfix).
- 라벨 짝짓기: setup의 `triage-labels.md`는 상태 역할 다섯 개만 실제 라벨과 짝짓습니다. 분류 역할 둘은 표에 없습니다.
- wayfinder 지도: `wayfinder:map` 이슈 하나, 본문은 Destination, Notes, Decisions so far, Not yet specified, Out of scope. 티켓 종류는 grilling(HITL), prototype(HITL), research(AFK), task(둘 다).
- wayfinder 세션: 지도 그리기(목적지 → 넓은 그릴링, 안개가 없으면 멈춤 → 지도 → 티켓과 막는 관계 → research 하위 에이전트 → 멈춤), 지도 따라가기(시작 가능 티켓 하나를 맡아 풀고 닫고 한 줄 추가). research를 빼면 세션마다 티켓 하나.

## 배경지식

Pocock이 참고했다는 뜻이 아니라 이해를 돕는 연관 개념입니다. 원문은 스파이크나 Mozilla 문서를 언급하지 않습니다.

- XP의 스파이크: 어려운 문제의 답을 찾으려고 그 문제만 다루는 단순한 프로그램을 만들고 대부분 버린다. 목적은 위험을 줄이는 것. [[#참고문헌 7|7)]]

## 비용과 한계

- **원문** triage의 상태가 모자라다는 요청(blocked, deferred, implemented)이 가장 많고 반영되지 않았습니다. wayfinder는 티켓 27개가 쓸모없어진 사례와 세션 중 제품 코드를 쓰는 실패를 스스로 적습니다. [[#참고문헌 8|8)]]
- **해석** triage에는 심각도 칸이 없어 급한 보고를 먼저 꺼내는 일이 사람 몫입니다. wayfinder의 로컬 대체는 설정을 잊었을 때 산출물을 조용히 저장소에 남길 수 있습니다.
- 판단 단계에서 다룰 질문: “추천하고 기다린다”는 하루 몇 건까지 감당할 수 있나? 설정이 없을 때 멈추는 것과 로컬로 가는 것 중 어느 쪽이 더 안전한 기본값인가?

[수업 질문](../lessons/0022-mattpocock-intake-and-big-work.html#recall) · [수업](../lessons/0022-mattpocock-intake-and-big-work.html) · [전체 목차](../reference/mattpocock-course.html) · [용어집](../reference/mattpocock-glossary.html) · [복습 노트](../reference/0022-mattpocock-intake-and-big-work.html)

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**내가 만들지 않은 이슈만** · “Tickets that `/to-tickets` produced are already agent-ready, so **don't triage them**.” · to-tickets가 만든 티켓은 이미 에이전트가 맡을 수 있으니 triage하지 마라.  
ask-matt 48번째 줄 둘째 문장. 54번째 줄은 걷힌 지도를 /to-spec에 넘기라고 한다. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L46-L54)

### 참고문헌 2

**추천하고 기다리기** · “Tell the maintainer your category and state recommendation with reasoning … Wait for direction.”  
triage SKILL.md 72번째 줄(가운데 생략). 역할은 26번째 줄부터 37번째 줄, 상태 전이는 45번째 줄, 주장 확인은 74번째 줄, 그릴링은 76번째 줄. [skills/engineering/triage/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/triage/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/triage/SKILL.md#L24-L90)

### 참고문헌 3

**거절 기록을 오염시키지 않기** · “recording it would poison the dedup checks with false rejections”  
OUT-OF-SCOPE.md 88번째 줄 둘째 문장 끝부분. [skills/engineering/triage/OUT-OF-SCOPE.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/triage/OUT-OF-SCOPE.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/triage/OUT-OF-SCOPE.md#L84-L88)

### 참고문헌 4

**계획이 기본** · “Wayfinder is **planning** by default” · “produce decisions, not deliverables”  
wayfinder SKILL.md 13번째 줄의 첫 문장 앞부분과 마지막 문장 끝부분. [skills/engineering/wayfinder/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/wayfinder/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/wayfinder/SKILL.md#L11-L13)

### 참고문헌 5

**설정이 없으면 로컬 마크다운** · “If no tracker has been provided, default to the local-markdown tracker.”  
wayfinder SKILL.md 25번째 줄 마지막 문장. ADR 0001의 강한 의존 목록은 7번째 줄. [skills/engineering/wayfinder/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/wayfinder/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/wayfinder/SKILL.md#L25) · [ADR 0001](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.agents/adr/0001-explicit-setup-pointer-only-for-hard-dependencies.md)

### 참고문헌 6

**로컬 마크다운은 권하지 않는다** · wayfinder 안내 문서 78번째 줄. 세션 수가 기준이라는 설명은 11번째 줄과 60번째 줄. [docs/engineering/wayfinder.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/wayfinder.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/wayfinder.md#L78)

### 참고문헌 7

**배경지식: 스파이크** · “Most spikes are not good enough to keep, so expect to throw it away.” · 대부분의 스파이크는 남길 만하지 않으니 버릴 것을 예상하라. Don Wells, “Create a Spike Solution”, 1999. 2026-12-13 열어 확인. [ExtremeProgramming.org](http://www.extremeprogramming.org/rules/spike.html)

### 참고문헌 8

**안내 문서가 밝힌 한계** · triage 안내 문서 80번째 줄부터 87번째 줄(모자란 상태), wayfinder 안내 문서 69번째 줄과 72번째 줄(제품 코드, 티켓 27개). [docs/engineering/triage.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/triage.md) · [docs/engineering/wayfinder.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/wayfinder.md)
