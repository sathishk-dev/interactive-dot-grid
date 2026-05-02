import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs', 'iife'],
  globalName: 'InteractiveDotGrid',
  dts: true,
  clean: true,
  minify: true,
  sourcemap: true,
  target: 'es2020',
  outExtension: ({ format }) => {
    if (format === 'cjs') return { js: '.cjs' };
    if (format === 'iife') return { js: '.global.js' };
    return { js: '.js' };
  },
});
