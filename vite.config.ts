import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    resolve: {
      alias: {
        src: '/src',
        api: '/src/api',
        assets: '/src/assets',
        components: '/src/components',
        hooks: '/src/hooks',
        layout: '/src/layout',
        locales: '/src/locales',
        pages: '/src/pages',
        routes: '/src/routes',
        settings: '/src/settings',
        store: '/src/store',
        style: '/src/style',
        theme: '/src/theme',
        types: '/src/types',
        utilities: '/src/utilities',
      },
    },
    define: {
      'process.env': env,
    },
    server: {
      port: 9874,
    },
    preview: {
      port: 9874,
    },
  };
});
