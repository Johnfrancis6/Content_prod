// A line of customers that moves up when one of them leaves. line({t, n, head, back, gap, leave, look, st}) -> [{look, st}] for cast.
//   head: where the first stands; back: direction of the line (away from the counter); leave: [{i, t, to}] = person i steps out at t and walks toward `to`; the others close the gap, one after the other.
//   look(i) gives the person, st(i, place) what is special (face, umbrella, newspaper). Times are seconds of the film: nothing is random.
import {FACES, gait, soft} from '../characters/cinema_v6/acting.mjs'; import {D, add, clamp, mix, mul, norm, sub} from '../characters/cinema_v6/vec.mjs'; import {EXTRA} from '../characters/cinema_v6/cast.mjs';
const SP = 1.15, yawOf = (d) => Math.atan2(d[0], d[2]) / D, len = (v) => Math.hypot(...v);
export const line = ({t, n = 10, head = [0, 0, 1.25], back = [.35, 0, 1], gap = .62, leave = [], look = EXTRA, st = () => ({}), eyes = [0, 1.4, 0], light, tint}) => {
  const b = norm(back), at = (p) => add(head, mul(b, p * gap)), gone = new Map(leave.map((l) => [l.i, l]));
  return Array.from({length: n}, (_, i) => {
    // place after each departure, and how far along the last step
    let pos = at(i), walked = 0, v = 0, place = i; const mine = gone.get(i);
    for (const l of [...leave].sort((a, c) => a.t - c.t)) { if (l.i >= i || (mine && l.t >= mine.t)) continue; const t0 = l.t + .35 + .14 * (place - 1), k = soft((t - t0) / .7); if (k > 0) { pos = add(pos, mul(b, -gap * k)); walked += gap * k; if (k < 1) v = 1; } place--; }
    let yaw = yawOf(mul(b, -1)), aim = eyes, extra = {};
    if (mine && t > mine.t) { const u = t - mine.t, to = mine.to || [pos[0] > 0 ? 6 : -6, 0, 4], d = norm(sub(to, pos)), k = clamp((u - .25) / .5), dist = Math.max(0, u - .35) * SP * k; pos = add(pos, mul(d, Math.min(dist, len(sub(to, pos))))); walked += dist; v = dist > 0 ? 1 : 0; let dy = yawOf(d) - yaw; dy = ((dy + 540) % 360) - 180; yaw += dy * soft(u / .55); aim = add(pos, add(mul(d, 3), [0, 1.3, 0])); extra = {left: clamp(u / .55)}; }
    const g = gait(walked + i * .3), s = {f: {...FACES.calm, tilt: 0}, pos, yaw, aim, gaze: aim, ...(v ? {...g, ...g.hands} : {lean: 2, l: {at: [.25, -.4, .12]}, r: {at: [-.25, -.4, .12]}}), ...st(i, {place, pos, yaw, ...extra})};
    return {look: look(i), st: s, ...(light ? {light} : {}), ...(tint ? {tint} : {})};
  });
};
