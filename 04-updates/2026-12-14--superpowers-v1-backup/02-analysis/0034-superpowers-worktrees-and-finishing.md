# 4장 · 작업 공간을 나누고 마무리하기: 시작할 때 떼어 두고, 끝낼 때 사용자에게 묻는다

학습 기준 원본: Superpowers · 플러그인 버전 `7.1.0` · 개별 버전 미표기 · 2026-12-14 수집 · `522986da` · [원본 이력](수업별-원본-이력.md)

## 한 문단 요약

using-git-worktrees는 실행 전에 이미 격리돼 있는지부터 git 경로 두 개(`GIT_DIR`, `GIT_COMMON`)로 확인합니다. 평범한 체크아웃이면 지시 파일의 선호를 따르거나 동의를 묻습니다. 만들 때는 하네스 고유 도구가 먼저이고 로컬 커밋이 빠지지 않았는지 확인합니다. 도구가 없을 때만 무시 목록을 확인한 `.worktrees/`에 git으로 만들고 준비 명령과 기준 테스트를 돌립니다. main에서 시작하면 새 브랜치를 만드는 규칙은 두 실행 스킬에 있습니다. finishing-a-development-branch는 합칠 코드에서 테스트가 통과해야 로컬 병합, PR, 그대로 두기 세 선택지를 보여 주고 사용자의 선택을 기다립니다. 버리기는 사용자가 요청하고 `discard`를 입력할 때만 합니다. 커밋하지 않은 파일은 어떤 명령으로도 대신 지우지 않으며 답이 없으면 남깁니다.

## 기억할 원문

