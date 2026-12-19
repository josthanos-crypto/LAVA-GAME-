import { createServer } from 'vite';
import fs from 'node:fs';
const root = process.argv[2];
// node tools/servir_cruce.mjs <carpeta del juego> <carpeta de datos> [puerto]  (5319 si no se dice; sin recarga automática)
const OUT = process.argv[3].split('\\').join('/').replace(/\/?$/, '/');
const guardar = {
  name: 'guardar',
  configureServer(s) {
    s.middlewares.use((req, res, next) => {
      if (req.url.startsWith('/__datos/')) {
        const f = OUT + req.url.slice(9).replace(/[^\w.-]/g, '');
        if (!fs.existsSync(f)) { res.statusCode = 404; return res.end(); }
        res.setHeader('content-type', 'application/json');
        return res.end(fs.readFileSync(f));
      }
      if (!req.url.startsWith('/__guardar/') || req.method !== 'POST') return next();
      const f = OUT + req.url.slice(11).replace(/[^\w.-]/g, '');
      let d = '';
      req.on('data', c => d += c);
      req.on('end', () => { fs.writeFileSync(f, d); res.end('ok ' + d.length); });
    });
  },
};
const s = await createServer({ root, configFile: root + '/vite.config.js', plugins: [guardar], server: { port: +(process.argv[4] || 5319), strictPort: true, hmr: false } });
await s.listen();
s.printUrls();
