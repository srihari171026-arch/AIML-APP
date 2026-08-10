from pathlib import Path
import subprocess
import sys

script = Path('www') / 'script.js'
result = subprocess.run(['node', '--check', str(script)], text=True, capture_output=True)
if result.stdout:
    print(result.stdout, end='')
if result.stderr:
    print(result.stderr, end='', file=sys.stderr)
if result.returncode == 0:
    print('JavaScript syntax OK')
sys.exit(result.returncode)
