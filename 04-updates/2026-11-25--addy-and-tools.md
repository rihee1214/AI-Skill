# Addy 스킬 수집과 웹 도구 설치 기록

## 목차

- [수집 결과](#수집-결과)
- [설치 결과](#설치-결과)
- [사용 방법](#사용-방법)
- [검증과 한계](#검증과-한계)

## 수집 결과

사용자 요청에 따라 Addy Osmani의 [agent-skills](https://github.com/addyosmani/agent-skills) 전체 원본 280개 파일과 26개 스킬을 보관했다. 선언 버전은 0.6.18, 고정 커밋은 `e997ac5b9a74eab332d5e9793bb38a38c8cfdd74`다.

[sources.json](../sources.json)에 목적·범위·버전·경로를 등록했다. [학습 안내](../02-analysis/addyosmani--agent-skills/2026-11-25--e997ac5b9a74/STUDY.md), [스킬 목록](../02-analysis/addyosmani--agent-skills/2026-11-25--e997ac5b9a74/CATALOG.json), [선별 기록](../02-analysis/addyosmani--agent-skills/2026-11-25--e997ac5b9a74/DECISIONS.md)을 추가했다. 전체 스킬의 상세 검토 및 개인 스킬 반영은 아직 하지 않았다. 기존 학습 순위와 원본은 유지했다.

## 설치 결과

| 도구 | 설치 버전 | 방식 |
| --- | --- | --- |
| Agent-Reach | 1.6.1 | 공식 GitHub 릴리스 ZIP, uv 독립 환경 |
| Scrapling | 0.5.1 | 공식 PyPI scrapling[all], uv 독립 환경 |
| uv | 0.13.10 | 사용자 Python 패키지 |

기계가 읽는 설치 출처·경로·검증 기록은 [tools-installation.json](2026-11-25--tools-installation.json)에 있다. 도구 설치 버전은 수집 원본의 Git 커밋과 별도로 관리하며 설치 릴리스의 커밋을 추정해서 기록하지 않았다.

Agent-Reach의 공식 setup은 기존 `C:/Users/rihee/.agents` 심볼릭 링크를 거부했다. 링크는 유지하고 실제 대상 `D:/SymLinks/.agents/skills/agent-reach`에 패키지 제공 스킬을 생성했다. 패키지 보안 검사나 코드는 수정하지 않았다. 이어 공식 add 명령으로 github, youtube, bilibili, v2ex, web 기본 채널을 설치했다. Codex와 OpenCode의 스킬 인식이 확인됐다.

Scrapling은 CLI, MCP 실행 파일과 Chromium을 설치했다. 최초 install 명령만으로 브라우저가 준비되지 않아 같은 환경에서 `python -m patchright install chromium`을 실행했다. MCP 실행 파일 설치와 앱의 MCP 서버 등록은 별개이며 앱 등록은 하지 않았다.

## 사용 방법

사용자 PATH에 `C:/Users/rihee/.local/bin`이 이미 등록되어 있다. 열린 앱이 이전 환경을 유지한다면 새 터미널에서 실행한다. Agent-Reach 스킬은 다음 대화 턴의 스킬 목록에서 확인한다.

```powershell
agent-reach doctor --text
agent-reach read https://example.com
scrapling --help
scrapling shell
```

Python에서 Scrapling을 import하려면 설치된 전용 환경의 `C:/Users/rihee/AppData/Roaming/uv/tools/scrapling/Scripts/python.exe`를 사용하거나 해당 프로젝트 가상환경에 별도로 의존성을 추가한다. uv 도구 설치는 모든 Python 환경에 라이브러리를 설치하지 않는다.

## 검증과 한계

- Addy 원본 280개 모두 Git blob SHA-1 및 SHA-256 검증 통과.
- 두 uv 환경 모두 의존성 검사 통과.
- Agent-Reach 스킬 인식, 기본 채널 설치 및 공개 예제 페이지 읽기 성공. 모든 플랫폼의 검색·자막·로그인 기능까지 실사용 검증한 것은 아니다.
- Scrapling 로컬 HTML 추출, HTTP 200 응답, 브라우저 200 응답과 Example Domain 제목 확인.
- 계정 로그인과 API 키 설정은 수행하지 않았다. 필요 기능을 사용할 때 별도로 설정한다.
- 향후 Agent-Reach setup/update가 같은 심볼릭 링크 오류를 낼 수 있다. 자동 업데이트 시 기존 링크를 삭제하거나 다른 폴더로 바꾸지 말고 [설정 기록](2026-11-25--agent-reach-setup.json)을 먼저 확인한다.

이번 작업은 최초 수집과 설치다. 이전 원본과의 업데이트 비교나 dot 자동화 구성은 수행하지 않았다.
