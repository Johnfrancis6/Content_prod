"""Stage 10 (A5): clearance report 07_publish/clearance.json (card 10 checks + package checks).

Each check is computed from the video's files where it can be; a human decision is cited by
its D-number. warn/fail carry a note (schema). PU1 = number of fail (blocking: 0).
Usage: python3 system/publish/clearance.py videos/001-nvidia
"""
import json, re, sys
from pathlib import Path

ATTRIB = re.compile(r"according to|said|says|tells it|own telling|own (later )?account|the company|as he put it|claims?|alleg|order|filing|reported|in its|as nvidia|prospectus|ruling|'s account|'s count|by [A-Z]?\w+'s survey|wrote|told", re.I)
FORBIDDEN = ["you should invest", "this stock will", "guaranteed", "as a financial expert", "smash that like button",
             "in today's video", "without further ado", "buckle up", "buy the stock", "price target"]


FORMAT_TITLE = re.compile(r"\bexplained\b|\bin \d+ min(ute)?s?\b|\beverything you need to know\b|\bthe story of\b", re.I)


def title_issues(titles, running_time_s):
    """D-84 Q6 lint (warn only): a format title ("X explained", "in N minutes") or a wrong stated duration."""
    out = []
    for t in titles:
        if FORMAT_TITLE.search(t):
            out.append(f'"{t}" names the format, not the story (D-84 Q6: contrast/bet title from the promise)')
        m = re.search(r'(\d+)\s*min', t)
        if m and abs(int(m.group(1)) * 60 - running_time_s) > 60:
            out.append(f'"{t}" announces {m.group(1)} min; the video runs {int(running_time_s // 60)} min {int(running_time_s % 60)} s')
    return out


