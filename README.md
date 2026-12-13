# AI-Skill

에이전트 스킬(pstack, Superpowers 등)을 원문으로 읽고 공부하는 작업공간이다. 수업은 [lessons/](lessons/), 복습 노트는 [reference/](reference/), 분석은 [02-analysis/](02-analysis/)에 있다. 작업 규칙은 [AGENTS.md](AGENTS.md)를 따른다.

## 원본 복구

[01-originals/](01-originals/)의 원본 파일(`files/`)은 저장소에 포함하지 않는다. 스냅샷마다 고정 커밋과 파일별 해시를 담은 `MANIFEST.json`, 출처를 적은 `SOURCE.md`만 있다. 등록된 스냅샷 목록은 [sources.json](sources.json)이다.

저장소를 받은 뒤 아래 명령으로 원본을 공식 저장소의 고정 커밋에서 다시 받는다. 파일마다 SHA-256을 대조하므로 수집 당시와 같은 내용인지 확인된다. git과 인터넷 연결이 필요하다.

```bash
python tools/restore_originals.py           # 전체 복구
python tools/restore_originals.py --check   # 로컬 파일만 대조
```

## 스킬 링크

`.claude/skills`는 `.agents/skills`를 가리키는 심볼릭 링크다. Windows에서 링크로 받으려면 개발자 모드를 켜고 `git clone -c core.symlinks=true <주소>`로 받는다.

## 제3자 자료

`01-originals`의 원본과 `.agents/skills`의 스킬은 각 제작자의 저작물이며 폴더 안의 LICENSE를 따른다. 수업과 분석 문서는 원문을 출처와 함께 인용한다.
