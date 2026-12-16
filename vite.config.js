import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: 'dist',
        sourcemap: false,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return;
                    if (id.includes('react-dom') || /[\\/]react[\\/]/.test(id)) {
                        return 'react-vendor';
                    }
                    if (id.includes('@capacitor')) {
                        return 'capacitor-vendor';
                    }
                    if (id.includes('jspdf')) {
                        return 'jspdf-vendor';
                    }
                    if (id.includes('lucide-react')) {
                        return 'icons-vendor';
                    }
                },
            },
        },
    },
})
