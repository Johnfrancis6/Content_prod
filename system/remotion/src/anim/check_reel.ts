// Automatic checks of story reel v2 (session 06e): motion speed (D-61, MO1) and framing (D-62, FR1), on the same
// logic as the picture (reel2.ts). Run from system/remotion:
//   node src/anim/check_reel.mjs [--from 0] [--to 688.6] [--out ../../videos/001-nvidia/05_production/reports]
// (check_reel.mjs bundles this file with esbuild and runs it.) Prints the failures and writes motion.json, framing.json.
import fs from 'fs';
import path from 'path';
import shotsData from '../../../../videos/001-nvidia/05_production/shots.json';
import voiceData from './voice_001-nvidia.json';
import {zoomRange, makeReel, ReelV2Data, toScreen, Body, bodyOf, ZOOM, SAFE, MIN_SHOT_S, W, H, FPS, faceBox, overlaps, speechBox, Cam, lampLevel} from './reel2';
import {Voice, currentLine} from './actor';
import {P2} from './rig';

const arg = (k: string, d: string) => {
  const i = process.argv.indexOf(`--${k}`);
  return i > 0 ? process.argv[i + 1] : d;
};
const R = makeReel(shotsData as unknown as ReelV2Data, voiceData as unknown as Voice & {frames: number});
const FROM = parseFloat(arg('from', '0'));
const TO = parseFloat(arg('to', '1e9'));
const OUT = arg('out', '../../videos/001-nvidia/05_production/reports');

// thresholds (starting points, calibrated on 06d and by eye; Franco calibrates; MO1 non-blocking until then)
export const MO = {hand: 1.1, foot: 1.25, head: 0.5, nod: 60, turn: 2.4, body_turn: 3.6, pan: 120, zoom: 0.12, light: 0.4};
// units: hand / foot / head in body heights per second; nod in px of head pitch per second; turn and body_turn in
// facing units per second (−1 profile left … 1 profile right); pan in screen px per second; zoom in × per second;
// light in lamp level per second

type MRow = {shot: string; who: string; what: string; max: number; at: number; limit: number; ok: boolean};
const motion: MRow[] = [];
type FRow = {shot: string; rule: string; detail: string; ok: boolean};
const framing: FRow[] = [];
const fail = (shot: string, rule: string, detail: string, ok: boolean) => framing.push({shot, rule, detail, ok});

const shots = R.DATA.shots.filter((s) => s.end > FROM && s.start < TO);
const dist = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

