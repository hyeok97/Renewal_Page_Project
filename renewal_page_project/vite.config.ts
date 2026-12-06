import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

export default defineConfig({
    base: '/Renewal_Page_Project/',

    plugins: [plugin()],

    server: {
        port: 64373,
    },
});