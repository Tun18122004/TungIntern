<template>
  <div class="admin-container">
    <!-- Sidebar -->
    <aside class="sidebar">
      <h2 class="logo">Admin Panel</h2>
      <ul class="menu">
        <li :class="{ active: currentTab === 'dashboard' }" @click="setTab('dashboard')">
          <i class="fas fa-chart-line"></i> Dashboard
        </li>
        <li :class="{ active: currentTab === 'posts' }" @click="setTab('posts')">
          <i class="fas fa-file-alt"></i> Quản lý bài viết
        </li>
        <li :class="{ active: currentTab === 'categories' }" @click="setTab('categories')">
          <i class="fas fa-tags"></i> Quản lý danh mục
        </li>
        <li :class="{ active: currentTab === 'users' }" @click="setTab('users')">
          <i class="fas fa-users"></i> Quản lý người dùng
        </li>
        <li :class="{ active: currentTab === 'reports' }" @click="setTab('reports')">
          <i class="fas fa-flag"></i> Bài báo cáo
        </li>
        <li :class="{ active: currentTab === 'approves' }" @click="setTab('approves')">
          <i class="fas fa-flag"></i> Duyệt bài
        </li>
      </ul>
    </aside>

    <!-- Main content -->
    <div class="main-content">
      <!-- Header -->
      <header class="header">
        <h1>{{ tabTitle }}</h1>
        <div class="user-info">
          <img :src="defaultAvatar" alt="Admin Avatar" class="avatar" />
          <span>Admin</span>
        </div>
      </header>

      <!-- Nội dung -->
      <section class="content">
        <!-- Dashboard -->
        <div v-if="currentTab === 'dashboard'">
          <AdminDashboard />
        </div>

        <!-- Quản lý các phần -->
        <div v-else class="table-view">
          <component :is="currentComponent" />
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import AdminDashboard from "@/components/admin/AdminDashboard.vue";
import UserView from "@/components/admin/UserView.vue";
import PostView from "@/components/admin/PostView.vue";
import ReportView from "@/components/admin/ReportView.vue";
import CategoryView from "@/components/admin/CategoryView.vue";
import ApproveView from "@/components/admin/ApproveView.vue";

const currentTab = ref("dashboard");
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";

const setTab = (tab) => {
  currentTab.value = tab;
};

const tabTitle = computed(() => {
  switch (currentTab.value) {
    case "posts":
      return "Quản lý bài viết";
    case "categories":
      return "Quản lý danh mục";
    case "users":
      return "Quản lý người dùng";
    case "reports":
      return "Bài báo cáo";
    case "approves":
      return "Bài viết chưa duyệt";
    default:
      return "Dashboard";
  }
});

const currentComponent = computed(() => {
  switch (currentTab.value) {
    case "posts":
      return PostView;
    case "users":
      return UserView;
    case "categories":
      return CategoryView;
    case "reports":
      return ReportView;
    case "approves":
      return ApproveView;
    default:
      return null;
  }
});
</script>

<style scoped>
.admin-container {
  display: flex;
  min-height: 100vh;
  font-family: "Poppins", sans-serif;
  background-color: #f5f7fa;
  color: #333;
}

/* Sidebar */
.sidebar {
  width: 240px;
  background: linear-gradient(180deg, #4ECDC4, #3BB3AA);
  color: #fff;
  padding: 25px 20px;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
}

.logo {
  text-align: center;
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 30px;
  letter-spacing: 0.5px;
}

.menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.menu li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: all 0.25s;
}

.menu li:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(5px);
}

.menu li.active {
  background: #ffffff22;
  font-weight: 600;
}

.menu li i {
  font-size: 1.1rem;
}

/* Main content */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 18px 28px;
  border-bottom: 1px solid #eee;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.03);
}

.header h1 {
  font-size: 1.3rem;
  font-weight: 600;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
}

.avatar {
  border-radius: 50%;
  width: 38px;
  height: 38px;
  object-fit: cover;
  border: 2px solid #4ECDC4;
}

.content {
  padding: 30px;
}

.table-view {
  width: 100%;
}

/* Table styling */
.table-view table {
  width: 100%;
  border-collapse: collapse;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.table-view th,
.table-view td {
  padding: 14px 18px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.table-view th {
  background: #f3f6f9;
  font-weight: 600;
  color: #555;
}

.table-view tr:hover {
  background: #f9f9f9;
  transition: 0.2s;
}

.edit-btn,
.delete-btn {
  padding: 6px 14px;
  font-size: 0.9rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.25s;
  margin-right: 6px;
}

.edit-btn {
  background: #4ECDC4;
  color: #fff;
}

.delete-btn {
  background: #ff6b6b;
  color: #fff;
}

.edit-btn:hover {
  background: #3bb3aa;
  transform: scale(1.05);
}

.delete-btn:hover {
  background: #e85a5a;
  transform: scale(1.05);
}
</style>
