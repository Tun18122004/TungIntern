<template>
    <NavBar/>
    <h2 class="title-save-post">Menu</h2>
    <span class="underLine"></span>
  <div class="menu-container">
    <div
      v-for="item in menuItems"
      :key="item.label"
      class="menu-card"
      @click="$router.push(`/${item.link}`)"
    >
      <i :class="['pi', item.icon, 'menu-icon']"></i>
      <span class="menu-label">{{ item.label }}</span>
    </div>
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue';

const menuItems = [
  { icon: 'pi-bookmark', label: 'Đã lưu', link: 'savepost' },
  { icon: 'pi-flag', label: 'Báo cáo', link: 'reportpost' },
  { icon: 'pi-share-alt', label: 'Chia sẻ' },
]

</script>

<style scoped>
.title-save-post {
    display: flex;
    justify-content: center;
  font-size: 24px;
  font-weight: bold;
  margin: 16px;
  font-family: 'Segoe UI', sans-serif;
  color: #4ECDC4;
}

.underLine{
  display: block;       /* span mặc định inline => cần block để chiếm chiều ngang */
  height: 1px;
  background: #4ECDC4;  /* màu chủ đạo */
  width: 720px;
  margin: 12px auto;
}
.menu-container {
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  padding: 20px 0;
}

.menu-card {
  width: 600px;
  height: 90px;
  display: flex;
  align-items: center;
  gap: 14px;
  background: #a7e5e2;
  border: 2px solid #e5f7f6;
  border-radius: 14px;
  padding: 14px 18px;
  font-weight: 500;
  color: #333;
  box-shadow: 0 3px 6px rgba(78, 205, 196, 0.08);
  cursor: pointer;
  transition: all 0.25s ease;
}

.menu-card:hover {
  background: #e6f8f6;
  transform: translateY(-2px);
  box-shadow: 0 4px 10px rgba(78, 205, 196, 0.18);
}

.menu-icon {
  font-size: 1.4rem;
  color: #4ECDC4;
}

.menu-label {
  font-size: 1.05rem;
  letter-spacing: 0.3px;
}
</style>
