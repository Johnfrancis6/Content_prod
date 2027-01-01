// Contact sheets of the kit: node sheet.mjs <turn|faces|hands|cast> out.jpg
import {camera} from './camera.mjs'; import {draw} from '../characters/cinema_v6/puppet.mjs'; import * as C from '../characters/cinema_v6/cast.mjs'; import {FACES} from '../characters/cinema_v6/acting.mjs'; import {ride} from '../characters/cinema_v6/hands.mjs';
const LIGHT = {at: [2.5, 2.6, 2], warm: 'rgba(255,196,110,.55)', edge: '#46507e'};
const leo = {obj: 'phone', shell: '#ff7a1a', draw: ride({price: '$89.05', old: '$98.95', color: '#d0560a'})}, nina = {obj: 'phone', shell: '#149b8a', draw: ride({price: '$65.95', color: '#0f7f72'})};
export const SHEETS = {
  turn: () => [C.LEO, C.NINA].flatMap((look, j) => [0, 35, 70, 90, 130, 180, 235, 300].map((a) => ({look, fov: 30, st: {yaw: a, f: FACES[j ? 'amused' : 'smug'], lean: 4, side: 2, pelvis: {dx: .03}, l: {at: [.2, -.5, .1]}, r: {at: [-.16, -.22, .32], ...(j ? nina : leo)}}}))),
  cast: () => [C.DETECTIVE, C.SAM, C.MERCHANT].flatMap((look) => [0, 35, 90, 180, 300].map((a) => ({look, fov: 30, st: {yaw: a, f: FACES.calm, lean: 3, l: {at: [.26, -.1, .2], hand: 'open', dir: [.3, 1, .2], palm: [0, 0, 1]}, r: {at: [-.2, -.5, .1]}}}))),
  faces: () => [C.LEO, C.NINA].flatMap((look, j) => Object.keys(FACES).map((n, i) => ({look, name: n, fov: 15, up: 1.5, st: {yaw: j ? -25 : 25, f: FACES[n], gaze: [j ? 2 : -2, 1.3, 2], mouth: n === 'joy' ? {o: .8, s: 'o'} : n === 'wonder' ? {o: .6, s: 'r'} : {o: 0}}}))),
  hands: () => [...[['phone', 0], ['phone', 150], ['phone', 60]].map(([obj, yaw]) => ({obj, yaw, h: leo})), ...['apple', 'pen', 'wheel', 'paper'].map((obj) => ({obj, yaw: 0, h: {obj}})), ...['relax', 'open', 'point', 'fist', 'flat'].map((hand) => ({name: hand, h: {hand, dir: [0, 1, .1], palm: [0, 0, 1]}}))].flatMap(({obj, yaw = 0, h, name}) => [1, -1].map((s) => ({look: C.LEO, name: (name || obj + yaw) + (s > 0 ? ' L' : ' R'), fov: 9, aim: [s * .22, 1.02, .3], st: {yaw: 0, f: FACES.calm, [s > 0 ? 'l' : 'r']: {at: [s * .22, -.12, .36], face: [s * .22, 1.1, 9], yaw, ...h}, [s > 0 ? 'r' : 'l']: {at: [-s * .3, -.5, 0]}}}))),
};
export const sheet = (name, w = 480, h = 540) => {
  const it = SHEETS[name](), n = name === 'hands' ? 8 : name === 'cast' ? 5 : name === 'faces' ? 6 : 8, cv = document.createElement('canvas'); cv.width = n * w; cv.height = Math.ceil(it.length / n) * h; const g = cv.getContext('2d');
  it.forEach((o, i) => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d'); x.fillStyle = '#5b78a8'; x.fillRect(0, 0, w, h); const cam = camera({pos: [0, o.aim ? 1.1 : o.up || 1.05, 4.2], to: o.aim || [0, o.up || .95, 0], fov: o.fov, W: w, H: h}); draw(x, cam, o.look, {pos: [0, 0, 0], ...o.st}, LIGHT); x.fillStyle = '#fff'; x.font = '22px sans-serif'; x.fillText(o.name || '', 8, 24); g.drawImage(c, i % n * w, Math.floor(i / n) * h); });
  return cv.toDataURL('image/jpeg', .9).split(',')[1];
};
