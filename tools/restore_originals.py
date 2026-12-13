"""01-originals의 원본 파일을 고정 커밋에서 다시 받아 복구한다.

저장소에는 각 스냅샷의 MANIFEST.json과 SOURCE.md만 들어 있고 files/는 빠져 있다.
이 스크립트는 sources.json에 등록된 스냅샷마다 MANIFEST.json의 고정 커밋을 GitHub에서 받아
파일별 git blob을 files/ 아래에 그대로 쓰고, SHA-256과 바이트 수를 대조한다.

사용법 (저장소 루트에서):
    python tools/restore_originals.py            # 모든 스냅샷 복구
    python tools/restore_originals.py --check    # 받지 않고 로컬 파일만 대조
    python tools/restore_originals.py obra--superpowers   # 특정 source_id만

필요한 것: git, 인터넷 연결. 이미 맞는 파일은 건너뛴다.
"""
import argparse, hashlib, json, os, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def git(repo, *args, binary=False):
    out = subprocess.run(['git', '-C', repo, *args], capture_output=True, check=True).stdout
    return out if binary else out.decode('utf-8').strip()


def ok(path, entry):
    if not os.path.isfile(path):
        return False
    data = open(path, 'rb').read()
    return len(data) == entry['bytes'] and hashlib.sha256(data).hexdigest() == entry['sha256']


def restore(snapshot, check_only):
    manifest = json.load(open(os.path.join(ROOT, snapshot['manifest_path']), encoding='utf-8'))
    files_root = os.path.join(ROOT, snapshot['files_root'])
    todo = [e for e in manifest['files'] if not ok(os.path.join(files_root, e['path']), e)]
    print(f"  {manifest['repository']} @ {manifest['commit'][:12]}: 파일 {len(manifest['files'])}개, 복구 필요 {len(todo)}개")
    if check_only or not todo:
        return len(todo)
    with tempfile.TemporaryDirectory() as tmp:
        git(tmp, 'init', '-q')
        subprocess.run(['git', '-C', tmp, 'fetch', '-q', '--depth', '1', manifest['download_url'], manifest['commit']], check=True)
        for e in todo:
            data = git(tmp, 'cat-file', 'blob', e['git_blob_sha1'], binary=True)
            if hashlib.sha256(data).hexdigest() != e['sha256'] or len(data) != e['bytes']:
                raise SystemExit(f"해시 불일치: {e['path']}")
            dst = os.path.join(files_root, e['path'])
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with open(dst, 'wb') as fh:
                fh.write(data)
    print(f"  복구 완료, 해시 대조 통과")
    return 0


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('source_ids', nargs='*', help='복구할 source_id (생략하면 전부)')
    p.add_argument('--check', action='store_true', help='받지 않고 로컬 파일만 대조')
    a = p.parse_args()
    sources = json.load(open(os.path.join(ROOT, 'sources.json'), encoding='utf-8'))['sources']
    missing = 0
    for s in sources:
        if a.source_ids and s['source_id'] not in a.source_ids:
            continue
        print(s['source_id'])
        for snap in s['snapshots']:
            missing += restore(snap, a.check)
    if a.check and missing:
        sys.exit(1)


if __name__ == '__main__':
    main()
