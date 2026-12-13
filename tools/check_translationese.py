"""수업 자료에서 학습자가 지정한 번역투 기술 용어(lexicon.json의 TR-*)를 찾는다.

사용: python tools/check_translationese.py [파일이나 폴더 ...]
인자가 없으면 lessons/, reference/, 02-analysis/의 pstack·mattpocock 자료 전체를 본다.
영어 인용(lang="en")과 HTML 태그는 빼고 한국어 본문만 검사한다.
하나라도 남아 있으면 위치를 출력하고 종료 코드 1을 돌려준다.
"""
import glob, html, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEXICON = os.path.join(ROOT, ".agents", "skills", "humanize-korean", "references", "lexicon.json")

def entries():
    d = json.load(open(LEXICON, encoding="utf-8"))
    return [e for e in d["entries"] if e["id"].startswith("TR-")]

def korean_text(path):
    s = open(path, encoding="utf-8").read()
    if path.endswith(".html"):
        s = re.sub(r"<(blockquote|q|p|span|code)\b[^>]*lang=\"en\"[^>]*>.*?</\1>", " ", s, flags=re.S)
        s = re.sub(r"<(script|style)\b.*?</\1>", " ", s, flags=re.S)
        s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return s

def targets(args):
    if not args:
        args = ["lessons", "reference", "02-analysis"]
    out = []
    for a in args:
        a = os.path.join(ROOT, a) if not os.path.isabs(a) else a
        if os.path.isdir(a):
            out += [p for p in glob.glob(os.path.join(a, "*")) if re.search(r"(pstack|mattpocock).*\.(html|md)$", os.path.basename(p))]
        else:
            out.append(a)
    return sorted(out)

def main():
    es = entries(); hits = 0
    for p in targets(sys.argv[1:]):
        for ln, line in enumerate(korean_text(p).splitlines(), 1):
            for e in es:
                for m in re.finditer(e["regex_detect"], line):
                    ex = e.get("regex_detect_exclude")
                    if ex and re.search(ex, line[max(0, m.start()-15):m.end()+15]):
                        continue
                    hits += 1
                    ctx = line[max(0, m.start()-30):m.end()+30].strip()
                    print(f"{os.path.relpath(p, ROOT)}:{ln} [{e['id']} {e['headword']}] …{ctx}…")
    print(f"\n번역투 기술 용어 {hits}건" + (" — 고친 뒤 다시 실행하세요." if hits else " — 통과"))
    return 1 if hits else 0

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
