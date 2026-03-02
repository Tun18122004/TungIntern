<template>
  <NavBar />

  <div class="profile-container">
    <!-- Ảnh bìa -->
    <div class="cover-photo"></div>

    <!-- Ảnh đại diện -->
    <div class="avatar-section">
      <img :src="user.avatar ? backendUrl + user.avatar : defaultAvatar" class="avatar"/>

      <div class="user-info">
        <h2 class="username">{{ user.name }}</h2>
        <button @click="$router.push('/profile/edit')" class="edit-btn">
          Chỉnh sửa trang cá nhân
        </button>
      </div>
    </div>

    <!-- Menu phụ -->
    <div class="sub-menu">
      <button class="tab active">Bài viết</button>
      <button class="tab" @click="$router.push(`/person/${idUser}`)">Giới thiệu</button>
      <button class="tab" @click="$router.push('/menu')">Menu</button>
    </div>

    <!-- Bài viết -->
    <div v-if="posts.length === 0" class="no-post">
      <p>Chưa có bài viết nào.</p>
    </div>

    <div v-else class="post-list">
      <PostUser
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </div>
    </div>
</template>

<script setup>
import NavBar from "@/components/NavBar.vue";
import { reactive, onMounted, ref, watch  } from "vue";
import axios from "axios";
import PostUser from "@/components/PostUser.vue";
import { useRoute } from "vue-router";

const route = useRoute();
const backendUrl = "http://localhost:8000"; // base URL backend
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const posts = ref([]);
const commentAll = ref([]);
const user = reactive({
  name: "",
  email: "",
  avatar: null,
});

let idUser = route.params.id;

// Lấy user ID từ localStorage
const infoUser = JSON.parse(localStorage.getItem("user"));

if(infoUser.id === idUser){
  idUser = infoUser.id;
}

const loadUser = async (id) => {
  try {
    const { data } = await axios.get(`${backendUrl}/api/users/${id}`);
    user.name = data.name;
    user.email = data.email;
    user.avatar = data.avatar;

    const res = await axios.get(`http://localhost:8000/api/posts/user/${id}`);
    posts.value = res.data.filter(p => p.approve === true);

    posts.value.forEach(async post => {
      const comments = await axios.get(`http://localhost:8000/api/comments/all/${id}`);
      commentAll.value = comments.data;
      post.commentCount = commentAll.value.length;
    });
  } catch (err) {
    console.error("Lỗi lấy thông tin user:", err);
  }
};


// Khi trang load, gọi API lấy thông tin user
onMounted(() => {
  if (idUser) {
    loadUser(idUser);
  }
});

watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      idUser = newId;
      loadUser(newId);
    }
  }
);
</script>

<style scoped>
.profile-container {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  font-family: "Inter", sans-serif;
  color: #333;
}

/* Ảnh bìa */
.cover-photo {
  width: 100%;
  height: 250px;
  background: linear-gradient(135deg, #4ecdc4, #aef2ec);
  border-radius: 0 0 16px 16px;
  position: relative;
}

/* Ảnh đại diện và tên */
.avatar-section {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  padding: 0 24px;
  transform: translateY(-50%);
}

.avatar {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 5px solid #fff;
  object-fit: cover;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.user-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.username {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

.edit-btn {
  background-color: #4ecdc4;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
}

.edit-btn:hover {
  background-color: #3ac3b8;
}

/* Menu phụ */
.sub-menu {
  display: flex;
  justify-content: space-around;
  border-top: 1px solid #e0e0e0;
  border-bottom: 1px solid #e0e0e0;
  background-color: #fff;
  padding: 10px 0;
  margin-top: -30px;
}

.tab {
  background: none;
  border: none;
  font-size: 16px;
  font-weight: 500;
  padding: 8px 16px;
  cursor: pointer;
  transition: 0.2s;
  color: #555;
}

.tab.active,
.tab:hover {
  color: #4ecdc4;
  border-bottom: 3px solid #4ecdc4;
}

/* Bài viết */
.posts-section {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.no-post {
  text-align: center;
  margin-top: 50px;
  font-size: 2em;
  color: #666;
}
</style>
