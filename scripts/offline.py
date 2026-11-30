"""Bundle the static GitHub Pages app into one offline HTML file."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text(encoding='utf-8')
html = html.replace('<html lang="de">', '<html lang="de" data-offline="true">')
html = re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',
              lambda match: '<style>' + (root / match[1]).read_text(encoding='utf-8') + '</style>', html)


def inline_script(match):
    content = (root / match[1]).read_text(encoding='utf-8')
    return '<script>' + re.sub(r'</script', r'<\\/script', content, flags=re.I) + '</script>'


html = re.sub(r'<script src="([^"]+)"></script>', inline_script, html)
Path(sys.argv[1]).write_text(html, encoding='utf-8')
