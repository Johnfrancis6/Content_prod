// Load a .lips.json from public/ once (delayRender keeps the frame until it is there).
import {useEffect, useState} from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import {Lips} from './anim';

export const useLips = (file: string): Lips | null => {
  const [lips, setLips] = useState<Lips | null>(null);
  const [handle] = useState(() => delayRender(`lips ${file}`));
  useEffect(() => {
    fetch(staticFile(file)).then((r) => (r.ok ? r.json() : null)).then((d) => { setLips(d); continueRender(handle); }).catch(() => continueRender(handle));
  }, [file, handle]);
  return lips;
};
