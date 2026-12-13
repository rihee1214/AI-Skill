# 에이전트 스킬 읽기 자료

## Knowledge

- [Lauren Tan의 pstack README](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/README.md) · [보관본](01-originals/cursor--pstack/files/pstack/README.md)
  pstack을 만든 이유를 저자가 1인칭으로 밝힌 가장 직접적인 자료입니다. 첫 세 문단(목표와 철학), ‘principles’ 절(원칙 24개 표), ‘why are there no planning skills?’ 절을 볼 때 씁니다.
- [pstack 가이드 8장 · Steer with principle names](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/08-principles.md) · [보관본](01-originals/cursor--pstack/files/pstack/docs/guide/08-principles.md)
  원칙을 어떻게 쓰라고 하는지(이름으로 방향을 바꾸기, 바뀐 결정 밝히기)와 다섯 묶음이 각각 정하는 것을 저자 쪽에서 설명합니다. 원칙 과정의 목차를 정할 때 씁니다.
- [pstack 가이드 전체](https://github.com/cursor/plugins/blob/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack/docs/guide/README.md) · [보관본](01-originals/cursor--pstack/files/pstack/docs/guide/)
  저자 쪽에서 쓴 사용 안내서 10장입니다. 2장(poteto-mode로 일 맡기기)은 구조 개관의 1차 자료이고, 3~7장과 9장은 도구 편 6~12장의 1차 자료입니다. 장마다 실제로 보낼 수 있는 예시 요청이 실려 있습니다.
- [Claude Code 대응표](01-originals/cursor--pstack/files/pstack/docs/harness/claude-code.md)
  스킬 속 Cursor 이름(Task, readonly, cloud 등)을 Claude Code 이름으로 바꿔 읽는 표입니다. 이 작업공간처럼 Claude Code에서 pstack을 쓸 때 봅니다.
- [poteto-help 원문](01-originals/cursor--pstack/files/pstack/skills/poteto-help/SKILL.md)
  상황별로 어떤 스킬을 쓸지, 플레이북을 고르는 말, 일이 틀어졌을 때의 처방을 표로 모은 안내 스킬입니다. 스킬 카탈로그를 대조할 때 씁니다.
- [poteto-mode 원문](01-originals/cursor--pstack/files/pstack/skills/poteto-mode/SKILL.md)
  원칙 목록과 반드시 지킬 규칙이 들어 있는 pstack의 입구 스킬입니다. 원칙이 에이전트 행동으로 이어지는 지점을 확인할 때 씁니다.
- 원칙 스킬 24개 · [skills/principle-*](01-originals/cursor--pstack/files/pstack/skills/)
  1~5장의 1차 자료입니다. 각 장에서 해당 원칙의 SKILL.md를 직접 읽습니다.
- [ESLint의 Core Concepts](https://eslint.org/docs/latest/use/core-concepts/)
  린트가 무엇인지 확인할 때 참고합니다. 원칙 encode-lessons-in-structure를 읽을 때 배경지식으로 씁니다.

## Background knowledge (2026-12-13 2차 개정)

각 장의 ‘배경지식’ 상자에서 쓴 소프트웨어 공학 자료입니다. Tan이 이 자료를 참고했다는 뜻이 아니라, 원칙을 이해하고 판단 단계에서 비용을 따질 때 쓰는 연관 자료입니다. 장별 에이전트가 원문을 열어 인용을 확인했습니다.

- [E.W. Dijkstra, On the role of scientific thought (EWD447, 1974)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD04xx/EWD447.html)
  '관심사 분리'라는 말이 처음 나온 글. 구조를 층으로 나누는 이유를 설명할 때 씁니다.
- [Martin Fowler, Front Controller (PoEAA 카탈로그)](https://martinfowler.com/eaaCatalog/frontController.html)
  단일 입구와 라우팅 구조. 구조 개관의 배경지식입니다.
- [Stanford Encyclopedia of Philosophy · Karl Popper](https://plato.stanford.edu/entries/popper/)
  반증 가능성(3절). attack-the-premise, prove-it-works처럼 가설을 시험하는 원칙을 읽을 때 씁니다.
- [Ward Cunningham, The WyCash Portfolio Management System (OOPSLA '92)](http://c2.com/doc/oopsla92.html)
  기술 부채 비유의 원출처.
- [Rob Pike, Notes on Programming in C (1989)](https://www.lysator.liu.se/c/pikestyle.html)
  Rule 5 "Data dominates". 자료 구조를 먼저 정하라는 원칙의 배경.
- [Sadowski 외, Lessons from Building Static Analysis Tools at Google (CACM 2018)](https://research.google/pubs/lessons-from-building-static-analysis-tools-at-google/)
  검사를 늘릴 때 오탐과 신뢰가 무너지는 과정. 판단 단계의 "검사를 더하는 비용" 논의에 씁니다.
- [Anthropic, Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
  LLM 평가 설계와 채점 방법. 평가 플레이북과 비교할 때 씁니다.
- [Principles behind the Agile Manifesto](https://agilemanifesto.org/principles.html)
  회고(12번째 원칙)와 단순함 원칙.
- [Dijkstra, EWD 1036 (1988)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD10xx/EWD1036.html)
  코드 줄 수를 '써 버린 줄'로 보는 관점. 개관과 1장의 배경지식.
- [Martin Fowler, Writing Software Patterns](https://martinfowler.com/articles/writingPatterns.html)
  이름이 설계 어휘가 되는 이유. 원칙 이름으로 방향을 바꾸는 장치를 읽을 때 씁니다.
- [Martin Fowler, Definition Of Refactoring](https://martinfowler.com/bliki/DefinitionOfRefactoring.html)
  리팩터링을 '관찰할 수 있는 동작을 바꾸지 않는 구조 변경'으로 정의한 원전.
- [Kent Beck, Canon TDD](https://newsletter.kentbeck.com/p/canon-tdd)
  TDD를 만든 사람이 직접 정리한 다섯 단계. Superpowers 3장(인터페이스 결정과 구현 결정을 나누는 배경)과 6장(계산값을 기대값에 복사하기, 통과시키며 리팩터링 섞기를 실수로 꼽음)에서도 쓴다.
- [Alexis King, Parse, don’t validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)
  경계에서 파싱하고 안에서는 타입을 믿는다는 생각. boundary-discipline·type-system-discipline의 배경지식.
- [RFC 9110 §9.2.2 Idempotent Methods](https://www.rfc-editor.org/rfc/rfc9110.html#section-9.2.2)
  멱등성의 표준 정의와 재시도.
- [Stripe API, Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
  멱등성 키로 재시도를 안전하게 만드는 실제 API 문서.
- [Software Engineering at Google 12장 Unit Testing](https://abseil.io/resources/swe-book/html/ch12.html)
  공개 API로 테스트하기, 바뀌지 않는 테스트. test-behavior·tdd의 배경지식.
- [Andreas Zeller, The Debugging Book · Introduction to Debugging](https://www.debuggingbook.org/html/Intro_Debugging.html)
  결함·감염·실패의 사슬. fix-root-causes의 배경지식. Superpowers 7장 systematic-debugging의 배경지식(과학적 방법, 원인·결과의 사슬, 증상 수정, 진단 확인)으로도 쓴다.
- [Brendan Gregg, Active Benchmarking](https://www.brendangregg.com/activebenchmarking.html)
  측정하는 동안 분석해 제한 요인 찾기. explain-the-number·benchmark-checklist.
- [Anthropic Engineering, Effective context engineering for AI agents (2025)](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
  컨텍스트 부패, 컨텍스트를 한정된 예산으로 보기, 요약을 돌려주는 보조 에이전트. guard-the-context-window의 배경지식. Superpowers 5장: context rot과 보조 에이전트의 요약 반환. SDD가 작업마다 새 보조 에이전트를 쓰는 이유의 배경.
- [Amazon 2015 주주 서한 (Bezos)](https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm)
  일방향 문·양방향 문 비유. never-block-on-the-human, figure-it-out의 배경지식.
- [Michael Nygard, Documenting Architecture Decisions (2011)](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — 결과(Consequences) 절에 좋은 결과만이 아니라 모든 결과를 적는다. 판단 단계 개관의 배경지식.
  결정의 동기가 사라지는 이유와 ADR 형식. why 스킬의 배경지식.
- [Xia et al., Measuring Program Comprehension (IEEE TSE 2018)](https://doi.org/10.1109/TSE.2017.2734091)
  개발 시간 중 코드 이해가 차지하는 몫을 실측한 현장 연구.
- [Roediger & Karpicke, Test-Enhanced Learning (Psychological Science 2006)](https://doi.org/10.1111/j.1467-9280.2006.01693.x)
  시험 효과. 복습 질문 설계의 근거로도 씁니다.
- [Martin Fowler, Is Design Dead?](https://martinfowler.com/articles/designDead.html)
  사전 설계와 진화 설계의 균형. architect·Prototype을 판단할 때.
- [Martin Fowler, Design Stamina Hypothesis](https://martinfowler.com/bliki/DesignStaminaHypothesis.html) — Fowler 스스로 시험하기 어려운 ‘가설’이라 부른다. 판단 단계 개관에서 ‘확인한 결과’ 층이 비어 있는 이유를 설명할 때 쓴다.
  설계 보상선. 판단 단계에서 "사전 설계가 손해인 때"를 따질 출발점.
- [Google SRE 책 1장 Introduction](https://sre.google/sre-book/introduction/)
  Emergency Response 절의 플레이북과 MTTR, 플레이북의 한계.
- [Lisanne Bainbridge, Ironies of Automation (Automatica 1983)](https://doi.org/10.1016/0005-1098(83)90046-8)
  자동화된 시스템에서 사람의 감시와 개입이 왜 더 어려워지는지. 무인 실행의 비용을 따질 때.
- [NIST SP 800-92 Guide to Computer Security Log Management](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf)
  로그 무결성, 덧붙이기 전용 권한.
- [Martin Fowler, Yagni (2015)](https://martinfowler.com/bliki/Yagni.html)
  덜 만들기가 통하는 조건(고치기 쉬운 코드). laziness·subtract의 비용을 따질 때.
- [Ousterhout & Martin, A Philosophy of Software Design vs Clean Code](https://github.com/johnousterhout/aposd-vs-clean-code)
  메서드 길이, 깊은 인터페이스, 인지 부하를 두고 두 저자가 나눈 토론. minimize-reader-load의 비용을 판단할 때.
- [George A. Miller, The Magical Number Seven (1956)](https://psychclassics.yorku.ca/Miller/)
  작업 기억 한계의 고전 원문.
- [Dijkstra, Notes on Structured Programming (EWD249, 1970)](https://www.cs.utexas.edu/~EWD/transcriptions/EWD02xx/EWD249/EWD249.html)
  “테스트는 버그가 있음을 보일 뿐 없음을 보이지 못한다”의 원출처. 테스트와 형식 검증을 다룰 때 씁니다.
- [Newcombe 외, Use of Formal Methods at Amazon Web Services (2014)](https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf)
  실무에서 TLA+를 쓴 효과와 비용을 담은 1차 보고. 판단 단계의 비용 논의에 씁니다.
- [Harel & Naamad, The STATEMATE Semantics of Statecharts (ACM TOSEM 1996)](https://chess.eecs.berkeley.edu/design/2009/discussion/Pdf/p293-harel.pdf)
  상태 차트를 만든 사람이 쓴 계층·직교 상태 설명. 3장과 10장의 배경지식.

## Wisdom (Communities)

- [cursor/plugins 저장소의 이슈와 PR](https://github.com/cursor/plugins)
  저자는 README에서 포크와 PR을 환영한다고 밝혔습니다. 원칙의 해석이나 적용에 대해 실제 사용자와 저자 쪽 반응을 볼 수 있는 곳입니다.

## Gaps

- **저자의 발표 「All Code Is Slop (Except Mine)」 원본.** 원칙 encode-lessons-in-structure와 같은 생각(에이전트의 실수를 글이 아니라 린트·타입·검사로 막기)을 저자가 발표에서 설명했다고 알려져 있습니다. 하지만 지금 찾은 것은 [AI EngineerGuide 요약](https://aiengineerguide.com/til/all-code-is-slop-except-mine-by-lauren-tan/), [SozAI 자동 자막](https://sozai.app/transcript/all-code-is-slop-lauren-tan-spacexsi/) 같은 제3자 자료뿐이고, 요약마다 수치도 다릅니다. 영상 원본을 확인하기 전에는 수업 근거로 쓰지 않습니다.

## Matt Pocock Skills (2026-12-13 과정 시작)

- [Matt Pocock Skills README](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/README.md) · [보관본](01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/README.md)
  저자가 1인칭으로 동기를 밝힌 1차 자료. “Why These Skills Exist”의 네 실패, Summary, Reference 절(27개)을 볼 때 쓴다.
- [ask-matt SKILL.md](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/engineering/ask-matt/SKILL.md) · [보관본](01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/skills/engineering/ask-matt/SKILL.md)
  주 흐름, 진입로, 단계 경계(Continue·/clear·/handoff·하위 에이전트·/compact)가 모인 안내 스킬. 스킬들이 어떤 순서로 이어지는지 볼 때 쓴다.
- [SCOPE.md](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/SCOPE.md)와 [.out-of-scope/](01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/.out-of-scope/)
  무엇을 받지 않는지와 그 이유. 판단 단계의 출발점으로 쓴다.
- [Martin Fowler, UbiquitousLanguage (2006)](https://martinfowler.com/bliki/UbiquitousLanguage.html)
  공통 언어 배경지식. Pocock이 직접 인용한 것은 Evans의 책이고, 이 글은 개념 설명을 돕는 보조 자료다.
- [grilling 문서 페이지](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/productivity/grilling.md) · [보관본](01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/productivity/grilling.md)
  설계 나무, 라운드, 사실과 결정, 흔한 질문(상한, 하나씩 묻기, 불러오기 실패). Matt 1장의 1차 자료.
- [Python graphlib 문서](https://docs.python.org/3/library/graphlib.html)
  위상 정렬과 get_ready()/done(). Matt 1장 배경지식(라운드를 이해하는 데 도움이 되는 연관 개념).
- [Martin Fowler, BoundedContext (2014)](https://martinfowler.com/bliki/BoundedContext.html)
  큰 모델을 맥락으로 나누고 관계를 context map으로 그린다. Matt 2장 GLOSSARY-MAP.md 이해를 돕는 배경지식. Pocock은 이 글을 인용하지 않는다.
- [Wikipedia, Simplified Technical English](https://en.wikipedia.org/wiki/Simplified_Technical_English)
  ASD-STE100 개요. 공식 사이트가 자동 접근을 막아 대신 확인한 보조 자료(Matt 2장 용어 표).
- [Matt Pocock, domain-modeling 안내 문서](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/docs/engineering/domain-modeling.md) · [보관본](01-originals/mattpocock--skills/2026-12-02--fe3b143d813e/files/docs/engineering/domain-modeling.md)
  Matt 2장의 1차 추천 자료.
- [Don Wells, Create a Spike Solution (ExtremeProgramming.org, 1999)](http://www.extremeprogramming.org/rules/spike.html)
  질문 하나만 다루고 버릴 것을 전제로 하는 XP의 스파이크. Matt 3장 prototype의 배경지식. (https 인증서 오류로 http로 열람, 2026-12-13) Superpowers 2장 brainstorming의 스파이크 예외에도 쓴다.
- [Danilo Sato, Parallel Change (martinfowler.com bliki, 2014-05-13)](https://martinfowler.com/bliki/ParallelChange.html)
  확장·이전·축소 세 단계로 호환되지 않는 인터페이스 변경을 안전하게 하는 패턴. Matt 4장 배경지식(Pocock의 expand–contract와 연관, 원문이 인용하지는 않음).
- [Firefox Source Docs, Triage for Bugzilla](https://firefox-source-docs.mozilla.org/bug-mgmt/policies/triage-bugzilla.html)
  새 버그를 정해진 순서로 분류하는 Mozilla의 운영 문서. Matt 5장 triage의 배경지식(심화).
- [Martin Fowler, TestDrivenDevelopment](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
  TDD 세 단계와 “셋째 단계(리팩터링)를 소홀히 하는 것이 가장 흔한 실패”라는 문장. Matt 6장에서 tdd가 리팩터링을 code-review로 옮긴 선택과 대조할 때 쓴다. Superpowers 6장: 테스트 먼저의 두 이득(스스로 시험하는 코드, 인터페이스 먼저 생각하기).
- [Andreas Zeller, The Debugging Book · Reducing Failure-Inducing Inputs](https://www.debuggingbook.org/html/DeltaDebugger.html)
  델타 디버깅과 1-최소 입력(남은 글자 하나하나가 실패에 필요함). Matt 7장 diagnosing-bugs 2단계 최소화의 배경지식.
- [Martin Fowler, CodeSmell (2006)](https://martinfowler.com/bliki/CodeSmell.html)
  코드 냄새의 정의(“surface indication…”, 늘 문제인 것은 아님). Matt 8장 code-review 냄새 기준선의 배경. 원문은 『Refactoring』 3장을 직접 출처로 든다.
- [Google Engineering Practices, The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html)
  코드 건강을 낫게 하면 승인, 스타일 가이드는 절대적 권위, “Nit:” 표시. Pocock이 인용하지 않은 연관 자료(Matt 8장). Superpowers 8장에서도 쓴다(“Technical facts and data overrule opinions”).
- [git-diff 공식 문서](https://git-scm.com/docs/git-diff)
  `A...B`가 `$(git merge-base A B) B`와 같다는 정의(Matt 8장 고정점).
- [Michael Feathers, Seams (Working Effectively with Legacy Code 발췌, InformIT, 2005)](https://www.informit.com/articles/article.aspx?p=359417&seqNum=2)
  seam의 원정의(“그 자리를 고치지 않고도 동작을 바꿀 수 있는 곳”)와 테스트용 하위 클래스 예. Matt 9장 codebase-design의 경계·어댑터 원칙을 읽을 때.
- [John Lunney, Sue Lueder, Postmortem Culture: Learning from Failure (Google SRE 책 15장)](https://sre.google/sre-book/postmortem-culture/)
  비난 없는 사후 분석, 사람이 아니라 시스템과 절차를 고친다는 원칙, 사고 전에 정하는 작성 기준. Matt 10장 retro의 배경지식.
- [Bjork & Bjork, Introducing Desirable Difficulties Into Practice and Instruction (In Their Own Words, STP 2023)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-introducing-desirable-difficulties-into-practice-and-instruction-bjork-and-bjork.pdf)
  바람직한 어려움 네 가지(조건 바꾸기·섞기·간격·시험), 배경지식이 없으면 바람직하지 않은 어려움이 된다는 단서, 저장 강도와 인출 강도. Matt 11장 teach의 배경지식.

## Superpowers (2026-12-14 과정 시작)

- [Superpowers README](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/README.md) · [보관본](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/README.md)
  기본 흐름 일곱 단계와 철학 네 줄, 스킬 목록. 과정 전체의 출발점(개관·구조).
- [Superpowers RELEASE-NOTES](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md) · [보관본](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md)
  판마다 무엇을 왜 바꿨는지와 시험 수치. 각 장의 “설계 이력” 심화의 1차 자료.
- [Jesse Vincent, "Superpowers: How I'm using coding agents in October 2025"](https://blog.fsck.com/2025/10/09/superpowers/)
  원 발표 글. 압박 시나리오 두 개와 Cialdini 원칙을 쓴 이유, 지난 대화 메모 2,249개로 스킬을 점검한 일이 실려 있다. 2025년 글이라 워크트리 시점과 새 스킬 기여 방침이 지금과 다르다. (Superpowers 개관)
- [Bill Venners, "Orthogonality and the DRY Principle" (Artima, 2003-03-10)](https://www.artima.com/articles/orthogonality-and-the-dry-principle)
  Dave Thomas가 직접 설명한 DRY. "지식"이 코드보다 넓다는 점을 짚을 때 쓴다. (Superpowers 개관 배경지식)
- [Superpowers docs/porting-to-a-new-harness.md](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/porting-to-a-new-harness.md)
  시작 안내가 왜 연동의 전부인지, 훅이 없는 하네스가 무엇을 갖춰야 하는지(Part 1–3, 부록 A 하네스 표)를 적은 이식 안내서. (Superpowers 구조와 흐름)
- [Anthropic, Claude Code "Hooks reference"](https://code.claude.com/docs/en/hooks)
  SessionStart matcher와 additionalContext가 들어가는 방식의 1차 자료. (Superpowers 구조와 흐름 배경지식)
- [Anthropic, Agent Skills 개요](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
  스킬이 이름과 description, 본문, 딸린 파일의 세 층으로 필요할 때 컨텍스트에 들어오는 방식(progressive disclosure)을 설명한다. (Superpowers 1장 배경지식, 2026-12-14 확인)
- [Superpowers brainstorming 재작성 설계 문서(2026-10-05)](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-10-05-brainstorming-rebuild-design.md)
  작성자가 brainstorming의 목표, 피하려 한 것, 처음 40단어 프롬프트를 직접 적은 짧은 문서. (Superpowers 2장)
- [Superpowers 시각 보조 도구 리팩터 설계 문서(2026-02-19)](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-02-19-visual-brainstorming-refactor-design.md)
  브라우저는 보여 주고 터미널에서 말하도록 나눈 이유. (Superpowers 2장)
- [Git 공식 문서 git-worktree](https://git-scm.com/docs/git-worktree)
  연결된 워크트리의 구조와 add, remove, prune 규칙. (Superpowers 4장 배경지식)
- [Git 공식 문서 git-check-ignore](https://git-scm.com/docs/git-check-ignore)
  무시 여부 검사와 종료 코드 0, 1, 128. (Superpowers 4장 배경지식)
- [Superpowers docs/superpowers/specs/2026-04-06-worktree-rototill-design.md](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-04-06-worktree-rototill-design.md)
  하네스 도구 우선, 만든 쪽이 정리한다는 원칙, 시험 6번 중 2번 → 50번 중 50번의 설계 기록. (Superpowers 4장)
- [Martin Fowler, CircuitBreaker (martinfowler.com bliki, 2014-03-06)](https://martinfowler.com/bliki/CircuitBreaker.html)
  실패가 문턱에 이르면 호출을 끊는 패턴. SDD 수정 루프의 다섯 라운드 상한("five-round circuit breaker")을 이해하는 배경으로 쓴다. (Superpowers 5장 배경지식)
- [Superpowers tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/tests/systematic-debugging/pressure-scenarios/CREATION-LOG.md)
  작성자가 자기 합리화를 막으려고 고른 말투·구조와 압박 시험을 직접 기록한 문서. 7장의 "왜 이렇게 썼나" 1차 자료. (Superpowers 7장)
- [Google Engineering Practices, How to handle reviewer comments](https://google.github.io/eng-practices/review/developer/handling-comments.html)
  리뷰어가 무엇을 요청하는지 이해했는지 먼저 묻고, 답글보다 코드를 분명히 고치라는 지침. (Superpowers 8장 receiving-code-review 배경지식)
- [Superpowers skills/writing-skills/references/testing-skills-with-subagents.md](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/writing-skills/references/testing-skills-with-subagents.md)
  압박 일곱 종류, 시나리오 요소, 메타 시험, TDD 스킬을 여러 번 다듬은 기록이 있는 스킬 시험 안내. (Superpowers 9장)
- [Superpowers docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md](01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-06-10-positive-instruction-redesign-design.md)
  금지형과 긍정형 지시를 미세 시험으로 비교한 수치와 그 결과에서 끌어낸 원칙. (Superpowers 개관·9장)
- [Meincke 외(2025), "Call Me A Jerk: Persuading AI to Comply with Objectionable Requests", SSRN 5357179](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5357179)
  설득 원칙 일곱이 GPT-4o mini가 거절해야 할 요청을 따르는 비율을 33.3%에서 72.0%로 올린 실험. writing-skills가 강한 말투의 근거로 인용한다. (Superpowers 9장)
- [Wharton GAIL, "Persuading Large Language Models to Comply with Objectionable Requests"(2026-05-19)](https://gail.wharton.upenn.edu/research-and-insights/persuading-llms-objectionable-requests/)
  추론 모델 셋으로 다시 잰 후속 연구(35.3%→51.3%). 원문은 인용하지 않는다. (Superpowers 9장)
