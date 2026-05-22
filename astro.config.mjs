import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.deratisation-noyer89.fr',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
