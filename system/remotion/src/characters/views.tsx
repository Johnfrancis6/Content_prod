// Session 15: true profile and back views of a character (same parts, same units as parts.tsx).
// Profile faces +x (the Character's flip turns it to the left); back view shows no face.
import React, {useContext} from 'react';
import {FACE, INK, LW, shade} from './style';
import {Brows, Eye, Glasses3, Head, L, LipShape, Mouth, P, hairLayers, lw} from './parts';
import {CharacterDef, Expr} from './types';
import {CharacterLook} from './look';
import {about, cariOf} from './caricature';

const hairOf = (def: CharacterDef) => (def.hair.color === '#a3a8ae' && def.beard === 'full' ? '#f1f1f1' : def.hair.color);
const ear = (x: number, skin: string, flip = false) => (
  <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
    {P(`M${x - 6} 166 Q${x - 26} 168 ${x - 24} 190 Q${x - 22} 208 ${x - 4} 206 Z`, skin, 5.5)}
    {L(`M${x - 10} 178 Q${x - 18} 186 ${x - 10} 196`, 3.5, shade(skin, 0.7))}
  </g>
);

export const ProfileHead: React.FC<{def: CharacterDef; ex: Expr; blink: number; talk: number; lip?: LipShape; look?: number; flip?: boolean}> = ({def, ex, blink, talk, lip, look = 0, flip}) => {
  const c = useContext(CharacterLook) === 'sticker3' ? cariOf(def) : null;
  const hair = hairLayers(def.hair.style, def.hair.color, def.accent);
  // styles whose front drawing does not turn: their own side view
  const own = def.hair.style === 'receding' ? P('M80 204 Q62 112 124 78 Q160 62 200 78 Q178 112 182 152 Q158 160 150 214 Q108 228 80 204Z', def.hair.color, 6)
    : def.hair.style === 'long' ? P('M284 104 Q246 46 164 54 Q72 64 66 180 Q50 256 62 322 Q102 344 144 318 Q166 262 168 214 Q178 162 220 136 Q256 122 284 104Z', def.hair.color, 6)
    : def.hair.style === 'curtains' ? <>{P('M300 128 Q290 44 194 44 Q80 48 70 158 Q64 218 92 252 Q126 256 148 232 Q144 200 160 174 Q200 160 226 124 Q262 136 300 128Z', def.hair.color, 6)}{L('M104 170 Q110 92 196 74 M140 186 Q150 128 214 100', 4.5, shade(def.hair.color, 1.7))}</>
    : def.hair.style === 'crop' ? P('M298 112 Q282 48 190 48 Q84 52 76 150 Q72 206 96 236 Q124 244 142 222 Q140 190 156 166 Q176 166 184 150 Q186 124 206 118 Q222 130 236 112 Q250 126 264 108 Q280 122 298 112Z', def.hair.color, 6)
    : def.hair.style === 'pixie' ? <>{P('M300 134 Q304 44 196 40 Q78 42 66 140 Q62 200 92 238 Q124 246 144 224 Q150 206 152 178 Q166 152 186 166 Q200 176 204 150 Q256 152 300 134Z', def.hair.color, 6)}{L('M94 150 Q120 78 206 72 M128 160 Q160 104 262 104', 4.5, shade(def.hair.color, 0.8))}</> : null;
  const ex0 = 274 + 4 * look, ey = FACE.eyeY;
  const mx = 284, my = FACE.mouthY + (def.beard === 'full' ? 20 : 0);
  return (
    <>
      {hair.back && !own && <g transform="translate(-34 0)">{hair.back}</g>}
      <Head shape={def.head} skin={def.skin} />
      {/* nose: a bump on the front of the face */}
      <g transform={c ? about(1.15 * c.noseK, 1.1 * c.noseK, 314, 196) : undefined}>{P('M314 168 Q360 198 316 218', def.skin, LW * 0.8)}</g>
      {def.beard === 'full' && P('M176 214 Q190 300 262 300 Q312 290 318 226 Q300 250 270 250 Q236 240 206 248 Q186 240 176 214Z', hairOf(def), 6)}
      {def.beard === 'stubble' && P('M190 224 Q214 292 268 292 Q310 284 316 230 Q296 262 262 264 Q220 262 190 224Z', shade(def.skin, 0.82))}
      {def.beard === 'moustache' && P(`M${mx - 18} ${FACE.mouthY - 10} Q${mx + 8} ${FACE.mouthY - 26} ${mx + 26} ${FACE.mouthY - 10} Q${mx + 4} ${FACE.mouthY - 16} ${mx - 18} ${FACE.mouthY - 10}Z`, def.hair.color, 4)}
      {/* look sticker3: hair down to the nape, so the back of the skull is covered */}
      {c && !['bald', 'buzz', 'bob', 'receding', 'long', 'pixie'].includes(def.hair.style) && P('M236 84 Q110 34 76 130 Q66 196 96 240 Q124 246 146 226 Q140 196 154 166 Q172 122 236 108Z', def.hair.color, 6)}
      {own}
      {def.hair.style !== 'long' && ear(166, def.skin)}
      <g transform={c ? `translate(-30 0) ${about(c.hair[0], c.hair[1], 200, 150)}` : 'translate(-30 0)'}>{!own && hair.front}</g>
      <Eye k={ex.eyes} at={[ex0, ey]} open={blink} flip={flip} />
      <Brows k={def.brows?.weight && ex.brows === 'neutral' ? 'flat' : ex.brows} only={1} at={[[ex0, ey], [ex0, ey]]} weight={def.brows?.weight ?? 5} color={def.brows?.color ?? INK} />
      {c && def.glasses && <><Glasses3 kind={def.glasses} at={[[ex0, ey]]} k={c.glasses * 0.92} />{L(`M${ex0 - 36} ${ey - 6} L186 ${ey - 10}`, 7)}</>}
      {!c && def.glasses === 'round' && <>{P(`M${ex0 + 24} ${ey} A26 30 0 1 1 ${ex0 + 23.9} ${ey - 1} Z`, 'rgba(255,255,255,0.2)', 6)}{L(`M${ex0 - 26} ${ey - 4} L186 ${ey - 8}`, 6)}</>}
      {!c && def.glasses === 'thick' && <><rect x={ex0 - 28} y={ey - 24} width={56} height={46} rx={12} fill="rgba(255,255,255,0.18)" stroke={INK} style={{strokeWidth: lw(11)}} />{L(`M${ex0 - 28} ${ey - 6} L186 ${ey - 10}`, 8)}</>}
      {!c && def.glasses === 'square' && <><rect x={ex0 - 26} y={ey - 22} width={52} height={42} rx={8} fill="rgba(255,255,255,0.2)" stroke={INK} style={{strokeWidth: lw(6)}} />{L(`M${ex0 - 26} ${ey - 4} L186 ${ey - 8}`, 6)}</>}
      <g transform={`translate(${mx} 0) scale(0.62 1) translate(${-mx} 0)`}><Mouth k={ex.mouth} talk={talk} shape={lip} x={mx} y={my} /></g>
    </>
  );
};