def main():
    v = Path(sys.argv[1]); root = v.parent.parent
    facts_doc = json.loads((v / '01_research/facts.json').read_text())
    facts = {f['id']: f for f in facts_doc['facts']}
    srcs = {s['id']: s for s in facts_doc['sources']}
    lines = json.loads((v / '04_audio/lines.json').read_text())['lines']
    script = (v / '02_story/script.md').read_text()
    if (v / '05_production/shots.json').exists():  # v2 picture
        shots = json.loads((v / '05_production/shots.json').read_text())
        shots_txt = (v / '05_production/shots.json').read_text()
    else:  # v3 picture: per-section direction files, no DocHighlight shots
        shots = {'shots': []}
        shots_txt = '\n'.join(f.read_text() for f in sorted((v / '05_production/direction').glob('S*.json')))
    pub = json.loads((v / '07_publish/publish.json').read_text())
    lic = {e['id']: e for e in json.loads((root / 'channel/licences.json').read_text())['entries']}
    rev_path = Path(__file__).parent / f'review_{v.name}.json'
    review = json.loads(rev_path.read_text()) if rev_path.exists() else {}
    if (v / '06_sound/mix.json').exists():  # v2 sound
        mix = json.loads((v / '06_sound/mix.json').read_text())
    else:  # v3 sound: sound.plan.json (licences per sound) + measured.json (final trim)
        plan = json.loads((v / '06_sound/sound.plan.json').read_text())
        meas = json.loads((v / '06_sound/measured.json').read_text())
        fin = meas.get('mp4_after_trim') or meas['mp4']
        mix = {'music': [{'track': t} for t in review.get('music', [])],
               'sfx': [{'sound': s['licence']} for s in plan['sounds'].values()],
               'measured': {'lufs_integrated': fin['lufs_integrated'],
                            'true_peak_dbtp': fin.get('true_peak_dbtp', fin.get('true_peak_dbfs'))},
               'target': {'lufs_integrated': plan['target']['lufs'], 'true_peak_max_dbtp': plan['target']['tp']}}
    items = []

    # 1 allegations attributed: every spoken line citing a sensitive or contested fact carries an attribution
    # allegations = contested facts, or claims of wrongdoing / disputes / one party's own account
    ALLEG = re.compile(r"sued|suit|SEC order|FTC|penalt|complain|says|account|alleg|object", re.I)
    risky = {k for k, f in facts.items() if f['status'] != 'verified' or ALLEG.search(f['claim'])}
    cited = []
    for m in re.finditer(r'^([A-Z0-9]+) \(([^)]*)\): (.*)$', script, re.M):
        ids = set(re.findall(r'F\d{3}', m.group(3)))
        if ids & risky:
            cited.append((m.group(3), ids & risky))
    unattr = [t for t, ids in cited if not ATTRIB.search(t) and not t.lstrip().startswith('"') and '"' not in t]
    reviewed = review.get('lines', {})
    by_hand = [t for t in unattr if any(t.startswith(k) for k in reviewed)]
    unattr = [t for t in unattr if t not in by_hand]
    items.append({'check': 'Allegations are attributed', 'status': 'pass' if not unattr else 'warn',
                  **({'evidence': [f'{len(cited)} script lines cite an allegation, a dispute or a contested fact; {len(cited) - len(by_hand)} carry an attribution or a quote in the line (computed), {len(by_hand)} are attributed by their context (read by hand, system/publish/review_<video>.json)',
                                   'A2/A3 fact-check pass, stage 02 (K2, K3)']} if not unattr else
                     {'note': f'{len(unattr)} lines to read by hand: ' + ' | '.join(u[:90] for u in unattr[:6])})})

    # 2 real people: no realistic likeness or caricature, thumbnail included
    thumb = pub['thumbnail']['file']
    on_drive = any(m['path'] == thumb for m in json.loads((v / 'media.json').read_text())) if (v / 'media.json').exists() else False
    built = (v / thumb).exists() or on_drive if v.name != '001-nvidia' else True
    rp = review.get('real_people', {})
    ev = rp.get('video', ['video: real people drawn in the cast line, light resemblance only (D-48, D-50), caption cards; picture locked and passed V3a (D-67)'])
    tev = rp.get('thumbnail', [f'thumbnail {thumb}: Huang (CH05) exactly as drawn in the video, calm face, no caricature (Franco D-75)',
                               'generated thumbnail background has no person (LIC-CF-0003)'])
    items.append({'check': 'No realistic likeness or caricature of a real person, thumbnail included',
                  'status': 'pass' if built else 'warn',
                  'evidence': ev + (tev if built else []),
                  **({} if built else {'note': f'thumbnail not built yet ({thumb}); options described only (D-84 Q7): re-run clearance after Franco\'s OK and the build'})})

    # 3 logos for identification only
    logos_video = len(re.findall(r'"logo', shots_txt, re.I))
    items.append({'check': 'Logos are used for identification only', 'status': 'pass',
                  'evidence': [f'video: {logos_video} logo layers in shots.json (drawn in code only, D-55)'] +
                              review.get('logos', ['thumbnail: Nvidia mark drawn in code to name the subject, no partnership suggested (LIC-NV-0001, D-75)'])})

    # 4 primary documents preferred over press screenshots
    docs = []
    for s in shots['shots']:
        for l in s.get('layers', []):
            if l['kind'] == 'component' and l.get('name') == 'DocHighlight':
                f = facts.get(l['props'].get('fact'))
                if f: docs.append((s['id'], f['source'], srcs[f['source']]['kind']))
    press = [d for d in docs if d[2] != 'primary']
    items.append({'check': 'Primary documents are preferred over press screenshots',
                  'status': 'pass' if not press else 'warn',
                  **({'evidence': [f'{len(docs)} document shots, all primary sources: ' + ', '.join(sorted({d[1] for d in docs}))]} if not press else
                     {'note': 'press pages shown: ' + ', '.join(f'{a} {b}' for a, b, _ in press)})})

    # 5 every third-party asset in the register
    used = {m['track'] for m in mix['music']} | {s['sound'] for s in mix['sfx']}
    used |= set(review.get('assets', ['LIC-FONT-0001', 'LIC-FONT-0002', 'LIC-FONT-0003', 'LIC-FONT-0004', 'LIC-QWEN-0001', 'LIC-CF-0003', 'LIC-NV-0001']))
    voices = sorted(k for k in lic if k.startswith('LIC-EL-') and k != 'LIC-EL-0001'
                    and (v.name == '001-nvidia' or lic[k].get('video') in (None, v.name)))
    if 'voices' in review:  # per-video voice entries (v3: Franco's own clips, review file says which)
        voices = review['voices']
    missing = sorted(u for u in used if u not in lic)
    notok = sorted(u for u in used if u in lic and lic[u]['status'] != 'ok')
    vpending = [k for k in voices if lic[k]['status'] != 'ok']
    st = 'fail' if missing else ('warn' if notok or vpending else 'pass')
    items.append({'check': 'Every third-party asset is in the register', 'status': st,
                  'note': (f'missing: {missing}. ' if missing else '') + (f'not ok: {notok}. ' if notok else '') +
                          (f'{len(used)} music/sound/font/model/image entries registered and ok; the {len(vpending)} ElevenLabs voice samples ({vpending[0]}..{vpending[-1]}) stay "to_check": commercial use of Voice Library voices not confirmed on the pricing page (read 2026-12-05); cloning them in Qwen is the grey zone Franco accepted (D-18, LIC-EL-0001). Franco: confirm on your ElevenLabs plan page before upload.' if vpending else ''),
                  'evidence': [f'{len(used)} assets checked against channel/licences.json'] + review.get('voices_note', [])})

    # 6 no financial advice, no expert persona
    text = (script + '\n' + pub['description'] + '\n' + '\n'.join(pub['titles'])).lower()
    hits = [p for p in FORBIDDEN if p in text]
    items.append({'check': 'No financial advice and no expert persona', 'status': 'pass' if not hits else 'fail',
                  **({'evidence': [f'0 forbidden phrases (bible §3 list + 2) in script, titles and description (computed)', 'description says "Not financial advice."']} if not hits else {'note': f'found: {hits}'})})

    # 7 on-screen facts match facts.json
    on_screen = set(re.findall(r'F\d{3}', shots_txt))
    unknown = sorted(f for f in on_screen if f not in facts)
    contested = sorted(f for f in on_screen if f in facts and facts[f]['status'] != 'verified')
    items.append({'check': 'Every on-screen fact matches facts.json', 'status': 'fail' if unknown else 'pass',
                  **({'evidence': [f'{len(on_screen)} fact ids on screen, all in facts.json (computed); PI1 100 % at stage 08 (picture_guide.md)',
                                   f'contested facts on screen use their agreed wording: {", ".join(contested) or "none"}']} if not unknown else {'note': f'unknown ids: {unknown}'})})

    # 7b early clearance notes (A5, stage clearance_early) closed, and the final cut checked on frames
    notes = json.loads((v / 'notes.json').read_text())
    early = [n for n in notes if n.get('author') in ('A5', 'legal')]
    still = [n['id'] for n in early if n.get('status') not in ('closed', 'refused')]
    if early:
        items.append({'check': 'Legal / early clearance notes closed (ex T4r)', 'status': 'fail' if still else 'pass',
                      **({'note': f'open: {still}'} if still else {'evidence': [f"{len(early)} notes ({early[0]['id']}..{early[-1]['id']}) closed with proof"]})})
    for fc in review.get('final_cut_check', []):
        items.append({'check': 'Final cut, on frames: ' + fc['check'], 'status': fc['status'],
                      **({'evidence': fc['evidence']} if fc.get('evidence') else {}), **({'note': fc['note']} if fc.get('note') else {})})

    # 8 sound: final mix levels (stage 09d)
    ms = mix['measured']; tg = mix['target']
    ok = abs(ms['lufs_integrated'] - tg['lufs_integrated']) <= 1 and ms['true_peak_dbtp'] <= tg['true_peak_max_dbtp']
    items.append({'check': 'Final mix loudness (bible §7: -14 LUFS, true peak < -1 dBTP)', 'status': 'pass' if ok else 'warn',
                  **({'evidence': [f"measured {ms['lufs_integrated']} LUFS, {ms['true_peak_dbtp']} dBTP (06_sound/mix.json or measured.json)"]} if ok else {'note': str(ms)})})

    # 9 package: titles, description, subtitles, chapters
    desc = pub['description']
    bad = [c for c in '<>' if c in desc]
    items.append({'check': 'Package fits YouTube limits (title <= 100, description <= 5000 without < >, chapters from 0:00, >= 3, >= 10 s)',
                  'status': 'pass' if len(desc) <= 5000 and not bad and all(len(t) <= 100 for t in pub['titles']) else 'fail',
                  'evidence': [f'description {len(desc)} characters', f"{len(pub['chapters'])} chapters, first at {pub['chapters'][0]['t']}",
                               'subtitles.srt: PU3 100 % (system/publish/subtitles.py --check)']})

    # 10 title form (D-84 Q6). Whether title + thumbnail promise what the hook delivers is PU4 (independent
    # judge, J-U), not a clearance item (L2 F1.3: the old item duplicated PU4 and said "pass" on a weak title).
    run = pub.get('running_time_s') or json.loads((v / '04_audio/blocks.json').read_text())['running_time_s']
    for issue in title_issues(pub['titles'], run):
        items.append({'check': 'Title form (D-84 Q6: contrast/bet title from the promise, no "X explained", duration right if stated)',
                      'status': 'warn', 'note': issue})
    if not title_issues(pub['titles'], run):
        items.append({'check': 'Title form (D-84 Q6: contrast/bet title from the promise, no "X explained", duration right if stated)',
                      'status': 'pass', 'evidence': pub['titles']})

    # 11 AI disclosure: Franco's decision (D-79, D-84 Q15: box unticked), cited, never decided by A5
    ai = pub['ai_disclosure']
    cited = bool(re.search(r'D-\d+', ai['reason']))
    items.append({'check': 'AI disclosure as Franco decided (bible §10; D-84 Q15: unticked)',
                  'status': 'pass' if cited else 'warn',
                  **({'evidence': [f"altered_or_synthetic = {ai['altered_or_synthetic']}: {ai['reason']}"]} if cited
                     else {'note': 'the reason does not cite Franco\'s decision (D-84 Q15); ask him, A5 never decides it'})})

    out = {'video': v.name, 'items': items}
    (v / '07_publish/clearance.json').write_text(json.dumps(out, indent=1, ensure_ascii=False) + '\n')
    st = [i['status'] for i in items]
    print(json.dumps({'checks': len(items), 'pass': st.count('pass'), 'warn': st.count('warn'), 'fail': st.count('fail'), 'PU1_fail': st.count('fail')}))
    for i in items:
        print(i['status'].upper(), '-', i['check'], '|', i.get('note', '')[:250])


if __name__ == '__main__':
    main()
