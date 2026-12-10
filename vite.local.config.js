import base from './vite.config.js';
export default { ...base, server: { hmr: false, port: 5296, strictPort: true } };
