import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import VueRouter from 'vue-router/vite'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default ({mode}) => {
	process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
	
	return defineConfig({
		plugins: [
			VueRouter({
				importMode: 'async'
			}),
			vue(),
			vueDevTools(),
			tailwindcss(),
			VueI18nPlugin(),
		],
		server: {
				host: true,
				port: 5173,
				allowedHosts: [process.env.VITE_FRONTEND_URL ?? 'localhost'],
				watch: { usePolling: true },
			},
		resolve: {
			alias: {
				'@': fileURLToPath(new URL('./src', import.meta.url)),
				'@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
				'@components': fileURLToPath(new URL('./src/components', import.meta.url)),
				'@locales': fileURLToPath(new URL('./src/locales', import.meta.url)),
				'@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
				'@stores': fileURLToPath(new URL('./src/stores', import.meta.url)),
				'@utils': fileURLToPath(new URL('./src/utils', import.meta.url))
			}
		} 
	})
}
