import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { compile } from 'svelte/compiler';

const config = readFileSync('src/lib/config.js', 'utf8');
const files = ['src/components/Hero.svelte', 'src/components/Snow.svelte', 'src/routes/+page.svelte'];

for (const enabled of [true, false]) {
  // Compile both branches without changing the checked-in configuration.
  const configUrl = `data:text/javascript;base64,${Buffer.from(config.replace(/= (true|false);/, `= ${enabled};`)).toString('base64')}`;
  for (const filename of files) {
    const source = readFileSync(filename, 'utf8').replaceAll("'$lib/config.js'", JSON.stringify(configUrl));
    const { js } = compile(source, { filename, generate: 'server' });
    if (!filename.endsWith('Hero.svelte')) continue;
    // Import the real compiled component and render its config-dependent images.
    const temp = new URL(`../src/components/.check-christmas-${enabled}.mjs`, import.meta.url);
    const { writeFileSync, unlinkSync } = await import('node:fs');
    writeFileSync(temp, js.code);
    try {
      const { render } = await import('svelte/server');
      const { default: Hero } = await import(temp.href);
      const { body } = render(Hero);
      assert.equal(body.includes('christmas-light'), enabled);
      assert.equal(body.includes('personalportrait.jpeg'), !enabled);
      assert.equal(body.includes('portrait-cutout-v2.png'), !enabled);
      assert.equal(/class="portrait-scene[^\"]*\bchristmas\b/.test(body), enabled);
      const sources = [...body.matchAll(/(?:src|srcset)="([^"]+)"/g)];
      for (const [, value] of sources) {
        for (const item of value.split(',')) {
          const asset = item.trim().split(' ')[0];
          assert.ok(existsSync(`static${asset}`), `Missing asset: ${asset}`);
        }
      }
    } finally {
      unlinkSync(temp);
    }
  }
}

const snow = readFileSync('src/components/Snow.svelte', 'utf8');
assert.match(snow, /prefers-reduced-motion: reduce/);
assert.match(snow, /pointer-events: none/);
console.log('Christmas on/off rendering, responsive assets and snow safeguards passed.');
