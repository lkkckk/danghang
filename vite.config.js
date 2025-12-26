import { defineConfig } from 'vite'

export default defineConfig({
    base: './',
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false,
        minify: 'esbuild',
        rollupOptions: {
            output: {
                manualChunks: undefined,
            }
        }
    },
    server: {
        host: '0.0.0.0',
        port: 8088,
        open: true
    }
})
