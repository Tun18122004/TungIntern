<script setup>
import { RouterLink, useRoute, useRouter} from 'vue-router';
import { ref } from "vue";
import { searchUsers } from "@/services/userService";
import { debounce } from "@/utils/debounce";
const isActiveLink = (routePath) => {
    const route = useRoute();
    return route.path === routePath;
  }

  const router = useRouter();
const infoUser = JSON.parse(localStorage.getItem("user"));
const searchText = ref("");
const results = ref([]);
const loading = ref(false);
const showDropdown = ref(false);
const backendUrl = "http://localhost:8000";

const fetchUsers = debounce(async () => {
  const text = searchText.value.trim();

  if (!text) {
    results.value = [];
    return;
  }

  loading.value = true;
  const data = await searchUsers(text);
  results.value = data;
  loading.value = false;
}, 1000);

const onInput = () => {
  showDropdown.value = true;
  fetchUsers();
};

const goToUser = (user) => {
  showDropdown.value = false;
  searchText.value = "";
  results.value = [];

  router.push(`/profile/${user._id}`);
};
</script>

<template>
  <nav class="navbar">
    <!-- Left: Logo -->
    <div class="nav-left">
      <div class="logo">MySocial</div>
    </div>

    <!-- Center: Navigation icons -->
    <div class="nav-center">
    <RouterLink
        to="/home"
        :class="['nav-icon', { active: isActiveLink('/home') }]"
        >
        <i class="pi pi-home"></i>
    </RouterLink>

    <RouterLink
        to="/shop"
        :class="['nav-icon', { active: isActiveLink('/shop') }]"
        >
        <i class="pi pi-shopping-bag"></i>
    </RouterLink>

    <RouterLink
        :to="`/profile/${infoUser.id}`"
        :class="['nav-icon', { active: isActiveLink(`profile/${infoUser.id}`) || isActiveLink('/menu') || isActiveLink('/savepost')}]"
        >
        <i class="pi pi-user"></i>
    </RouterLink>

    <RouterLink
        to="/messenger"
        :class="['nav-icon', { active: isActiveLink('/messenger') || isActiveLink('/chat') }]"
        >
        <i class="pi pi-comments"></i>
    </RouterLink>

    </div>

    <!-- Right: Search + Add Post -->
    <div class="nav-right">
      <div class="search-box">
        <i class="pi pi-search"></i>
        <input
          type="text"
          v-model="searchText"
          placeholder="Tìm kiếm..."
          @input="onInput"
          @focus="showDropdown = true"
        />
      </div>
      <div v-if="showDropdown && searchText" class="search-dropdown">
        <div v-if="loading" class="loading">Đang tìm...</div>

        <div 
          v-for="u in results"
          :key="u._id"
          class="result-item"
          @click="goToUser(u)"
        >
          <img :src="u.avatar ? backendUrl + u.avatar : backendUrl + '/uploads/avatars/avatar.jpg'" class="avatar" />
          <span>{{ u.name }}</span>
        </div>

        <div v-if="!loading && results.length === 0" class="no-result">
          Không tìm thấy người dùng
        </div>
      </div>
      <button @click="$router.push('/createpost')" class="add-post">
        <i class="pi pi-plus"></i>
      </button>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #eee;
  padding: 10px 40px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  font-family: 'Inter', sans-serif;
  position: sticky;
  top: 0;
  z-index: 100;
}

/* ==== LEFT ==== */
.nav-left {
  flex: 1;
  display: flex;
  align-items: center;
}

.nav-left .logo {
  font-size: 22px;
  font-weight: 700;
  color: #4ECDC4;
}

/* ==== CENTER ==== */
.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 60px; /* chỉnh khoảng cách giữa các icon cho đều */
}

.nav-icon {
  width: 44px;
  height: 44px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  font-size: 20px;
  color: #666;
  cursor: pointer;
  transition: 0.25s;
  text-decoration: none;
}
.nav-icon:hover {
  background: rgba(78,205,196,0.1);
  color: #4ECDC4;
}
.nav-icon.active {
  background: rgba(78,205,196,0.1);
  color: #4ECDC4;
}

/* ==== RIGHT ==== */
.nav-right {
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
}

.search-box {
  display: flex;
  align-items: center;
  background: #f2f2f2;
  border-radius: 24px;
  padding: 6px 14px;
  width: 260px;
  transition: 0.3s;
}
.search-box:focus-within {
  background: #eafafa;
  box-shadow: 0 0 0 2px rgba(78,205,196,0.3);
}
.search-box i {
  color: #888;
  font-size: 16px;
  margin-right: 8px;
}
.search-box input {
  border: none;
  outline: none;
  background: transparent;
  font-size: 14px;
  flex: 1;
  color: #444;
}

.add-post {
  background: #4ECDC4;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  color: white;
  font-size: 18px;
  transition: 0.2s;
}
.add-post:hover {
  background: #3ab5ac;
  transform: scale(1.05);
}
.search-dropdown {
  position: absolute;
  right: 40px;
  top: 60px;
  width: 260px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  padding: 10px 0;
  z-index: 200;
  max-height: 300px;
  overflow-y: auto;
}

.result-item {
  display: flex;
  align-items: center;
  padding: 8px 14px;
  gap: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.result-item:hover {
  background: #eefdfd;
}

.avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
}

.loading,
.no-result {
  padding: 10px 14px;
  font-size: 14px;
  color: #777;
}

</style>

