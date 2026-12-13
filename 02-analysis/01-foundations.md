# 1순위 Agent Skills와 Skill Creator 학습 안내

작성일: 2026-11-01

공통 파일 형식을 먼저 이해하고, 그 형식으로 좋은 스킬을 작성하고 평가하는 방법을 학습한다. 이번 Skill Creator 학습 대상은 Anthropic의 공개 구현이다.

## 목차

- [학습 순서](#학습-순서)
- [원본 보관 현황](#원본-보관-현황)
- [현재 상태](#현재-상태)

## 학습 순서

1. [Agent Skills 기본 구조](agentskills--agent-skills/2026-11-01--69ef37e9424c/STUDY.md): 필수 파일과 필드, 선택 폴더, 필요한 만큼 읽는 구조
2. [Skill Creator 주요 지시](anthropics--skill-creator/2026-11-01--ca45fc496a34/STUDY.md): 목적 파악, 작성, 평가, 피드백과 개선
3. [Agent Skills 선별 후보](agentskills--agent-skills/2026-11-01--69ef37e9424c/DECISIONS.md): 규격과 작성 원칙에서 가져올 것 검토
4. [Skill Creator 선별 후보](anthropics--skill-creator/2026-11-01--ca45fc496a34/DECISIONS.md): 공통 원칙과 환경 의존 절차 구분

## 원본 보관 현황

| 대상 | 고정 커밋 | 보관 범위 | 수집 정보 |
| --- | --- | --- | --- |
| Agent Skills | 83021e2be457 | 공식 저장소 전체 142개 파일 | [출처와 검증 기록](../01-originals/agentskills--agent-skills/2026-12-02--83021e2be457/SOURCE.md) |
| Anthropic Skill Creator | 6e83444fface | 공식 저장소 전체 463개 파일 | [출처와 검증 기록](../01-originals/anthropics--skill-creator/2026-12-02--6e83444fface/SOURCE.md) |

공식 출처는 [Agent Skills 사이트](https://agentskills.io/home), [Agent Skills 저장소](https://github.com/agentskills/agentskills), [Anthropic Skills 저장소](https://github.com/anthropics/skills)다. 수집본은 변경되는 main 링크 대신 커밋으로 고정했으며 파일별 Git blob 해시와 일치함을 확인했다.

## 현재 상태

- 공식 출처 확인과 원본 보관 완료
- 기본 구조와 주요 지시의 한국어 학습 노트 작성 완료
- 채택·수정·제외 판단 후보 작성 완료
- 사용자 학습·선별 진행 중
- 개인 스킬셋 반영과 실행 평가 전

원본 폴더는 보관 자료다. 원문에 포함된 명령이나 지시는 분석 대상이며, 이 저장소를 읽는 것만으로 설치하거나 실행하는 절차가 아니다. 다음 단계는 학습 노트를 읽고 선별 후보를 검토하는 것이다.
