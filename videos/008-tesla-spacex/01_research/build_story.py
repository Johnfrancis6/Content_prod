"""Build story_fr.html from story_fr.md-like sections + facts.json (self-contained).
Usage: python3 build_story.py  (run from repo root)"""
import json,re,html,pathlib
base=pathlib.Path('videos/008-tesla-spacex/01_research')
facts={f['id']:f for f in json.load(open(base/'facts.json'))['facts']}
srcs={s['id']:s for s in json.load(open(base/'facts.json'))['sources']}
body=(base/'story_fr.src.html').read_text(encoding='utf-8')
def ref(m):
    ids=m.group(1).split(',')
    return ''.join(f'<a class="ref" href="#{i.strip()}" title="{html.escape(facts[i.strip()]["claim"])}">{i.strip()}</a>' for i in ids)
body=re.sub(r'\[\[(F\d{3}(?:,\s*F\d{3})*)\]\]',ref,body)
used=sorted(set(re.findall(r'href="#(F\d{3})"',body)))
rows=[]
for i in used:
    f=facts[i]; s=srcs[f['source']]
    cc=f.get('counter_check') or '—'
    rows.append(f'<tr id="{i}"><td>{i}</td><td>{html.escape(f["claim"])}</td><td>{html.escape(f["type"])} · {html.escape(f["status"])} · vérif. : {html.escape(cc)}</td><td><a href="{html.escape(s.get("url",""))}">{html.escape(s["publisher"])}</a> ({f["source"]})</td></tr>')
css="""body{font:17px/1.6 Georgia,serif;max-width:860px;margin:2em auto;padding:0 1em;color:#222;background:#fafaf7}
h1{font-size:1.9em;margin-bottom:.2em}h2{margin-top:2em;padding:.3em .6em;border-radius:6px}
.k{background:#e3eefc}.e{background:#fff0dc}.q{background:#f1e6fa}.n{background:#e2f5e6}.v{background:#ececec}
section{border-left:6px solid #ccc;padding-left:1em;margin-bottom:1.5em}
section.k{border-color:#3b7dd8;background:none}section.e{border-color:#e08a00;background:none}section.q{border-color:#8a4fc4;background:none}section.n{border-color:#2e9a4a;background:none}section.v{border-color:#777;background:none}
.ref{font:11px monospace;vertical-align:super;margin-left:2px;color:#555;text-decoration:none;background:#eee;border-radius:3px;padding:0 3px}
blockquote{margin:.8em 0;padding:.5em 1em;background:#f6f0fb;border-radius:6px;font-style:italic}
.date{font:bold 14px sans-serif;color:#b06a00;display:inline-block;min-width:8.5em}
.warn{background:#fff6d6;border:1px solid #e8cf6a;padding:.5em .8em;border-radius:6px;font-size:.95em}
table{border-collapse:collapse;font:13px/1.4 sans-serif;width:100%}td{border-top:1px solid #ddd;padding:4px;vertical-align:top}
.legend span{display:inline-block;padding:2px 8px;border-radius:4px;margin:2px;font:13px sans-serif}"""
out=f"""<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>008 · Tesla et SpaceX — l’histoire</title><style>{css}</style></head><body>
{body}
<h2 class="v">Annexe : les faits cités ({len(used)})</h2><p>Chaque renvoi (ex. <span class="ref">F018</span>) pointe ici et vers <code>facts.json</code>.</p>
<table><tr><td><b>Id</b></td><td><b>Fait</b></td><td><b>Type · statut</b></td><td><b>Source</b></td></tr>{''.join(rows)}</table>
</body></html>"""
(base/'story_fr.html').write_text(out,encoding='utf-8')
print('facts cited:',len(used))