for (const sh of shots) {
  const sc = R.sceneOf(sh.scene);
  const f0 = R.fr(sh.start);
  const f1 = R.fr(sh.end) - 1;
  // ---------- motion ----------
  type S = {bh: number; hands: P2[]; feet: P2[]; head: P2; nod: number; turn: number; tw: number; alpha: number};
  const series: Record<string, S[]> = {};
  const cams: Cam[] = [];
  const lamps: number[] = [];
  for (let f = f0; f <= f1; f++) {
    const t = R.X0 + f / FPS;
    cams.push(R.camAt(sh, t));
    lamps.push(R.lampAt(sc, t));
    for (const p of R.poseScene(sc, f)) {
      const b = p.a.build;
      const bh = b.scale * (p.a.build.headRY * 2 + 182 + 354 + 18);
      (series[p.a.spec.id] ??= []).push({bh, hands: [p.joints.haL, p.joints.haR], feet: [p.joints.ankleL, p.joints.ankleR], head: p.joints.head, nod: p.pose.nod, turn: p.pose.turn, tw: p.pose.tw, alpha: p.pose.alpha});
    }
  }
  const peak = (who: string, what: string, vals: number[], limit: number) => {
    let mx = 0;
    let at = 0;
    vals.forEach((v, i) => {
      if (v > mx) [mx, at] = [v, i];
    });
    motion.push({shot: sh.id, who, what, max: +mx.toFixed(3), at: +(sh.start + (at + 1) / FPS).toFixed(2), limit, ok: mx <= limit});
  };
  for (const [who, s] of Object.entries(series)) {
    const c = (fn: (x: S) => number) => s.slice(1, -1).map((_, i) => (s[i].alpha < 0.5 || s[i + 2].alpha < 0.5 ? 0 : Math.abs(fn(s[i + 2]) - fn(s[i])) / 2 * FPS));
    const v = (fn: (x: S) => P2) => s.slice(1, -1).map((_, i) => (s[i].alpha < 0.5 || s[i + 2].alpha < 0.5 ? 0 : dist(fn(s[i + 2]), fn(s[i])) / 2 * FPS / s[i].bh));
    peak(who, 'hand', v((x) => x.hands[0]).map((a, i) => Math.max(a, v((x) => x.hands[1])[i])), MO.hand);
    peak(who, 'foot', v((x) => x.feet[0]).map((a, i) => Math.max(a, v((x) => x.feet[1])[i])), MO.foot);
    peak(who, 'head', v((x) => x.head), MO.head);
    peak(who, 'nod', c((x) => x.nod), MO.nod);
    peak(who, 'turn', c((x) => x.turn), MO.turn);
    peak(who, 'body_turn', c((x) => x.tw), MO.body_turn);
  }
  const cv = cams.slice(1, -1).map((_, i) => Math.hypot(cams[i + 2].cx - cams[i].cx, cams[i + 2].cy - cams[i].cy) / 2 * FPS * cams[i + 1].z);
  const zv = cams.slice(1, -1).map((_, i) => Math.abs(cams[i + 2].z - cams[i].z) / 2 * FPS / cams[i + 1].z);
  peak('camera', 'pan', cv, MO.pan);
  peak('camera', 'zoom', zv, MO.zoom);
  peak('light', 'lamp', lamps.slice(1).map((l, i) => Math.abs(l - lamps[i]) * FPS), MO.light);

  // ---------- framing ----------
  const dur = sh.end - sh.start;
  fail(sh.id, 'min-duration', `${dur.toFixed(2)} s`, dur >= MIN_SHOT_S - 0.01);
  const size = sh.frame?.size ?? sh.size;
  const subjects = sh.frame?.on ?? (sh.layers ?? []).filter((l: any) => l.kind === 'character').map((l: any) => l.id);
  if (!ZOOM[size] || !subjects.length) continue;
  const subjScale = Math.min(...R.poseScene(sc, f0).filter((p) => subjects.some((id: string) => p.a.spec.id === id || p.a.spec.cast === id) && p.a.spec.id !== sh.fg?.actor).map((p) => p.a.build.scale), 9);
  const [zl, zh] = zoomRange(size, subjScale);
  for (const k of [0.1, 0.5, 0.9]) {
    const t = sh.start + dur * k;
    const f = R.fr(t);
    const cam = R.camAt(sh, t);
    const tag = `@${t.toFixed(1)}`;
    if (k === 0.5) fail(sh.id, 'zoom-range', `${size} z=${cam.z.toFixed(2)} (${zl}–${zh})`, cam.z >= zl - 0.06 && cam.z <= zh * 1.07);
    const posed = R.poseScene(sc, f);
    const subs = posed.filter((p) => subjects.some((id: string) => p.a.spec.id === id || p.a.spec.cast === id) && p.a.spec.id !== sh.fg?.actor);
    for (const p of subs) {
      const b: Body = bodyOf(p.a, p.joints, p.pose);
      const y = (v: number) => toScreen(cam, [0, v])[1];
      const hx = toScreen(cam, b.head)[0];
      const fb = faceBox(toScreen(cam, b.head), b.r * cam.z);
      const inSafe = fb.x >= SAFE.x0 && fb.x + fb.w <= SAFE.x1 && fb.y >= SAFE.y0 - (size === 'close-up' ? fb.h * 0.25 : 0) && fb.y + fb.h <= SAFE.y1;
      fail(sh.id, 'head-in-safe-area', `${b.id} ${tag} face ${fb.x.toFixed(0)},${fb.y.toFixed(0)} ${fb.w.toFixed(0)}x${fb.h.toFixed(0)}`, inSafe);
      if (size === 'wide') fail(sh.id, 'wide-whole-body', `${b.id} ${tag} feet y=${y(b.feet).toFixed(0)} head top y=${y(b.headTop).toFixed(0)}`, y(b.feet) <= H * 0.98 && y(b.headTop) >= 0);
      if (size === 'medium' || size === 'over-the-shoulder') fail(sh.id, 'medium-waist-up', `${b.id} ${tag} hips y=${y(b.pelvis).toFixed(0)} (≥ ${(H * 0.93).toFixed(0)})`, y(b.pelvis) >= H * 0.93 && y(b.pelvis) <= H * 1.35);
      if (size === 'close-up') fail(sh.id, 'close-up-eyes-third', `${b.id} ${tag} eyes y=${y(b.eyes).toFixed(0)} (${(H * 0.27).toFixed(0)}–${(H * 0.46).toFixed(0)})`, y(b.eyes) >= H * 0.27 && y(b.eyes) <= H * 0.46);
      // never cut at a joint: the bottom edge stays ≥ 30 px from the neck, hips, knees and ankles
      const near = ([['neck', b.neck], ['hips', b.pelvis], ['knees', b.knees], ['ankles', b.ankles]] as [string, number][]).filter(([, v]) => Math.abs(y(v) - H) < 30).map(([n]) => n);
      fail(sh.id, 'no-cut-at-joint', `${b.id} ${tag} ${near.join(', ') || 'clear'}`, !near.length);
      if (subs.length === 1 && size !== 'wide') {
        const room = b.facing > 0 ? hx <= W * 0.6 : hx >= W * 0.4;
        fail(sh.id, 'look-room', `${b.id} ${tag} facing ${b.facing > 0 ? 'right' : 'left'} head x=${hx.toFixed(0)}`, room);
      }
    }
    const line = currentLine(R.VOICE, f);
    if (line) {
      const sb = speechBox(posed, cam, line, sh.fg?.actor);
      if (sb) {
        const hits = sb.faces.filter((fc) => overlaps(sb.box, fc)).length;
        fail(sh.id, 'bubble-clear-of-faces', `${line.id} ${tag} covers ${hits} face(s)`, hits === 0);
      }
    }
  }
}

