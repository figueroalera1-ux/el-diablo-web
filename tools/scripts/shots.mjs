import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// El proyecto vive dos niveles arriba de tools/scripts/
const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..').replace(/\\/g, '/');
const entradas = process.argv.slice(2).length ? process.argv.slice(2) : ['index.html'];

const aUrl = (r) => {
  if (/^https?:\/\//i.test(r)) return r;
  if (r.startsWith('file:')) return r;
  return 'file:///' + raiz + '/' + r.replace(/^[.\\/]+/, '').replace(/\\/g, '/');
};

const anchos = [1440, 390];
await mkdir(path.join(raiz, '.shots'), { recursive: true });
const browser = await chromium.launch();

for (const entrada of entradas) {
  const url = aUrl(entrada);
  for (const w of anchos) {
    const page = await browser.newPage({
      viewport: { width: w, height: w > 800 ? 900 : 844 },
    });
    try {
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      await page.evaluate(async () => {
        await new Promise((res) => {
          let y = 0;
          const paso = () => {
            y += 600;
            window.scrollTo(0, y);
            if (y < document.body.scrollHeight) setTimeout(paso, 60);
            else { window.scrollTo(0, 0); setTimeout(res, 400); }
          };
          paso();
        });
      });
      const limpio = entrada.replace(/[^a-z0-9]+/gi, '_').replace(/^_+|_+$/g, '') || 'home';
      const nombre = limpio + '-' + w + '.png';
      await page.screenshot({ path: path.join(raiz, '.shots', nombre), fullPage: true });
      console.log('  captura: ' + nombre);
    } catch (e) {
      console.error('  fallo: ' + url + ' - ' + e.message);
    } finally {
      await page.close();
    }
  }
}

await browser.close();
