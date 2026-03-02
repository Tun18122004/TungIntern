<template>
  <div class="saved-post-card">
    <div class="post-content">
      <!-- Ảnh bài viết -->
      <img
        :src="backendUrl + postSave.images[0] || 'https://via.placeholder.com/200x150'"
        alt="post image"
        class="post-image"
      />

      <!-- Nội dung -->
      <div class="post-text">
        <p class="post-description">
          <strong>{{ postSave.description }}</strong>
        </p>
        <p class="post-meta">
          Bài viết • Đã lưu
        </p>

        <div class="user-info">
          <img
            :src="postSave.userId.avatar?backendUrl + postSave.userId.avatar : defaultAvatar"
            alt="user avatar"
            class="user-avatar"
          />
          <span class="saved-by">Đã lưu từ bài viết của {{ postSave.userId.name }}</span>
        </div>
      </div>
    </div>

    <!-- Nút hành động -->
    <div class="post-actions">
      <button class="unsave-btn">Bỏ lưu</button>
    </div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const backendUrl = "http://localhost:8000";
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
// Không có logic, chỉ là giao diện tĩnh
const props = defineProps({
  postSave: {
    type: Object,
    required: true
  },
});
</script>

<style scoped>
.saved-post-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  padding: 16px;
  max-width: 800px;
  margin: 15px auto;
  font-family: 'Segoe UI', sans-serif;
}

.post-content {
  display: flex;
  gap: 16px;
}

.post-image {
  width: 200px;
  height: 150px;
  border-radius: 12px;
  object-fit: cover;
}

.post-text {
  flex: 1;
}

.post-description {
  margin: 0;
  color: #333;
  line-height: 1.5;
}

.hashtags {
  display: block;
  color: #666;
  margin-top: 4px;
}

.post-meta {
  font-size: 14px;
  color: #777;
  margin-top: 6px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
}

.saved-by {
  color: #444;
  font-size: 14px;
}

.post-actions {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}

.unsave-btn {
  background-color: #4ecdc4;
  color: white;
  border: none;
  padding: 8px 20px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.unsave-btn:hover {
  background-color: #3bb8af;
}

</style>
