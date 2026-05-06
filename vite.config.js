/** @type {import('vite').UserConfig} */
export default {
  server: {
    proxy: {
      '/api': {
        target: 'https://api.freeapi.app',
        changeOrigin: true,
        secure: false,
      }
    }
  }
}
