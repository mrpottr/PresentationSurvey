import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { join } from 'path'
import { existsSync, readFileSync } from 'fs'

const serveRootImagesPlugin = () => ({
  name: 'serve-root-images',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const decodedUrl = decodeURIComponent(req.url);
      if (decodedUrl.startsWith('/images/')) {
        const fileName = decodedUrl.slice(8).split('?')[0];
        const filePath = join(import.meta.dirname, 'images', fileName);
        if (existsSync(filePath)) {
          res.setHeader('Content-Type', getMimeType(filePath));
          res.end(readFileSync(filePath));
          return;
        }
      }
      next();
    });
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const decodedUrl = decodeURIComponent(req.url);
      if (decodedUrl.startsWith('/images/')) {
        const fileName = decodedUrl.slice(8).split('?')[0];
        const filePath = join(import.meta.dirname, 'images', fileName);
        if (existsSync(filePath)) {
          res.setHeader('Content-Type', getMimeType(filePath));
          res.end(readFileSync(filePath));
          return;
        }
      }
      next();
    });
  }
});

function getMimeType(filePath) {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.gif')) return 'image/gif';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'application/octet-stream';
}

export default defineConfig({
  plugins: [tailwindcss(), react(), serveRootImagesPlugin()],
})
