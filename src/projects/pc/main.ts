import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { i18n } from '@/locales'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'
import createRouter from './router'
import layouts from './components/layouts' // 全局布局组件
import 'element-plus/dist/index.css'
import './assets/themes/style.less'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(i18n)
app.use(createRouter())
app.use(layouts)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.mount('#app')
