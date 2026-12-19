// Генерирует Android-проект (TWA) из twa-manifest.json с помощью @bubblewrap/core.
const fs = require('fs');
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@bubblewrap/core');

(async () => {
  const data = JSON.parse(fs.readFileSync('twa-manifest.json', 'utf8'));
  const manifest = new TwaManifest(data);
  const err = manifest.validate();
  if (err) throw new Error(err);
  await new TwaGenerator().createTwaProject('./app', manifest, new ConsoleLog('twa'));
  console.log('project generated');
})().catch((e) => { console.error(e); process.exit(1); });
