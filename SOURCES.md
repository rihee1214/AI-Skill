# 자료 버전 목록과 변경 비교 규칙

AI가 읽는 자료 목록은 [sources.json](sources.json)이다. 자료 이름, 출처, 보관 버전, 비교 범위와 분석 문서를 연결한다. 원격 업데이트 검사 결과는 각 자료의 last_update_check에서 확인한다.

## 목차

- [등록된 자료](#등록된-자료)
- [자료의 의미와 사용 목적](#자료의-의미와-사용-목적)
- [목록 필드](#목록-필드)
- [비교 범위와 버전 처리](#비교-범위와-버전-처리)
- [변경 보고서](#변경-보고서)

## 등록된 자료

| 자료명 | 제공자 | 보관 버전인 전체 Git 커밋 | 수집일 |
| --- | --- | --- | --- |
| Agent Skills | Agent Skills project | 83021e2be457a9b6679148719c1f6074f0ad975e | 2026-12-02 |
| Skill Creator (Anthropic) | Anthropic | 6e83444ffacecd38b93d1be8381967de84a427f6 | 2026-12-02 |
| Superpowers | Jesse Vincent / Prime Radiant | 522986dabe61efd8bee711a6ffe30df679cf6195 | 2026-12-14 |
| Agent Skills (Addy Osmani) | Addy Osmani | e997ac5b9a74eab332d5e9793bb38a38c8cfdd74 | 2026-11-25 |
| Matt Pocock Skills | Matt Pocock | fe3b143d813e0d9f0b22531e4e4c5f239745d643 | 2026-12-02 |
| pstack | Lauren Tan | 398a4386fc824cb5e5aa538b156fccc93c73857a | 2026-12-02 |
| Impeccable | Paul Bakaus | d3c30a3d8602da7fb25bf684c211577174296b92 | 2026-12-08 |

릴리스 태그는 확인하지 않았으므로 JSON에 null과 not_checked를 기록했다. 태그가 없다는 뜻은 아니다. main은 변경을 확인할 브랜치이며 고정 버전이 아니다. 수집 날짜 역시 버전 번호를 대신하지 않는다. Superpowers는 2026-12-14 수집 때 릴리스 태그 v7.1.0이 보관 커밋을 가리키는 것을 확인해 verified로 기록했다.

## 자료의 의미와 사용 목적

1순위 두 자료는 Agent Skills의 기본 구조와 작성·검증 방법을, 2순위 자료는 전체 개발 과정과 요구사항의 빈틈을 점검하는 방법을 학습하기 위한 자료다. 변경을 검토할 때에는 각 자료의 역할을 구분한다.

| 자료 | 이 프로젝트에서의 의미 | 수정 시 주요 확인 관점 |
| --- | --- | --- |
| Agent Skills | 공통 형식과 스킬의 발견·활성화·참고 자료 로딩을 이해하는 기준 자료 | 필수 필드·구조·동작 방식 변화가 개인 스킬과 검증 기준에 미치는 영향 |
| Skill Creator (Anthropic) | 스킬 제작·평가·개선 방법을 배우는 구현 사례 | 작성 및 평가 절차의 변화가 기존 선별 판단과 개인 작업 방식에 미치는 영향 |
| Superpowers | 전체 개발 과정의 스킬과 단계 간 연결을 공부하는 자료 | 계획·구현·검증·리뷰 지시, 단계 전환 조건과 환경별 의존 관계 |
| Agent Skills (Addy Osmani) | 개발 전 과정의 품질 기준과 단계별 지시를 비교·선별하는 자료 | 질문·명세·품질 제약·검증·리뷰 및 공용 참조의 변화 |
| Matt Pocock Skills | 질문에서 명세·구현·리뷰로 이어지는 엔지니어링·생산성 스킬 사례 | 스킬 간 입력·출력, 배포 범위와 에이전트별 의존성 |
| pstack | 엔지니어링 판단과 독립 검증의 워크플로 사례 | 원칙·플레이북·검증 기준, 에이전트와 도구 의존성 |
| Impeccable | 프런트엔드 디자인 판단과 렌더링 검증 사례 | 디자인 기준, 플레이북, Codex 배포 및 실행 의존성 |

이 설명은 프로젝트에서 자료를 수집한 목적이며 제작자의 공식 설명과 구분한다. Agent Skills의 필수 규격과 권고를 구별하고, Skill Creator의 Claude 전용 절차는 환경에 맞게 선별한다.

## 목록 필드

모든 로컬 경로는 프로젝트 루트 기준이며 `/`를 구분자로 사용한다. 날짜는 YYYY-MM-DD, 시각이 필요한 보고서는 시간대 오프셋을 포함한 ISO 8601을 사용한다. 미확인 정보는 null과 상태 필드로 표현한다.

| 필드 | 의미 |
| --- | --- |
| schema_version | 이 JSON 구조의 버전. 외부 자료의 버전과 구분 |
| source_id | 자료의 고정 식별자. 이름이 바뀌어도 동일 자료라면 유지 |
| material_name, publisher, material_type | 자료명, 제공자, 자료 유형 |
| project_context.purpose | 이 자료를 보관하고 학습하는 프로젝트 목적 |
| project_context.role | 공통 규격, 구현 사례 등 자료의 역할 |
| project_context.update_review_focus | 업데이트 시 우선 검토할 영향. 다른 변경을 제외하는 필터는 아님 |
| project_context.interpretation_boundary | 필수 규격·권고·제품별 절차를 혼동하지 않기 위한 해석 범위 |
| repository | 공식 저장소와 추적할 브랜치 |
| tracking_scope | 수집·비교 대상 파일의 선택 규칙 |
| comparison_baseline_snapshot_id | 다음 비교의 출발점인 보관 스냅샷 |
| snapshots | 보관한 모든 버전. 기존 항목을 지우거나 새 버전으로 덮어쓰지 않음 |
| snapshots[].version.value | 전체 Git 커밋 SHA. 파일별 버전은 연결된 MANIFEST.json에서 확인 |
| snapshots[].version.declared_version, declared_version_path | 선택 항목. 원본 파일에 선언된 패키지 버전과 그 근거 파일. Git 릴리스 태그와 구분 |
| snapshots[].manifest_path | 파일 목록, Git blob SHA-1과 SHA-256이 있는 기존 원본 명세 |
| snapshots[].analysis_paths | 해당 버전을 학습·선별한 문서 |
| last_update_check | 최근 검사 결과. 아직 검사하지 않았다면 null |
| personal_skill_paths | 실제 반영한 개인 스킬 경로. 아직 반영 전이면 빈 배열 |

개인 스킬이 생기면 personal_skill_paths와 해당 스킬의 PROVENANCE.md를 함께 갱신한다. 검사 시에는 목록만 믿지 말고 실제 개인 스킬과 출처 연결도 탐색한다. snapshots의 검증 상태는 수집 당시 기록이며 새 검사 시 파일 해시를 다시 확인한다.

## 비교 범위와 버전 처리

tracking_scope는 exact_paths의 정확한 경로와 directory_rules의 결과를 합한 집합이다. prefix는 저장소 루트 기준 디렉터리 경로이며 모든 하위 경로에 적용한다. 빈 prefix 문자열은 저장소 전체(루트 파일과 향후 추가되는 모든 경로)를 뜻한다. extensions가 null이면 모든 파일, 배열이면 나열한 확장자의 파일만 포함한다. 경로는 대소문자를 구별한다.

양쪽 커밋의 트리에 같은 규칙을 적용한다. 기존 MANIFEST에 있는 파일만 검사하면 새로 추가된 파일을 놓치므로 새 트리도 열거해야 한다. 두 집합의 합집합에서 추가·수정·삭제를 계산한다. 이름 변경은 근거가 확인되면 기록하고, 확인되지 않으면 삭제와 추가로 유지한다.

저장소 커밋이 바뀌었어도 대상 파일이 모두 같다면 tracked_files_unchanged다. 업데이트 확인 실패는 check_failed 또는 comparison_incomplete로 기록하며 변경 없음으로 처리하지 않는다. 로컬 해시가 맞지 않으면 local_integrity_failed로 기록하고 그 파일로 원격 변경을 추정하지 않는다.

새 원격 커밋은 검사 시작 시 한 번 고정한다. 변경 내용과 제작자가 밝힌 이유는 커밋·PR·릴리스 등 근거 링크와 함께 기록한다. AI의 해석은 별도 inference로 구분한다. 커밋 계보가 달라진 경우에도 고정된 두 트리를 비교할 수 있으나 단순 후속 버전이라고 단정하지 않는다.

새 파일을 별도 버전 폴더에 보관하고 무결성을 확인한 다음 snapshots에 추가한다. 비교 기준을 이동하려면 비교 보고서와 관련 분석 갱신이 끝나야 한다. 개인 스킬 반영이 보류되어도 그 상태와 근거를 명시하면 원본 비교 기준은 이동할 수 있다. 원본 비교 기준 이동과 개인 스킬의 사용 버전 변경을 혼동하지 않는다.

## 변경 보고서

[UPDATE-REPORT.json](90-templates/UPDATE-REPORT.json)을 복사해 `04-updates/<날짜>--<source_id>--<새커밋앞12자>.json`에 작성한다. 실패하여 새 커밋을 모르면 날짜에 시각을 추가하여 파일명을 구분한다. 동일 이름이 있으면 덮어쓰지 않고 시각을 추가한다.

비교 결과 result는 same_commit, tracked_files_unchanged, tracked_files_changed, check_failed, comparison_incomplete, local_integrity_failed 중 하나다. 각 파일의 change_type은 added, modified, deleted, renamed 중 하나다. 형식·지시·도구 의존성·검증·라이선스 등 실제 바뀐 성격은 categories에 기록한다.

changes의 각 항목에는 path, old_path, change_type, old_blob_sha1, new_blob_sha1, categories, summary를 기록한다. 새 파일의 old_blob_sha1과 삭제 파일의 new_blob_sha1은 null이다. upstream_reasons에는 statement와 evidence_urls를, inferences에는 statement와 basis를 기록한다. 이유를 찾지 못했으면 upstream_reasons를 빈 배열로 두고 reason_search_status를 not_found로 기록한다.

impacts의 각 항목에는 대상 path, 관련 decision_ids, 영향 explanation, proposed_action을 기록한다. analysis와 personal_skill을 target_type으로 구분한다. disposition.status는 pending, applied, deferred, not_applied, not_needed 중 하나이며 사유와 실제 반영 파일을 함께 남긴다. 에러가 있으면 errors에 기록하고 comparison_complete는 false로 둔다.

완료 시 last_update_check에 checked_at, observed_commit, result, report_path를 기록한다. 자동화 연결과 확인 주기는 아직 구성하지 않았다.
