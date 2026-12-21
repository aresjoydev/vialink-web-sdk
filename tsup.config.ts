import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  sourcemap: false,
  clean: true,
  minify: 'terser',
  splitting: false,
  terserOptions: {
    compress: {
      drop_console: true,
      drop_debugger: true,
      passes: 2,
    },
    mangle: {
      toplevel: true,
      properties: {
        regex: /^_/,
        // 앱이 params 에서 읽는 키라 이름이 바뀌면 안 된다. 소스에서 따옴표로 써도 terser 기본 설정은 바꾼다.
        reserved: ['_dynamic', '_query'],
      },
    },
    format: {
      comments: false,
    },
  },
});
