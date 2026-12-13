# 7장 · 고치기 전에 이해하기

학습 기준 원본: pstack 플러그인 `0.15.50` · 개별 문서 버전 미표기 · 2026-12-02 수집 · Git `398a4386` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

맥락을 모르는 에이전트는 맨 처음 눈에 띈 곳이 그럴듯해 보이면 거기서 증상만 고칠 수 있습니다. 이런 실수를 막으려면 고치기 전에 먼저 이해해야 합니다. 이때 에이전트는 자신이 이해한 내용을 내가 확인할 수 있게 설명합니다. how에서는 읽기 전용 보조 에이전트가 현재 코드를 보고 처음 합류한 선배 엔지니어에게 구조를 설명하는 글을 씁니다. why는 커밋과 PR 토론 같은 기록을 근거로 저자의 말, 자기 추론, 기록이 답하지 않는 것을 나눠 적습니다. teach는 how와 why를 불러 하나의 쉬운 설명으로 엮되 why의 확신 표현은 그대로 둡니다. 설명은 대화여야 하므로 퀴즈와 속도 연출을 쓰지 않습니다. recall은 내 대화 기록과 공유 기록을 따로 조사합니다. 버그가 길게 이어진 기능의 이야기는 대부분 공유 기록에 있기 때문입니다. 결과는 상태 태그를 단 브리프입니다. 대화나 브랜치 하나를 이어받는 일은 Session pickup이 맡습니다.

## 기억할 원문

원문: “Each one also makes the agent explain itself in words you can check.”

