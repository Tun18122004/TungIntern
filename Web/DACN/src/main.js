import { createApp } from 'vue'
import App from './App.vue'
import router from './routes';
import 'primeicons/primeicons.css';
import api from '@/api/axios'


const app = createApp(App);

(async () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  if (user && token) {
    try {
      const res = await api.get(`/users/${user.id}`);
      if (res.data?.active === true) {
        localStorage.clear();
        router.push('/');
        alert('Tài khoản của bạn đã bị khóa.');
      }
    } catch (err) {
      console.error('Lỗi khi kiểm tra trạng thái tài khoản:', err);
    }
  }
})();

app.use(router);
app.mount('#app');
