// node sheets_cli.mjs out_dir [turn faces hands cast]
import fs from 'node:fs'; import {open} from './serve.mjs';
const [dir, ...n] = process.argv.slice(2); fs.mkdirSync(dir, {recursive: true}); const {pg, close} = await open('system/cinema/sheet.mjs'); for (const x of n.length ? n : ['turn', 'faces', 'hands', 'cast']) { fs.writeFileSync(`${dir}/${x}.jpg`, Buffer.from(await pg.evaluate((x) => window.m.sheet(x), x), 'base64')); console.log(x); } await close();