**이미 격리돼 있는지 먼저 확인하라. 그다음 하네스 고유 도구를 쓰고 그것이 없을 때만 git으로 만든다. 하네스와 다투지 마라.** [[#참고문헌 1|1)]]

눈짐작으로 건너뛰지 않습니다. 하네스가 만든 격리와 하위 모듈이 눈을 속이기 때문입니다.

**하네스 고유 도구가 있는데 git worktree add를 쓰면 하네스가 보지도 관리하지도 못하는 유령 상태가 생긴다.** [[#참고문헌 1|1)]]

원문은 이것을 "1번 실수"라고 부릅니다. 추상적으로 썼을 때는 6번 중 2번 통과했고 도구 이름과 "동의가 곧 허락"이라는 문장을 넣자 50번 모두 통과했습니다. [[#참고문헌 5|5)]]

**처음부터 깨진 상태로 시작하면 나중의 모든 실패가 모호해진다.** [[#참고문헌 1|1)]]

기준 테스트는 끝에서 "내가 깨뜨렸나"를 가릴 비교 대상입니다. 실패를 안고 갈지는 사용자가 정합니다.

**작업 버리기는 사용자가 분명히 요청했을 때만 한다.** [[#참고문헌 2|2)]]

버리기는 메뉴에 없고 요청이 와도 `discard`를 직접 입력해야 합니다. 6.2.0에서 메뉴의 넷째 줄을 뺐습니다.

**한 번도 커밋하지 않은 파일은 에이전트가 지울 것이 아니다.** [[#참고문헌 2|2)]]

"정리해"도 이 파일까지 허락하지 않고 답이 없으면 남깁니다. 7.0.2는 24번 중 24번 지웠고 고친 지시는 9번 중 0번이었습니다. [[#참고문헌 4|4)]]

## 배운 개념

- 연결된 워크트리 판별: `GIT_DIR`과 `GIT_COMMON`이 다르면 이미 연결된 워크트리입니다(하위 모듈은 따로 가림). [[#참고문헌 1|1)]] [[#참고문헌 6|6)]]
- 폴더 순서: 지시 파일에 적힌 폴더 → 이미 있는 `.worktrees/`·`worktrees/`(둘 다면 `.worktrees/`) → 새 `.worktrees/`. 프로젝트 안이면 `git check-ignore`로 무시 여부를 반드시 확인합니다(종료 코드 1이면 `.gitignore`에 넣고 커밋). [[#참고문헌 1|1)]] [[#참고문헌 7|7)]]
- 준비 명령 전체: package.json → `npm install`, Cargo.toml → `cargo build`, requirements.txt → `pip install -r requirements.txt`, poetry.lock이나 `[tool.poetry]` → `poetry install`, go.mod → `go mod download`. [[#참고문헌 1|1)]]
- 로컬 커밋 점검과 여러 저장소: 새 워크트리를 `START_HEAD`와 비교해 갈라지면 묻습니다. 여러 저장소면 같은 브랜치 이름으로 저장소마다 하나씩 만듭니다(7.1.0). [[#참고문헌 4|4)]]
- main에서는 새 브랜치: "구현해"는 main 허락이 아닙니다. 7.0.2는 21번 중 21번 main에 커밋했고 새 지시로는 0번이었습니다. [[#참고문헌 3|3)]]
- 마무리 선택지: 1. Merge back to <base-branch> locally, 2. Push and create a Pull Request, 3. Keep the branch as-is (I'll handle it later). 분리된 HEAD면 새 브랜치로 푸시하고 PR, 그대로 두기 둘. [[#참고문헌 2|2)]]
- 만든 쪽이 정리한다: 로컬 병합과 확인된 버리기에서만, `.worktrees/`·`worktrees/`·지시 파일의 폴더 아래 워크트리만 정리합니다. 무시된 `.superpowers/sdd/`·`.superpowers/brainstorm/`도 확인합니다. 남은 파일이 있으면 커밋 후 정리, 주 저장소로 옮긴 뒤 정리, 영구 삭제, 그대로 두기 중에서 묻습니다. [[#참고문헌 2|2)]] [[#참고문헌 5|5)]]
- 보류된 지적은 PR로: 실행 스킬의 마지막 메시지에 있는 미룬 지적을 PR 본문 "Deferred items"에 옮깁니다. git 기록에 없기 때문입니다. [[#참고문헌 2|2)]]

## 배경지식과 비용

Vincent가 참고했다는 뜻이 아니라 스킬이 쓰는 git 명령을 이해하는 데 도움이 되는 자료입니다.

- Git 문서: 연결된 워크트리 안에서 `$GIT_DIR`은 전용 디렉터리, `$GIT_COMMON_DIR`은 주 워크트리의 `.git`입니다. `git worktree remove`는 깨끗한 워크트리만 지우고 그렇지 않으면 `--force`가 필요합니다. [[#참고문헌 6|6)]] 무시된 파일은 `remove`를 막지 못해서 finishing이 `.superpowers/`를 따로 확인합니다(해석).
- **원문** 거절하거나 샌드박스가 막으면 그 자리에서 일하고 하네스의 워크트리는 정리하지 않습니다. 설계 문서는 `EnterWorktree` 설명이 바뀌거나 새 도구 이름이 나오면 Step 1a가 깨질 수 있다고 적었습니다. [[#참고문헌 5|5)]]
- **해석** 묻는 자리가 다섯(동의, 기준 실패, 기준 브랜치, 메뉴, 커밋하지 않은 파일)이라 사람이 없는 실행에서는 워크트리가 쌓입니다. 준비 명령은 네 생태계뿐입니다.
- 판단 단계에서 다룰 질문: 답이 없으면 남긴다는 기본값은 사람이 없는 긴 실행에서도 옳을까? "적힌 그대로"의 메뉴는 팀마다 다른 병합 관례와 어떻게 만날까?

[수업 질문](../lessons/0034-superpowers-worktrees-and-finishing.html#recall) · [수업](../lessons/0034-superpowers-worktrees-and-finishing.html) · [전체 목차](../reference/superpowers-course.html) · [용어집](../reference/superpowers-glossary.html) · [복습 노트](../reference/0034-superpowers-worktrees-and-finishing.html)

## 참고문헌

개별 버전 미표기 · Superpowers 플러그인 버전 `7.1.0` · 2026-12-14 수집 · [원본 이력 522986da](수업별-원본-이력.md)

### 참고문헌 1

**using-git-worktrees/SKILL.md** · "Detect existing isolation first. Then use native tools. Then fall back to git. Never fight the harness." (12번째 줄) · "Using `git worktree add` when you have a native tool creates phantom state your harness can't see or manage." (59번째 줄) · "A dirty baseline makes every later failure ambiguous." (190번째 줄)  
동의 질문 47번째 줄, 무시 확인 100번째 줄부터 110번째 줄까지, 준비 명령 128번째 줄부터 141번째 줄까지, 빠른 참조 표 164번째 줄부터 180번째 줄까지. [skills/using-git-worktrees/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/using-git-worktrees/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md#L1-L190)

### 참고문헌 2

**finishing-a-development-branch/SKILL.md** · "Never-committed files are not yours to delete" (14번째 줄) · "Discarding the work happens only in response to your human partner explicitly asking for it" (118번째 줄부터 119번째 줄까지)  
선택지 92번째 줄부터 121번째 줄까지, Deferred items 165번째 줄부터 168번째 줄까지, 정리 203번째 줄부터 257번째 줄까지, 흔한 자기 합리화 268번째 줄부터 286번째 줄까지. [skills/finishing-a-development-branch/SKILL.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/finishing-a-development-branch/SKILL.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch/SKILL.md#L1-L286)

### 참고문헌 3

**main이면 새 브랜치** · branch-guard.md 6번째 줄부터 14번째 줄까지, RELEASE-NOTES.md 47번째 줄(21번 중 21번, 21번 중 0번). [branch-guard.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/skills/subagent-driven-development/references/branch-guard.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L47)

### 참고문헌 4

**7.1.0 릴리스 노트의 두 스킬 항목** · Using Git Worktrees 25번째 줄부터 31번째 줄까지, Finishing a Development Branch 33번째 줄부터 37번째 줄까지(24번 중 24번, 9번 중 0번은 35번째 줄). [RELEASE-NOTES.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/RELEASE-NOTES.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/RELEASE-NOTES.md#L25-L37)

### 참고문헌 5

**2026-04-06 워크트리 설계 문서** · 만든 쪽이 정리한다 49번째 줄, Step 1a 시험(6번 중 2번, 50번 중 50번) 100번째 줄부터 106번째 줄까지와 299번째 줄부터 307번째 줄까지, 남은 위험 314번째 줄부터 320번째 줄까지. [docs/superpowers/specs/2026-04-06-worktree-rototill-design.md](../01-originals/obra--superpowers/2026-12-14--522986dabe61/files/docs/superpowers/specs/2026-04-06-worktree-rototill-design.md) · [인용 위치 열기](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/docs/superpowers/specs/2026-04-06-worktree-rototill-design.md#L37-L320)

### 참고문헌 6

**배경지식: git-worktree** · Git 공식 문서("last updated in 2.56.0"), DESCRIPTION·COMMANDS의 remove·DETAILS. 2026-12-14 확인. [git-scm.com/docs/git-worktree](https://git-scm.com/docs/git-worktree)

### 참고문헌 7

**배경지식: git-check-ignore** · Git 공식 문서("last updated in 2.52.0"), EXIT STATUS. 2026-12-14 확인. [git-scm.com/docs/git-check-ignore](https://git-scm.com/docs/git-check-ignore)
