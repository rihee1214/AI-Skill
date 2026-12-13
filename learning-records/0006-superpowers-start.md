# Superpowers를 세 번째 과정으로 시작했다

2026-12-14, 학습자가 "superpowers도 동일하게 /teach 로 공부자료를 만들어줘"라고 요청했다. 학습 기준 원본은 같은 날 수집한 Superpowers 플러그인 7.1.0판(태그 v7.1.0, 커밋 522986da, Jesse Vincent·Prime Radiant, MIT)이다. 스킬은 15개다. 2026-12-02에 받아 둔 7.0.2판은 쓰지 않았다.

pstack·Matt 과정과 같은 형식으로 개관 두 편(0029 Vincent가 본 문제, 0030 구조와 흐름)과 이해 단계 9장(0031~0039)을 한 번에 썼다. 15개 스킬이 모두 한 장씩에 들어간다. 기본 흐름 순서대로 using-superpowers → brainstorming → writing-plans → 워크트리와 마무리 → 실행(SDD·executing-plans·병렬) → TDD → 디버깅 → 검증과 리뷰 → 스킬 작성과 진단이다. 장마다 옮긴 말이 달랐던 곳은 통일했다(task brief는 "작업 지시서", defense-in-depth는 "층마다 검증하기").

**Implications:** Superpowers는 앞의 두 컬렉션보다 "규칙을 어떻게 지키게 만드나"에 더 많은 장치를 쓴다(철칙, 위험 신호, 자기 합리화 표, 압박 시나리오, 설득 원칙). 학습자는 이제 같은 문제(계획, TDD, 리뷰, 디버깅)에 세 작성자가 내놓은 답을 견줄 수 있다. 판단 단계는 이 비교에서 시작하는 것이 좋다.

장을 쓰면서 원문끼리 어긋나는 곳을 여럿 찾았다. README의 "판단력 없는 신입" 구현자는 writing-plans 6.4.2판에서 "유능한 구현자"로 바뀌었다. 계획을 커밋하는지는 스킬과 scripts/sdd-repo가 서로 다르게 적는다. README는 TDD가 늘 적용된다고 하지만 SDD 본문에는 TDD 이름이 없다. positive-instruction 설계 문서는 아직 "Proposed"인데 그 결론은 이미 writing-skills에 들어갔다. 이런 곳은 각 장의 심화와 비용 상자에 남겼다.
