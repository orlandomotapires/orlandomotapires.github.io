import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Files in public/ (assets/…) are copied as they are, so the paths stay the
// same as on the plain-HTML site.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
