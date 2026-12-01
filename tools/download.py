"""Download only publicly referenced static files, keeping paths and SHA-256 evidence."""
import concurrent.futures, hashlib, json, pathlib, re, subprocess, sys, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parents[1]
ORIGIN = 'https://webgame.volam2us.com'
PUBLIC = ROOT / 'public'
EXT = r'(?:js|css|json|webmanifest|png|webp|jpg|jpeg|svg|woff2?|ttf|wasm|ico|ogg|mp3)'
PATTERN = re.compile(r'''["'`(=\s]([^"'`<>\s(){}$\\]+?\.''' + EXT + r''')(?:[?#][^"'`<>\s()]*)?["'`)\s;]''')
seen, records = set(), {}
manifest = ROOT / 'evidence' / 'downloads.json'
if manifest.exists():
    records = {r['path']: r for r in json.loads(manifest.read_text())['files']}

def get(path):
    target = PUBLIC / path.lstrip('/')
    try:
        if target.exists() and path in records:
            data = target.read_bytes()
        else:
            output = subprocess.check_output(['curl', '-LsS', '--retry', '2', '--max-time', '45', '-w', '\n%{http_code}', ORIGIN + path], stderr=subprocess.PIPE)
            data, status = output.rsplit(b'\n', 1)
            if int(status) != 200:
                records[path] = {'path': path, 'url': ORIGIN + path, 'status': int(status), 'error': 'Unavailable without an authenticated asset session, or inactive literal/fallback reference'}
                return path, ''
            if data.lstrip().lower().startswith((b'<!doctype html', b'<html')) and not path.endswith('.html'):
                raise ValueError('HTML response for static asset')
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(data)
        records[path] = {'path': path, 'url': ORIGIN + path, 'status': 200, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
        if path.endswith(('.js', '.css', '.html', '.json', '.webmanifest')):
            return path, data.decode('utf-8', errors='replace')
    except Exception as err:
        records[path] = {'path': path, 'url': ORIGIN + path, 'error': str(err)}
    return path, ''

queue = {'/index.html', '/manifest.webmanifest'}
# Root / is the real entry point; do not assume /index.html is served.
data = (PUBLIC / 'index.html').read_bytes() if (PUBLIC / 'index.html').exists() and '--refresh' not in sys.argv else subprocess.check_output(['curl', '-fLsS', '--max-time', '45', ORIGIN + '/'])
(PUBLIC / 'index.html').write_bytes(data)
records['/index.html'] = {'path': '/index.html', 'url': ORIGIN + '/', 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
def refs(path, source):
    result = set()
    for value in PATTERN.findall(source):
        if path.endswith('.js'):
            if value.startswith(('assets/', 'client/', 'server/')):
                value = '/' + value
            elif not value.startswith(('/', './', '../', 'https://', 'http://')):
                continue
        url = urllib.parse.urlsplit(urllib.parse.urljoin(ORIGIN + path, value))
        if url.netloc != urllib.parse.urlsplit(ORIGIN).netloc or '/api/' in url.path or '..' in url.path.split('/'):
            continue
        if url.path.startswith(('/dist/', '/assets/', '/client/')) or value.startswith(('/', './', '../')) or '/' not in value:
            result.add(url.path)
    return result
queue = refs('/index.html', data.decode()) | {'/manifest.webmanifest'}
seen.add('/index.html')
with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
    while queue:
        batch = sorted(queue - seen)
        if not batch: break
        seen.update(batch)
        queue = set()
        for path, source in pool.map(get, batch):
            if source: queue.update(refs(path, source) - seen)
        manifest.write_text(json.dumps({'origin': ORIGIN, 'coverage': 'Public literal static references only; dynamic/protected assets are fetched on demand with the user session by the dev proxy.', 'files': sorted([v for k, v in records.items() if k in seen], key=lambda r: r['path'])}, ensure_ascii=False, indent=2) + '\n')
        print(f'Visited {len(seen)} files, next {len(queue)}, errors {sum("error" in r for r in records.values())}', flush=True)
