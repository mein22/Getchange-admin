import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './style.css';
import MyButton from './components/MyButton.vue';

const app = createApp(App);
//Register Button globally
app.component("MyButton", MyButton);
app.use(router);
app.mount('#app');

