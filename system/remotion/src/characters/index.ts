// Separate Remotion entry for the character base (does not touch 002's Root.tsx):
//   npx remotion render src/characters/index.ts CharDemo out.mp4
//   npx remotion still  src/characters/index.ts CastSheet-founder out.png
import {registerRoot} from 'remotion';
import {CharactersRoot} from './Root';
registerRoot(CharactersRoot);
