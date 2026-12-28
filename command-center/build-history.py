"""Refresh the public commit snapshot. Requires an authenticated gh CLI."""
import json
import subprocess
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parent
REPO = 'SandeepMadhavarapu/ClaimGuard-Hackathon'

def api(path):
    return json.loads(subprocess.check_output(['gh', 'api', path], text=True, encoding='utf-8'))

def main():
    query = urlencode({'path': 'evidence-review/claim-check.mjs', 'per_page': 12})
    commits = api(f'repos/{REPO}/commits?{query}')
    rows = []
    for item in commits:
        detail = api(f'repos/{REPO}/commits/{item["sha"]}')
        files = [f for f in detail.get('files', []) if f['filename'] == 'evidence-review/claim-check.mjs']
        rows.append({'sha': item['sha'], 'date': item['commit']['author']['date'],
                     'message': item['commit']['message'].splitlines()[0], 'url': item['html_url'],
                     'files': [{k: f.get(k) for k in ('filename', 'additions', 'deletions', 'patch')} for f in files]})
    (ROOT / 'history.json').write_text(json.dumps({'repo': REPO, 'commits': rows}, indent=2), encoding='utf-8')

if __name__ == '__main__':
    main()
