// Small pieces shared by the places of details.mjs and market.mjs.
import {paint} from '../stage.mjs'; import {grad, rad} from './street.mjs';
export const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, INK = '#0b0b10';
export const plain = (sky, fog = [.05, .05, .12], fogD = .0) => ({fog, fogD, sky: (c, W, H) => { c.fillStyle = sky; c.fillRect(0, 0, W, H); }});
export const handFont = '700 92px Kalam';
export const sq = (x, y, w, h, z) => [[x - w / 2, y + h / 2, z], [x + w / 2, y + h / 2, z], [x + w / 2, y - h / 2, z], [x - w / 2, y - h / 2, z]];
export const AWN = paint(1600, 420, (c, W) => { for (let i = 0; i < 12; i++) { const w = W / 12; c.fillStyle = i % 2 ? '#fff6e0' : '#3f9a6a'; c.beginPath(); c.moveTo(i * w, 0); c.lineTo(i * w + w, 0); c.lineTo(i * w + w, 330); c.arc(i * w + w / 2, 330, w / 2, 0, Math.PI); c.closePath(); c.fill(); c.lineWidth = 7; c.strokeStyle = INK; c.stroke(); } c.fillStyle = 'rgba(30,40,90,.16)'; c.fillRect(0, 240, W, 60); });
export const COUNTER = paint(1024, 420, (c, W, H) => { c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#a8643c'], [1, '#4d2a38']]); c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(40,10,30,.45)'; for (let x = 0; x < W; x += 128) c.fillRect(x, 0, 7, H); c.fillStyle = '#c98048'; c.fillRect(0, 0, W, 34); c.fillStyle = 'rgba(0,0,20,.35)'; c.fillRect(0, 34, W, 16); }), TOP = paint(512, 256, (c, W, H) => { c.fillStyle = '#c07a46'; c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 256, 120, 300, [[0, 'rgba(255,224,150,.6)'], [1, 'rgba(80,30,50,.5)']]); c.fillRect(0, 0, W, H); });
export const POST = paint(64, 512, (c) => { c.fillStyle = '#9a6238'; c.fillRect(6, 0, 52, 512); c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(6, -9, 52, 530); });
