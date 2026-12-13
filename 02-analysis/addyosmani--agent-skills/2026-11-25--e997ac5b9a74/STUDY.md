# Addy Osmani Agent Skills 학습 안내

전체 개발 과정의 품질 기준과 단계별 지시를 비교·선별하기 위해 수집한 자료다. 공통 Agent Skills 규격 자체가 아니라 제작자의 실무 워크플로 구현 사례다.

## 목차

- [목적과 버전](#목적과-버전)
- [읽는 순서](#읽는-순서)
- [주요 학습 관점](#주요-학습-관점)
- [스킬 목록](#스킬-목록)
- [선별 상태](#선별-상태)

## 목적과 버전

공식 출처는 [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)다. 선언 버전은 0.6.18이며 고정 커밋과 파일별 해시는 sources.json 및 원본 MANIFEST.json을 기준으로 비교한다.

Superpowers와 함께 개발 단계의 연결을 비교하고, interview-me는 Grill Me와 질문 방식·종료 조건을 비교한다. 기존 학습 순위는 변경하지 않는다.

## 읽는 순서

1. 원본 README와 using-agent-skills로 전체 흐름과 스킬 선택 방식을 파악한다.
2. idea-refine, interview-me, spec-driven-development, planning-and-task-breakdown에서 요구사항을 명세와 작업으로 바꾸는 과정을 읽는다.
3. constraint-driven-development, incremental-implementation, test-driven-development, code-review-and-quality에서 품질 기준과 검증 절차를 비교한다.
4. 나머지 스킬은 실제 작업에 필요한 주제부터 상세 학습한다.

## 주요 학습 관점

- README는 DEFINE → PLAN → BUILD → VERIFY → REVIEW → SHIP 흐름과 10개 명령을 설명한다. 명령의 작동 방식은 설치 환경에 따라 다르다.
- interview-me는 한 번에 한 질문씩 의도를 확인한다. 사용자 응답을 받을 수 없는 CI·무인 작업과 구분하고, 신뢰도 표현을 통계적으로 검증된 확률로 받아들이지 않는다.
- constraint-driven-development는 프로젝트의 품질 하한을 CONSTRAINTS.md에 명시하고 검증 기준을 약화시켜 성공 처리하는 일을 막는 접근이다.
- README는 개별 스킬만 설치하면 저장소 공용 references가 누락될 수 있다고 설명한다. 이번에는 전체 저장소를 보관했으며 개인 스킬로 추출할 때 참조 경로를 다시 검증한다.
- 훅, 하위 에이전트, 자동 커밋 및 배포 절차는 해당 환경의 구현이다. 프로젝트 실행 정책으로 자동 채택하지 않는다.

## 스킬 목록

기계가 읽을 수 있는 목록과 원본 경로는 [CATALOG.json](CATALOG.json)에 있다.

- `accessibility-engineering`
- `api-and-interface-design`
- `browser-testing-with-devtools`
- `ci-cd-and-automation`
- `code-review-and-quality`
- `code-simplification`
- `constraint-driven-development`
- `context-engineering`
- `debugging-and-error-recovery`
- `deprecation-and-migration`
- `documentation-and-adrs`
- `doubt-driven-development`
- `frontend-ui-engineering`
- `git-workflow-and-versioning`
- `idea-refine`
- `incremental-implementation`
- `interview-me`
- `observability-and-instrumentation`
- `performance-optimization`
- `planning-and-task-breakdown`
- `security-and-hardening`
- `shipping-and-launch`
- `source-driven-development`
- `spec-driven-development`
- `test-driven-development`
- `using-agent-skills`

## 선별 상태

전체 파일과 스킬 목록을 확보했고 README 및 주요 두 스킬의 도입 지시를 확인했다. 26개 스킬 전체를 정밀 분석한 상태는 아니다. 개인 스킬 반영은 없으며 미검토 지시는 제외로 처리하지 않는다. [DECISIONS.md](DECISIONS.md)에 현재 판단을 기록한다.