fs.mkdirSync(OUT, {recursive: true});
const bad = motion.filter((m) => !m.ok);
const fbad = framing.filter((m) => !m.ok);
fs.writeFileSync(path.join(OUT, 'motion.json'), JSON.stringify({check: 'MO1 motion speed (D-61)', thresholds: MO, range: [FROM, TO], fails: bad.length, rows: motion}, null, 0));
fs.writeFileSync(path.join(OUT, 'framing.json'), JSON.stringify({check: 'FR1 framing (D-62)', range: [FROM, TO], fails: fbad.length, rows: framing}, null, 0));
const worst: Record<string, MRow> = {};
for (const m of motion) if (!worst[m.what] || m.max / m.limit > worst[m.what].max / worst[m.what].limit) worst[m.what] = m;
console.log(`shots ${shots.length} | motion: ${bad.length} over the limit of ${motion.length} | framing: ${fbad.length} fails of ${framing.length}`);
console.log('worst per measure:', Object.values(worst).map((m) => `${m.what} ${m.max}/${m.limit} (${m.shot} ${m.who} @${m.at})`).join(' · '));
for (const m of bad.slice(0, 60)) console.log(`  MO ${m.shot} ${m.who} ${m.what} ${m.max} > ${m.limit} @${m.at}`);
for (const m of fbad.slice(0, 80)) console.log(`  FR ${m.shot} ${m.rule}: ${m.detail}`);
void lampLevel;
