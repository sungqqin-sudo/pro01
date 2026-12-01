import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this repository as a project site at /pro01/.
// The deploy workflow passes BASE_URL=/pro01/; local dev and local builds keep '/'.
export default defineConfig({
  base: process.env.BASE_URL || '/',
  plugins: [react()],
});
