<template>
  <div class="auth-container">
    <h2>Đăng ký</h2>
    <form @submit.prevent="handleRegister">
      <div class="input-group">
        <label>Họ tên</label>
        <input type="text" v-model="name" required />
      </div>
      <div class="input-group">
        <label>Email</label>
        <input type="email" v-model="email" required />
      </div>
      <div class="input-group">
        <label>Mật khẩu</label>
        <input type="password" v-model="password" required />
      </div>
      <button type="submit" class="mint-btn">Đăng ký</button>
    </form>
    <p class="redirect">
      Đã có tài khoản?
      <router-link to="/">Đăng nhập ngay</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);
const router = useRouter();

const handleRegister = async () => {
  error.value = '';
  loading.value = true;

  try {
    const res = await axios.post('http://localhost:8000/api/users/register', {
      name: name.value,
      email: email.value,
      password: password.value,
      role: 'user',
      active: false
    });

    // Lưu token và user vào localStorage
    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data.user));

    // Chuyển hướng
    router.push('/');
  } catch (err) {
    window.alert(err);
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
:root {
  --mint: #4ecdc4;
}

.auth-container {
  width: 380px;
  margin: 5rem auto;
  background: #fff;
  padding: 2rem;
  border-radius: 1.5rem;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #222;
  margin-bottom: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1rem;
}

label {
  font-weight: 500;
  margin-bottom: 0.4rem;
  color: #555;
}

input {
  padding: 0.8rem;
  border: 1.5px solid #ddd;
  border-radius: 0.7rem;
  transition: 0.3s;
}

input:focus {
  border-color: var(--mint);
  outline: none;
}

.mint-btn {
  background: var(--mint);
  color: black;
  border: none;
  padding: 0.9rem;
  border-radius: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: 0.3s;
}

.mint-btn:hover {
  background: #3dbcb3;
}

.redirect {
  text-align: center;
  margin-top: 1rem;
}

.redirect a {
  color: var(--mint);
  font-weight: 600;
  text-decoration: none;
}
</style>
