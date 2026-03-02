<script setup>
import NavBar from '@/components/NavBar.vue';
import { RouterLink } from 'vue-router'
</script>

<template>
  <NavBar/>
  <section class="notfound-container">
    <i class="pi pi-exclamation-triangle icon"></i>
    <h1 class="title">404 Not Found</h1>
    <p class="subtitle">This page does not exist</p>
    <RouterLink to="/" class="back-btn">Go Back</RouterLink>
  </section>
</template>

<style scoped>
.notfound-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  background: linear-gradient(135deg, #4ecdc4, #1a535c);
  color: white;
  font-family: "Poppins", sans-serif;
  position: relative;
  overflow: hidden;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  animation: fadeIn 0.8s ease-in-out;
}

/* Hiệu ứng sáng mềm nhẹ chạy nền */
.notfound-container::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15), transparent 60%);
  animation: floatGlow 6s infinite ease-in-out alternate;
}

.icon {
  font-size: 80px;
  color: #ffd166;
  margin-bottom: 25px;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.3));
  animation: shake 1.5s infinite ease-in-out;
}

.title {
  font-size: 64px;
  font-weight: 700;
  margin-bottom: 15px;
}

.subtitle {
  font-size: 20px;
  margin-bottom: 30px;
  color: #f1f1f1;
}

.back-btn {
  display: inline-block;
  text-decoration: none;
  background-color: #4ecdc4;
  color: white;
  padding: 12px 25px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.back-btn:hover {
  background-color: #3bb3aa;
  transform: scale(1.05);
  box-shadow: 0 6px 14px rgba(78, 205, 196, 0.4);
}

/* Hiệu ứng nhỏ */
@keyframes shake {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes floatGlow {
  from { transform: translate(0, 0) rotate(0deg); }
  to { transform: translate(10px, -10px) rotate(5deg); }
}
</style>
