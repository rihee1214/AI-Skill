# 10장 · 환경을 고치고 일을 넘기기: retro, handoff, wizard

학습 기준 원본: Matt Pocock Skills · 플러그인 버전 `1.3.2` · 개별 버전 미표기 · 2026-12-02 수집 · `fe3b143d` · [원본 이력](수업별-원본-이력.md)

수업: [0027-mattpocock-environment-and-handoff](../lessons/0027-mattpocock-environment-and-handoff.html) · 복습: [HTML](../reference/0027-mattpocock-environment-and-handoff.html) · [복습 질문](../lessons/0027-mattpocock-environment-and-handoff.html#recall)

## 한 문단 요약

retro는 끝난 세션의 기록을 읽고 에이전트의 작업 환경에서 개선할 부분을 제안합니다. 코드 자체는 건드리지 않습니다. 자동으로 판정할 수 있는 실수에는 해당 실수를 감지하면 실패하는 검사를 제안합니다. 판단이 필요한 실수는 리뷰 에이전트가 읽는 `CODING_STANDARDS.md`에 규칙으로 남기도록 제안합니다. "CLAUDE.md에 한 줄 넣자"는 제안에는 대개 반대하고 CLAUDE.md에는 위치 안내 정도만 둡니다. handoff는 일이 다른 하네스, 폴더, 동료, 별도로 분리한 작업으로 넘어갈 때만 쓰는 인계 문서입니다. 넘기기 전에 확인하지 않은 내용은 추정이라고 밝힙니다. 같은 자리에서 이어 가면 /compact를 씁니다. wizard는 에이전트가 할 수 없는 손작업만 bash 스크립트로 사람에게 넘기고 에이전트는 스크립트를 쓰고 검사할 뿐 실행하지 않습니다.

## 이 장에서 기억할 판단

1. 지시 파일에만 적힌 규칙은 어겨도 검사에서 걸리지 않으므로 Pocock은 retro에 "규칙을 글로 쓰기보다 검사를 만들라"고 적었고 retro는 자동으로 판별할 수 있는 실수에 CLAUDE.md 한 줄 대신 린터 규칙·훅·CI 검사를 제안합니다. [[#참고문헌 1|1)]]
2. 다음 에이전트는 인계 문서를 다시 확인하지 않으므로 Pocock은 handoff를 일이 다른 곳으로 옮겨 갈 때만 쓰고 확인하지 않은 내용은 추정이라고 밝히도록 했으며 같은 자리에서 이어 갈 때는 /compact를 쓰고 인계 문서에는 이미 기록한 내용을 되풀이하지 않고 경로만 남깁니다. [[#참고문헌 4|4)]]
3. 사람만 할 수 있는 단계에서 에이전트가 채팅에 지시 사항을 번호순으로 늘어놓곤 하자 Pocock은 wizard를 모델 호출 스킬로 바꾸되 에이전트가 할 수 있는 단계에는 부르지 말라고 적었고 에이전트는 사람 몫의 단계만 스크립트로 작성해 실행은 사람에게 맡깁니다. [[#참고문헌 5|5)]]

복습 질문: 에이전트가 금지한 라이브러리를 두 번 import했고 동료가 CLAUDE.md에 한 줄을 넣자고 할 때, Pocock이라면 어디에서 해결하려 할까요? 근거가 된 원문 구절과 이유를 설명해 보세요.

## 기억할 원문

**규칙을 글로 쓰기보다 검사를 만드는 쪽을 기본으로 하라.** [[#참고문헌 1|1)]]

금지된 API, import 모양, 파일 위치 규칙 같은 기계적 위반은 린터 규칙, pre-commit 훅, CI 작업으로 막습니다. 검사는 실패할 수 있지만 표준 파일의 문장은 실패할 수 없기 때문입니다. 판단이 필요한 위반만 `CODING_STANDARDS.md`에 적고, 그 파일은 컨텍스트 창에 여유가 있는 리뷰 에이전트가 읽습니다.

**대개는 아니다. retro가 다른 무엇보다 많이 반대하는 제안이 이것이다.** [[#참고문헌 7|7)]]

"CLAUDE.md에 한 줄 넣을까?"에 대한 답입니다. 그 한 줄은 모든 세션에 실리고, 다른 지시의 무게를 줄이고, 코드가 바뀌면 낡습니다. "절대"가 아니라 "대개는"이라는 점도 함께 기억합니다. CLAUDE.md는 위치 안내에 아껴 씁니다.

**계속하기를 뺀 모든 선택은 1차 자료를 2차 자료로 바꾼다.** [[#참고문헌 3|3)]]

단계 경계의 다섯 선택지 가운데 계속하기를 맨 먼저 따지는 이유입니다. 요약은 잡음이 적지만 정보를 잃으니, 머무는 비용이 더 클 때만 그 손실을 받아들입니다.

**이 스킬이 주는 것은 압축이 아니라, 일을 다른 곳으로 들고 갈 수 있다는 점이다.** [[#참고문헌 4|4)]]

handoff는 일이 다른 곳으로 옮겨 갈 때만 씁니다. 이미 적힌 명세·이슈·diff는 경로로 가리키고, 다음 에이전트가 문서를 다시 확인하지 않으니 세션이 확인하지 않은 단정은 추정으로 낮춘 뒤 넘깁니다.

**에이전트가 스스로 할 수 있는 단계에는 이 스킬을 부르지 마라.** [[#참고문헌 5|5)]]

wizard는 모델 호출 스킬이라 에이전트가 스스로 꺼냅니다. 그래서 description에 쓰지 않을 때를 함께 적었습니다. 채팅에 지시를 늘어놓는 대신 사람이 실행할 스크립트를 남깁니다.

**/retro는 돌아볼 그 세션 안에서, /clear하기 전에 실행하라.** [[#참고문헌 2|2)]]

어려움을 겪은 순간이 아직 컨텍스트 창에 있어야 후보가 세션의 실제 순간을 가리킵니다. 이미 비웠거나 스마트 존을 넘었다면 새 세션에서 이전 세션의 기록을 가리킵니다(수업의 심화 읽기).

## 세 스킬 한눈에

| | retro | handoff | wizard |
| --- | --- | --- | --- |
| 부르는 쪽 | 사용자만 | 사용자만 | 사용자나 모델 |
| 쓰는 때 | 어려웠던 빌드나 버그 수정 직후, 같은 세션에서 | 새 하네스, 새 폴더, 동료, 중간에 떼어 낸 곁가지 | 인프라 준비, 자격 증명·CI 시크릿, 낯선 대시보드, 한 번뿐인 전환 |
| 남기는 것 | 심각한 순서의 개선 후보(고치는 건 사용자가 고른 뒤) | OS 임시 폴더의 인계 문서와 추천 스킬 절 | 대화형 bash 스크립트(기본은 일회용) |
| 제동 장치 | 후보마다 세션의 순간을 가리켜야 함. 순조로운 세션에는 실행하지 않아도 됨 | 확인 안 된 단정을 낮춤. 임시 폴더는 비워질 수 있음 | 에이전트가 할 수 있으면 쓰지 않음. 에이전트는 실행하지 않음 |

## 판단의 근거

- 원문: 표준을 리뷰 에이전트에게 두는 이유는 컨텍스트 부담입니다. 구현 에이전트는 탐색, 작성, 디버깅으로 창이 붐비고 리뷰 에이전트는 diff만 받습니다. [[#참고문헌 1|1)]]
- 원문: retro 문서는 일반론을 지어낸다는 비판을 가장 강한 비판으로, 지난 검사를 정리하지 못하는 점을 가장 약한 곳으로 스스로 적습니다. [[#참고문헌 6|6)]]
- 원문: wizard를 모델 호출로 바꾼 이유는 자격 증명 화면에 막힌 에이전트가 번호 매긴 지시를 채팅에 늘어놓던 일입니다. [[#참고문헌 5|5)]]
- 해석: pstack의 correct도 문서를 맨 아래 수준에 두지만, 두 번 일어난 실수를 직접 고치고 검사를 증명합니다. retro는 세션 하나에서 출발해 제안만 합니다.
- 판단 단계에서 다룰 질문: 반복되는 실수마다 새로운 자동 검사를 추가하면 어떤 문제가 생길까? 쌓인 검사는 누가, 어떤 신호를 보고 지워야 할까?

## 참고문헌

개별 버전 미표기 · Matt Pocock Skills 플러그인 버전 `1.3.2` · 2026-12-02 수집 · [원본 이력 fe3b143d](수업별-원본-이력.md)

### 참고문헌 1

**검사를 먼저, 표준은 리뷰 쪽에** · "Default to building the check over writing the rule." · 19번째 줄의 넷째 문장. 리뷰 에이전트가 표준을 맡는 이유는 29~35번째 줄, CLAUDE.md는 위치 안내만이라는 말은 41번째 줄. [skills/engineering/retro/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/retro/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/retro/SKILL.md#L17-L44)

### 참고문헌 2

**retro는 /clear 전에** · "Run `/retro` in the session it's looking back on, before you clear; after clearing, point it at that session's log instead." · 38번째 줄의 마지막 문장. 스마트 존을 넘었을 때는 retro 문서 47번째 줄. [skills/engineering/ask-matt/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md#L36-L40)

### 참고문헌 3

**단계 경계** · "Every move except Continue turns a primary source into a secondary source: the session as it happened, replaced by a summary of it." · 44번째 줄(굵은 표기는 줄임). 다섯 질문은 19~40번째 줄. [skills/engineering/ask-matt/PHASE-BOUNDARIES.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/PHASE-BOUNDARIES.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/PHASE-BOUNDARIES.md#L1-L55)

### 참고문헌 4

**handoff의 폭과 약점** · "What it gives you is portability, not compression" · "The next agent trusts the document and does not re-check it, so a belief written as a fact becomes a false premise for everything that follows." · 5번째 줄의 첫 문장 앞부분(굵은 표기는 줄임), 11~18번째 줄 네 경우, 20번째 줄(그 밖에는 /compact), 60번째 줄의 다섯째 문장(같은 줄이 인자를 주고 넘기기 전에 추정을 낮추라고 한다). 다섯 문단의 형식은 handoff/SKILL.md 8~16번째 줄. [docs/productivity/handoff.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/handoff.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/handoff.md#L5-L60)

### 참고문헌 5

**wizard의 쓰지 않을 때와 모델 호출** · "Don't invoke this for steps the agent can perform itself." · wizard/SKILL.md 3번째 줄의 마지막 문장. 모델 호출로 바꾼 이유는 CHANGELOG.md 154번째 줄. [skills/engineering/wizard/SKILL.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/wizard/SKILL.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/wizard/SKILL.md#L1-L12) · [CHANGELOG 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/CHANGELOG.md#L154)

### 참고문헌 6

**retro 문서가 인정한 약점** · "This is the strongest criticism of it." · "Partly, and this is its weakest spot." · 43번째 줄의 첫 문장, 39번째 줄의 첫 문장. [docs/engineering/retro.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/retro.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/retro.md#L37-L43)

### 참고문헌 7

**CLAUDE.md에 한 줄 넣을까** · "Usually not, and `retro` pushes back on this more than anything else." · "A line in `CLAUDE.md` loads into every session, gives less weight to everything else in the file, and goes out of date as the code changes." · 49번째 줄의 질문(에이전트가 같은 실수를 계속한다. CLAUDE.md에 한 줄 넣을까?)에 대한 답인 51번째 줄의 첫 문장과 둘째 문장. [docs/engineering/retro.md](../01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/retro.md) · [인용 위치 열기](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/retro.md#L49-L51)
