<template>
    <NavBar/>
  <div class="profile-container">
    <div class="profile-card">
      <img :src="avatarUrl" alt="avatar" class="avatar" />
        <div class="stats">
        <div class="stat-item">
            <span class="number">{{ postsCount }}</span>
            <p>Bài viết</p>
        </div>

        <div class="stat-item">
            <span class="number">{{ reportCount }}</span>
            <p>Báo cáo</p>
        </div>

        <div class="stat-item">
            <span class="number">{{ savedCount }}</span>
            <p>Đã lưu</p>
        </div>
        </div>

      <h2 class="name">{{ infoUser?.name }}</h2>
      <p class="email">{{ infoUser?.email }}</p>

      <p class="desc">
        Xin chào! Tôi là {{ infoUser?.name }}.  
        Đây là trang giới thiệu bản thân của tôi.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import NavBar from "@/components/NavBar.vue";
import { useRoute } from "vue-router";

const route = useRoute();
const userId = computed(() => route.params.id);
const backendUrl = "http://localhost:8000"; // đổi theo server

const infoUser = ref(null);
const postsCount = ref(0);
const reportCount = ref(0);
const savedCount = ref(0);
const loading = ref(true);

// Lấy thông tin user
const fetchUser = async () => {
  try {
    const res = await axios.get(`${backendUrl}/api/users/${userId.value}`);
    infoUser.value = res.data;
  } catch (err) {
    console.error("Lỗi lấy user:", err);
  }
};

// Lấy thống kê bài viết
const fetchPostCount = async () => {
  try {
    const res = await axios.get(`${backendUrl}/api/posts/user/${userId.value}`);
    
    postsCount.value = (res.data.filter(p => p.approve === true)).length;
  } catch (err) {
    console.error("Lỗi lấy posts:", err);
  }
};

// Lấy thống kê báo cáo
const fetchReportCount = async () => {
  try {
    const res = await axios.get(`${backendUrl}/api/report/${userId.value}`);
    reportCount.value = res.data.length;
  } catch (err) {
    console.error("Lỗi lấy report:", err);
  }
};

// Lấy thống kê bài lưu
const fetchSavedCount = async () => {
  try {
    const res = await axios.get(`${backendUrl}/api/save/${userId.value}`);
    savedCount.value = res.data.length;
  } catch (err) {
    console.error("Lỗi lấy saved:", err);
  }
};

onMounted(async () => {
  await fetchUser();
  await fetchPostCount();
  await fetchReportCount();
  await fetchSavedCount();
  loading.value = false;
});

// Avatar fallback
const avatarUrl = computed(() =>
  backendUrl + (infoUser.value?.avatar || "/uploads/avatars/avatar.jpg")
);
</script>



<style scoped>
.profile-container {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.profile-card {
  width: 450px;
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  text-align: center;
  border-top: 6px solid #4ECDC4; /* Màu chủ đạo */
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #4ECDC4;
  margin-bottom: 20px;
}

.name {
  font-size: 26px;
  font-weight: bold;
  color: #333;
}

.email {
  color: #777;
  margin-top: 5px;
}   

.desc {
  margin-top: 20px;
  color: #555;
  font-size: 16px;
  line-height: 1.5;
}
.stats {
  margin-top: 20px;
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.stat-item {
  display: flex;
  flex-direction: column;
}

.number {
  font-size: 22px;
  font-weight: bold;
  color: #4ECDC4; /* MÀU MINT */
}

.stat-item p {
  font-size: 14px;
  color: #555;
}

</style>
