// 把複習頁的明文資料夾加密成 content.js。明文和密碼都不放進這個 repo。
// 用法：LADDER_PASSWORD='…' node final/ladder/encrypt.mjs <明文資料夾>
// 同一組密碼會沿用原本的 salt，已經記住密碼的裝置更新後不必重新輸入。換密碼請加 --new-salt。
import { readFileSync, writeFileSync, existsSync, realpathSync } from 'node:fs';
import { webcrypto as c, randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join, sep } from 'node:path';

const [dir, flag] = process.argv.slice(2), password = process.env.LADDER_PASSWORD;
if (!dir || !password) throw Error('需要明文資料夾和 LADDER_PASSWORD');
if (password.length < 16) throw Error('密碼至少 16 個字：檔案是公開的，太短可以離線猜出來');
const repo = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
if ((realpathSync(dir) + sep).startsWith(repo + sep)) throw Error('明文資料夾不能放在 repo 裡');

const html = readFileSync(join(dir, 'index.html'), 'utf8');
const plain = JSON.stringify({
  css: readFileSync(join(dir, 'style.css'), 'utf8'),
  body: html.match(/<body>([\s\S]*?)<script/)[1],
  js: [...html.matchAll(/<script src="([^"]+)"/g)].map(m => readFileSync(join(dir, m[1]), 'utf8')).join('\n;\n'),
});

const out = fileURLToPath(new URL('content.js', import.meta.url));
const old = existsSync(out) && flag !== '--new-salt' && JSON.parse(readFileSync(out, 'utf8').match(/\{.*\}/)[0]);
const salt = old ? Buffer.from(old.salt, 'base64') : randomBytes(16), iv = randomBytes(12), iter = old ? old.iter : 1_000_000;
const base = await c.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
if (old) await c.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(old.iv, 'base64') }, key, Buffer.from(old.data, 'base64'))
  .catch(() => { throw Error('密碼和上一次不同。要換密碼請加 --new-salt'); });
const data = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plain));
const b = x => Buffer.from(x).toString('base64');
writeFileSync(out, `window.LADDER=${JSON.stringify({ iter, salt: b(salt), iv: b(iv), data: b(data) })};\n`);
console.log('完成', out);
