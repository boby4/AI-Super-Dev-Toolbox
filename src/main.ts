import '@unocss/reset/tailwind.css'
import 'element-plus/dist/index.css'
import '@/app/styles/tokens.css'
import '@/app/styles/main.css'
import 'virtual:uno.css'

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './app/router'
import { pinia } from './app/store'

createApp(App).use(pinia).use(router).mount('#app')