// back of the head: ears, then a cap of hair over most of the head (bald: only a shine)
export const BackHead: React.FC<{def: CharacterDef}> = ({def}) => {
  const hair = hairLayers(def.hair.style, def.hair.color, def.accent);
  const st = def.hair.style;
  const c = useContext(CharacterLook) === 'sticker3' ? cariOf(def) : null;
  const cap = st === 'bald' ? null
    : st === 'bob' ? P('M66 190 Q50 46 200 50 Q350 46 334 190 L338 262 L62 262 Z', def.hair.color, 6)
    : st === 'receding' ? P('M84 226 Q74 130 118 108 Q200 132 282 108 Q326 130 316 226 Q300 250 200 254 Q100 250 84 226Z', def.hair.color, 5)
    : st === 'long' ? P('M74 176 Q54 40 200 44 Q346 40 326 176 Q350 250 338 322 Q200 352 62 322 Q50 250 74 176Z', def.hair.color, 6)
    : st === 'pixie' ? P('M72 206 Q46 60 196 44 Q352 40 328 206 Q312 244 262 246 L236 262 Q200 270 164 262 L138 246 Q88 244 72 206Z', def.hair.color, 6)
    : st === 'curly' ? <g transform="translate(0 6)">{hair.front}</g>
    : st === 'tousled' ? <>{hair.front}{P('M88 150 Q84 206 96 226 Q112 220 122 240 Q140 228 156 248 Q176 232 196 250 Q216 232 238 248 Q256 228 276 240 Q288 220 304 226 Q316 206 312 150 Q300 110 200 104 Q100 110 88 150Z', def.hair.color)}{L('M88 178 Q86 210 96 226 Q112 220 122 240 Q140 228 156 248 Q176 232 196 250 Q216 232 238 248 Q256 228 276 240 Q288 220 304 226 Q314 210 312 178', 6)}{L('M130 130 Q126 176 138 206 M186 124 Q178 176 188 214 M242 126 Q252 172 240 210', 4.5, shade(def.hair.color, 1.7))}</>
    : P('M84 214 Q70 60 200 54 Q330 60 316 214 Q300 244 200 250 Q100 244 84 214Z', def.hair.color, st === 'buzz' ? 0 : 6, st === 'buzz' ? {opacity: 0.85} : {});
  return (
    <>
      {ear(82, def.skin, true)}{ear(318, def.skin)}
      {c?.face ? P(c.face, def.skin, LW) : <Head shape={def.head} skin={def.skin} />}
      {c && st === 'curly' && P('M84 214 Q70 60 200 54 Q330 60 316 214 Q300 244 200 250 Q100 244 84 214Z', def.hair.color, 6)}
      {c ? <g transform={about(c.hair[0], c.hair[1], 200, 210)}>{cap}</g> : cap}
      {st === 'bald' && L('M150 100 Q200 80 250 100', 9, 'rgba(255,255,255,0.5)')}
      {st === 'ponytail' && <>{P('M186 96 Q166 190 198 262 Q232 190 214 96Z', def.hair.color, 6)}<circle cx={200} cy={100} r={12} fill={def.accent ?? '#e63946'} stroke={INK} style={{strokeWidth: lw(4)}} /></>}
      {st === 'bun' && hair.back}
      {def.beard === 'full' && P('M96 230 Q120 300 200 302 Q280 300 304 230 Q290 270 200 272 Q110 270 96 230Z', hairOf(def), 5)}
    </>
  );
};
