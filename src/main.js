import { createApp } from 'vue'
import './assets/main.css'
import App from './App.vue'
import router from './router'
import './styles/index.scss'

import { library } from '@fortawesome/fontawesome-svg-core'
/* import font awesome icon component */
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

/* import icons and add them to the Library */
import { fas } from '@fortawesome/free-solid-svg-icons'

// 引入自定义组件
import Icon from './components/Icon/Icon.vue'
import Dialog from './components/Dialog/Dialog.vue'

library.add(fas)

const app = createApp(App)

app.component('font-awesome-icon', FontAwesomeIcon)
app.component('Plus-Icon', Icon)
app.component('Plus-Dialog', Dialog)

app.use(router)

app.mount('#app')
