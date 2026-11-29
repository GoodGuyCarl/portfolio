import { createApp } from 'vue'
import App from './App.vue'
import './main.css'
import { sourceFrom, track } from './lib/analytics'

if (sourceFrom(location.search)) track('application_visit')

const app = createApp(App)

app.mount('#app')
