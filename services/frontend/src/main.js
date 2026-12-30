import '@fontsource-variable/inter'
import './assets/main.css'

import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

const i18n = createI18n({
    locale: 'en',
    fallbackLocale: 'en',
    messages: {
        en: {
            helloWorld: 'Hello, world!'
        },
        hu: {
            helloWorld: 'Szia, vilag!'
        }
    }
})

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
