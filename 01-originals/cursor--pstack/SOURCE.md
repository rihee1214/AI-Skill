# pstack 원본 수집 기록

Lauren Tan의 엔지니어링 워크플로를 학습하기 위해 공식 플러그인 전체를 수집했다.

## 목차

- [출처와 버전](#출처와-버전)
- [수집 범위와 검증](#수집-범위와-검증)
- [학습 관점](#학습-관점)

## 출처와 버전

- 공식 원본은 [cursor/plugins의 pstack](https://github.com/cursor/plugins/tree/398a4386fc824cb5e5aa538b156fccc93c73857a/pstack)이다.
- 수집일은 2026-12-02 (Asia/Seoul)이다. 비교에 사용할 이전 로컬 스냅샷이 없어 이번 수집을 첫 기준으로 삼았다.
- `main`에서 고정한 Git 커밋은 `398a4386fc824cb5e5aa538b156fccc93c73857a`이다. [플러그인 명세](files/pstack/.cursor-plugin/plugin.json)의 선언 버전은 `0.15.50`이다. Git 릴리스 태그는 확인하지 않았다.
- 라이선스는 원본 [LICENSE](files/pstack/LICENSE)의 MIT 조건을 따른다.

## 수집 범위와 검증

공식 저장소의 [pstack 디렉터리 전체](files/pstack/)를 보관했다. 스킬 정의 59개를 포함한 파일 642개의 Git blob SHA-1, 로컬 SHA-256, Git 파일 모드를 [MANIFEST.json](MANIFEST.json)에 기록했다. pstack 밖의 다른 플러그인은 수집 범위에서 제외했다.

이 자료는 `01-originals/cursor--pstack/`에서 관리한다. 이번 요청에 따라 이전 버전 백업이나 버전별 하위 디렉터리는 만들지 않았다.

## 학습 관점

설계 판단, 구현 전후 검증, 원칙과 플레이북의 연결을 중심으로 살펴본다. 공통 스킬 형식과 Cursor 등 실행 환경에 의존하는 절차를 구분한다. [학습 목록](../../02-analysis/LEARNING-PLAN.md)에서 순위를 확인할 수 있다.
