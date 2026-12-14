"""수업의 핵심 읽기 분량을 센다(외부 평가 방식에 가깝게).

센다: 머리말(header) 뒤 본문. 표와 영어 인용 포함, 공백은 한 칸으로 줄여 포함.
빼다: header, 접힌 <details>, 복습 질문(#recall)과 그 뒤, 참고문헌, 주석 번호(<sup>), SVG, nav.
사용: python tools/count_core.py lessons/0029-*.html ...
"""
import html, re, sys

def core(path):
    s = open(path, encoding="utf-8").read()
    s = s.split("</header>", 1)[-1]
    m = re.search(r'<section[^>]*id="recall"', s)
    if m: s = s[:m.start()]
    for tag in ("details", "svg", "nav", "script", "style"):
        while True:
            t = re.sub(r"<%s\b(?:(?!<%s\b).)*?</%s>" % (tag, tag, tag), " ", s, flags=re.S)
            if t == s: break
            s = t
    s = re.sub(r"<sup\b.*?</sup>", "", s, flags=re.S)
    s = re.sub(r'<(section|ol|div)[^>]*id="(refs|references)".*', "", s, flags=re.S)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = re.sub(r"\s+", " ", s).strip()
    return s

if __name__ == "__main__":
    for p in sys.argv[1:]:
        t = core(p)
        print(f"{len(t):>6,}  {p}")