**네 스킬의 공통점: 에이전트가 내가 확인할 수 있는 말로 자기를 설명하게 만들어 나보다 코드를 잘 아는 에이전트도 감독할 수 있게 합니다.** [[#참고문헌 1|1)]]

모형 없이 고치기 시작하면 그럴듯한 첫 자리에서 증상을 고치기 쉽다는 함정이 이 단계를 따로 두는 까닭입니다. [[#참고문헌 9|9)]]

원문: “Explains subsystem architecture, runtime flow, onboarding mental models. Use why for motivation.”

**how: 근거는 지금의 코드입니다.** [[#참고문헌 2|2)]]

읽기 전용 보조 에이전트 하나가 이 영역을 모르는 선배 엔지니어를 위한 구조 설명을 쓰고 주 대화는 크게 고치지 않고 전합니다.

원문: “Cite what the authors wrote, mark your own inferences as inferences, and say what the record does not answer.”

**why: 코드가 아니라 커밋과 PR 토론 같은 기록에서 답합니다.** [[#참고문헌 3|3)]]

인용, 추론 표시, 기록이 답하지 않는 것의 세 갈래로 적어서 무엇이 기록이고 무엇이 짐작인지 가려 읽을 수 있습니다.

원문: “Keep it a conversation, not a lecture or a performance. Offer to go deeper or move on, and follow their lead. No quizzes. No pacing theater.”

**teach: how와 why를 불러 하나의 쉬운 설명으로 엮습니다.** [[#참고문헌 4|4)]]

why의 확신 표현은 조사 결과라서 바꾸지 않습니다. 상대가 아는 것은 대화에서 읽고 퀴즈로 캐내지 않습니다.

원문: “A feature with a long bug tail keeps most of its story there, so don't reconstruct it from your transcripts alone.”

**recall: 맥락은 내 대화 기록과 공유 기록 두 곳에 있습니다.** [[#참고문헌 5|5)]]

대화 기록은 보조 에이전트 여러 개가 나눠 읽고 공유 기록은 자료원마다 조사원이 따로 봅니다. 공유 기록 조사는 기본값입니다.

원문: “You own the resume point. Read the prior trail, don't redo it.”

**Session pickup: 대화나 브랜치 하나를 이어받을 때 씁니다.** [[#참고문헌 6|6)]]

한 일과 정한 것은 흔적을 믿고 다시 하지 않습니다. 이전 에이전트가 통과했다고 한 보고는 증거가 아니므로 실제 결과물로 확인합니다.

## 무엇을 근거로 무엇을 돌려주나

| 이름 | 언제 | 근거 | 띄우는 것 | 돌려주는 것 |
| --- | --- | --- | --- | --- |
| how | 코드가 어떻게 돌아가는지, 새 코드를 어디에 둘지 | 지금의 코드 | 읽기 전용 보조 에이전트 하나 | 처음 온 선배 엔지니어용 구조 설명 |
| why | 왜 이렇게 만들었는지, 회귀, 사후 분석, 기준값 | 커밋, PR 토론, 그 밖의 기록 | 본문에 지시 없음 | 인용, 추론 표시, 답하지 못한 것 |
| teach | 요약으로는 부족할 때 | how와 why가 찾은 것 | how와 why 스킬 | 짧은 답부터 깊어지는 대화형 설명과 한 부분씩 쌓는 그림 |
| recall | 지난 작업을 다시 시작할 때 | 내 대화 기록, 공유 기록, git 상태 | 대화 기록을 나눠 읽는 보조 에이전트 여러 개, 자료원별 조사원 | 요약, 태그 단 줄기, 문제, 다음 할 일 |
| Session pickup | 대화나 브랜치 하나를 이어받을 때 | 이전 작업의 흔적 | 긴 기록을 읽는 보조 에이전트 | 멈춘 곳, 물려받은 것과 다시 한 것, 재개 지점, 결과 |
| Investigation | poteto-mode에 읽기만 하는 질문 | 코드, 동기 질문이면 why | why 스킬 | 출처를 단 설명이나 장단점 표를 붙인 추천 |

## recall 브리프의 상태 태그

줄기마다 아래 태그를 정확히 하나 붙입니다. 태그 없는 줄기는 아직 다 쓴 것이 아닙니다. [[#참고문헌 7|7)]]

| 태그 | 뜻 |
| --- | --- |
| `[merged #N]` | N번 PR로 합쳐졌다. |
| `[open PR #N]` | N번 PR이 열려 있다. |
| `[in flight <branch>]` | 그 브랜치에서 진행 중이다. |
| `[verified, uncommitted]` | 확인했지만 커밋하지 않았다. |
| `[reverted #N]` | N번으로 들어갔다가 되돌려졌다. |
| `[planned, not started]` | 계획만 있고 시작하지 않았다. |

Claude Code에서는 대화 기록이 `~/.claude/projects/<slug>/<session>.jsonl`에 있습니다. slug는 경로의 `/`와 `.`을 `-`로 바꾼 이름입니다. 가장 최근 파일이 지금 대화이고 보조 에이전트 대화는 `<session>/subagents/`에 있습니다. [[#참고문헌 8|8)]]

## 배경지식

Tan이 이 개념을 참고했다는 뜻이 아닙니다. 원칙을 이해하는 데 도움이 되는 연관 개념입니다.

- **프로그램 이해.** 전문 개발자 78명의 3,148시간을 기록한 연구에서 개발자는 평균 약 58%의 시간을 코드를 읽고 이해하는 데 썼습니다. [[#참고문헌 10|10)]]
- **설계 근거 기록.** Nygard는 결정의 동기를 모르면 맹목적으로 받아들이거나 맹목적으로 바꿀 수밖에 없다며 아키텍처 결정 기록(ADR)을 제안했습니다. `git blame`은 각 줄을 마지막으로 바꾼 커밋을 보여 주지만 지워지거나 대체된 줄은 알려 주지 않습니다. pstack 원문에는 두 말이 나오지 않습니다. [[#참고문헌 11|11)]] [[#참고문헌 12|12)]]
- **인출 연습.** 떠올려 쓰는 시험을 본 학생이 다시 읽은 학생보다 2일·1주 뒤에 훨씬 많이 기억했습니다. pstack의 teach가 퀴즈를 금하는 것은 목표가 오래 기억하기가 아니라 지금 이해하기이기 때문으로 읽힙니다(해석). [[#참고문헌 13|13)]]

## 비용과 한계

**원문** 가이드는 “`/how` first is cheaper than the second bug.”라며 이 단계를 건너뛰지 말라고 합니다. 그러면서도 teach는 작은 변경이면 how와 why 가운데 하나로 충분할 수 있다고 하고(“Match the size to the question.”), recall은 필요한 만큼만 읽고 사용자가 상태를 다 줬으면 조사를 건너뜁니다. [[#참고문헌 9|9)]] [[#참고문헌 4|4)]] [[#참고문헌 5|5)]]

**해석** 잘 아는 코드의 한 줄 수정에는 기다리는 시간이 수정보다 길 수 있습니다. 돌아온 설명은 주 대화의 컨텍스트 창을 차지합니다. how는 결과를 크게 고쳐 쓰지 않으므로 보조 에이전트의 오독도 그대로 전달될 수 있습니다. 기록이 빈약한 저장소에서 why는 “기록에 없다”는 답만 돌려줄 수 있습니다.

판단 단계에서 물을 것: 내가 이 코드를 이미 이해한다고 말하려면 무엇을 확인해야 할까? why가 기록에 이유가 없다고 답하면 고쳐도 된다는 근거는 어디서 찾을까?

[수업](../lessons/0009-pstack-understand-first.html) · [수업 질문](../lessons/0009-pstack-understand-first.html#recall) · [HTML 복습 노트](../reference/0009-pstack-understand-first.html) · [전체 목차](../reference/pstack-course.html) · [용어집](../reference/pstack-glossary.html)

## 참고문헌

### 참고문헌 1

**네 가지 입구**  
“pstack gives you four ways in.” · pstack은 네 가지 입구를 준다.  
5번째 줄의 첫째 문장. 네 스킬 소개는 둘째부터 다섯째 문장, 본문 인용은 여섯째·일곱째 문장. [docs/guide/03-understand.md](../01-originals/cursor--pstack/files/pstack/docs/guide/03-understand.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/03-understand.md#L5)

### 참고문헌 2

**how 전문**  
“Explore the codebase to answer "how does X work?" questions.” · “X는 어떻게 동작하나?”에 답하려고 코드베이스를 탐색하라.  
9번째 줄. 머리말 설명은 3번째 줄, 모호한 범위는 11번째 줄, 1단계와 지시문은 15번째 줄부터 17번째 줄까지, 2단계는 21번째 줄. [skills/how/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/how/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/how/SKILL.md#L1-L21)

### 참고문헌 3

**why 전문**  
“Answer from the record, not the code” · 코드가 아니라 기록에서 답하라.  
9번째 줄 첫 문장의 앞부분. 머리말 설명은 3번째 줄, 본문은 9번째 줄 두 문장이 전부다. [skills/why/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/why/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/why/SKILL.md#L1-L9)

### 참고문헌 4

**teach의 다섯 단계**  
“Listing functions and constants is reference, not teaching.” · 함수와 상수 나열은 참고 자료이지 가르침이 아니다.  
15번째 줄 3단계의 여섯째 문장. 단계는 13번째 줄부터 17번째 줄까지. 본문 인용은 16번째 줄의 첫째부터 넷째 문장과 13번째 줄 둘째 문장의 끝부분, 크기를 맞추라는 문장은 14번째 줄의 넷째·다섯째 문장. [skills/teach/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/teach/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/teach/SKILL.md#L13-L17)

### 참고문헌 5

**recall의 두 기록**  
“Keep it tight and on-topic.” · 짧게, 주제에서 벗어나지 않게 하라.  
11번째 줄의 첫째 문장. 필요한 만큼 읽고 멈추라는 말은 둘째 문장, 상태를 다 받으면 조사를 건너뛰는 규칙은 17번째 줄의 마지막 문장. 본문 인용은 13번째 줄의 첫째부터 셋째 문장과 다섯째 문장, Cursor의 대화 기록 경로는 15번째 줄. [skills/recall/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/recall/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/recall/SKILL.md#L9-L17)

### 참고문헌 6

**Session pickup 플레이북 전문**  
“The prior trail is authoritative input. Resist the bias to re-derive it.” · 이전 흔적은 믿을 만한 입력이다. 다시 따져 내려는 버릇을 눌러라.  
6번째 줄 2단계의 셋째·넷째 문장. 책임 한 줄은 3번째 줄, 단계는 5번째 줄부터 9번째 줄까지, 본문 인용은 7번째 줄의 셋째 문장과 9번째 줄의 둘째 문장, 답은 11번째 줄. [skills/poteto-mode/playbooks/session-pickup.md](../01-originals/cursor--pstack/files/pstack/skills/poteto-mode/playbooks/session-pickup.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/poteto-mode/playbooks/session-pickup.md#L1-L11)

### 참고문헌 7

**recall의 출력 계약**  
“Lead with the capsule, then the thread status, then the problems, then the next move.” · 요약을 먼저, 그다음 줄기의 상태, 문제, 다음 할 일 순서로 써라.  
26번째 줄의 첫째 문장. 네 부분은 28번째 줄부터 31번째 줄까지, 상태 태그는 29번째 줄, 덧붙인 규칙은 33번째 줄. [skills/recall/SKILL.md](../01-originals/cursor--pstack/files/pstack/skills/recall/SKILL.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/skills/recall/SKILL.md#L24-L35)

### 참고문헌 8

**Claude Code의 대화 기록 경로**  
“Read only this workspace's folder.” · 이 작업공간의 폴더만 읽어라.  
57번째 줄(표의 대화 기록 행) 오른쪽 칸의 마지막 문장. 경로, slug 규칙, 지금 대화, 보조 에이전트 폴더는 같은 칸의 앞 문장들. [docs/harness/claude-code.md](../01-originals/cursor--pstack/files/pstack/docs/harness/claude-code.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/harness/claude-code.md#L57)

### 참고문헌 9

**건너뛰지 말라는 함정**  
“don't skip this page's skills because "the agent will read the code anyway."” · 에이전트가 어차피 코드를 읽는다며 이 장의 스킬을 건너뛰지 마라.  
77번째 줄의 첫째 문장. 증상을 고친다는 문장은 둘째 문장, 비용 비교는 셋째 문장. [docs/guide/03-understand.md](../01-originals/cursor--pstack/files/pstack/docs/guide/03-understand.md) · [인용 위치 열기](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/03-understand.md#L77)

### 참고문헌 10

**프로그램 이해에 드는 시간**  
“Our study finds that on average developers spend ∼58 percent of their time on program comprehension activities” · 개발자는 평균 약 58%의 시간을 프로그램 이해 활동에 쓴다.  
Xin Xia, Lingfeng Bao, David Lo, Zhenchang Xing, Ahmed E. Hassan, Shanping Li, “Measuring Program Comprehension: A Large-Scale Field Study with Professionals,” *IEEE Transactions on Software Engineering* 44(10), 951–976, 2018. 초록. [DOI 10.1109/TSE.2017.2734091](https://doi.org/10.1109/TSE.2017.2734091) · [저자 공개 PDF](https://xin-xia.github.io/publication/TSE17.pdf)

### 참고문헌 11

**결정의 동기를 남기는 글**  
“One of the hardest things to track during the life of a project is the motivation behind certain decisions.” · 프로젝트를 하는 동안 추적하기 가장 어려운 것 하나는 특정 결정의 동기다.  
Michael Nygard, “Documenting Architecture Decisions,” Cognitect 블로그, 2011-11-15. Context 절. [글 열기](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)

### 참고문헌 12

**git blame 공식 문서**  
“The report does not tell you anything about lines which have been deleted or replaced” · 이 보고는 지워지거나 대체된 줄에 대해서는 아무것도 알려 주지 않는다.  
git 공식 문서 git-blame, DESCRIPTION 절. [문서 열기](https://git-scm.com/docs/git-blame)

### 참고문헌 13

**시험이 기억을 늘린다**  
“Testing is a powerful means of improving learning, not just assessing it.” · 시험은 배운 것을 재는 데 그치지 않고 학습을 늘리는 강력한 수단이다.  
Henry L. Roediger III, Jeffrey D. Karpicke, “Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention,” *Psychological Science* 17(3), 249–255, 2006. 초록의 마지막 문장. [DOI 10.1111/j.1467-9280.2006.01693.x](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
