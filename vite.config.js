import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    css: {
        preprocessorOptions: {
            // antd 4 is themed through its Less variables
            less: {
                javascriptEnabled: true,
                modifyVars: { '@primary-color': '#08979c' },
            },
        },
    },
    // same port and output folder as with create-react-app
    server: { port: 3000 },
    preview: { port: 3000 },
    build: { outDir: 'build' },
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.js',
    },
})
