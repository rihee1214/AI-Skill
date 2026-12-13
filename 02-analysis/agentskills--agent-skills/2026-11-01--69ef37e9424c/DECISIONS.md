# Agent Skills 지시 선별 후보

- 원본 버전: 69ef37e9424c0a7ea9dd2293b559e43ec8176379
- 검토 날짜: 2026-11-01
- 상태: 학습을 위한 제안. 사용자 확정 및 개인 스킬 반영 전
- [원본 규격](https://github.com/agentskills/agentskills/blob/69ef37e9424c0a7ea9dd2293b559e43ec8176379/docs/specification.mdx)
- [작성 원칙](https://github.com/agentskills/agentskills/blob/69ef37e9424c0a7ea9dd2293b559e43ec8176379/docs/skill-creation/best-practices.mdx)

아래 판단은 초안이며 실제 채택 이력이 아니다. 아직 다루지 않은 지시는 미검토로 남긴다.

| 식별자 | 원본 절과 지시 요약 | 판단 제안 | 이유 및 적용 조건 |
| --- | --- | --- | --- |
| AS-01 | Specification / SKILL.md format: name·description과 본문 구성 | 채택 후보 | 다른 프로젝트에서도 읽을 수 있는 기본 형식으로 사용 |
| AS-02 | Specification / description field: 기능과 사용 상황 설명 | 채택 후보 | 필요한 요청에서 선택되도록 하고 비슷한 스킬과 구분 |
| AS-03 | Progressive disclosure: 필요한 시점에 상세 자료 읽기 | 채택 후보 | 본문에는 공통 핵심만 두고 조건별 상세 설명을 분리 |
| AS-04 | Optional directories: 보조 파일을 목적에 맞게 구성 | 채택 후보 | 필요한 자료가 있을 때만 폴더를 추가 |
| AS-05 | Progressive disclosure: 본문 500줄 미만 안내 | 수정 후보 | 개인 운영에서는 숫자만 맞추기보다 핵심·참고 정보의 분리 여부를 검토. 형식 필수 조건과 구분 |
| AS-06 | allowed-tools: 실험적 도구 선언 | 공통 필수 규칙에서 제외 후보 | 환경별 지원이 다르므로 모든 개인 스킬에 강제하지 않음. 대상 환경이 정해지면 재검토 |
| AS-07 | Best practices / Start from real expertise | 채택 후보 | 실제 작업의 교정·실패·성공 사례를 지시의 근거로 사용 |

## 목차

- [수정 후보 문구](#수정-후보-문구)
- [다음 판단에서 확인할 것](#다음-판단에서-확인할-것)

## 수정 후보 문구

AS-05: “SKILL.md에는 작업에 공통으로 필요한 핵심 지시를 둔다. 길어지면 특정 상황에만 필요한 내용을 참고 문서로 분리하고, 본문에서 읽을 조건을 안내한다.”

## 다음 판단에서 확인할 것

사용할 환경이 정해졌을 때 형식 지원과 설치 방법을 확인한다. 확정할 항목에는 최종 판단, 이유, 날짜, 반영할 개인 스킬의 경로를 추가한다.
