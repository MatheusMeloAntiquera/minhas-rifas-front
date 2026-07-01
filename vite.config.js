import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
// A API (minhas-rifas-api) não possui middleware de CORS, então em
// desenvolvimento usamos um proxy do Vite para evitar bloqueios do navegador.
// Tudo que começa com /api é repassado para o backend Go, removendo o prefixo.
export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    const target = env.VITE_API_TARGET || 'http://localhost:8080';
    return {
        plugins: [react()],
        server: {
            port: 5173,
            proxy: {
                '/api': {
                    target,
                    changeOrigin: true,
                    rewrite: (path) => path.replace(/^\/api/, ''),
                },
            },
        },
    };
});
