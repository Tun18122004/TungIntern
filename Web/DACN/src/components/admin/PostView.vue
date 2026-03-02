<template>
  <div class="article-management">

    <!-- Thanh công cụ -->
    <div class="toolbar">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Tìm kiếm theo tên sản phẩm..."
        class="search-input"
      />
      <button class="btn refresh" @click="fetchPosts">🔄 Làm mới</button>
    </div>

    <!-- Bảng danh sách -->
    <table class="article-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Hình ảnh</th>
          <th>Tên sản phẩm</th>
          <th>Mô tả</th>
          <th>Vị trí</th>
          <th>Người đăng</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(post, index) in filteredPosts" :key="post._id">
          <td>{{ index + 1 }}</td>
          <td>
            <img
              :src="backUrl + post.images[0]"
              alt="Ảnh"
              class="product-img"
              v-if="post.images[0]"
            />
          </td>
          <td>{{ post.nameProduct }}</td>
          <td class="desc">{{ post.description }}</td>
          <td>{{ post.location }}</td>
          <td class="desc">
            <img
              :src="post.userId?.avatar?backUrl + post.userId.avatar : defaultAvatar"
              alt="avatar"
              class="avatar"
            />
            <span>{{ post.userId?.name || 'Ẩn danh' }}</span>
          </td>
        </tr>
        <tr v-if="filteredPosts.length === 0">
          <td colspan="6" class="no-data">Không có bài viết nào</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const backUrl = 'http://localhost:8000' // đường dẫn backend để hiển thị ảnh
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const posts = ref([])
const searchQuery = ref('')

const filteredPosts = computed(() =>
  posts.value.filter(p =>
    p.nameProduct?.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
)

async function fetchPosts() {
  try {
    const res = await axios.get('http://localhost:8000/api/posts')
    posts.value = res.data
    console.log(posts.value);
  } catch (err) {
    console.error('Lỗi khi lấy bài viết:', err)
    alert('Không thể tải danh sách bài viết!')
  }
}

onMounted(() => {
  fetchPosts()
})
</script>

<style scoped>
.article-management {
  padding: 25px;
  background: #ffffff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  transition: 0.3s;
}
.article-management:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.search-input {
  width: 280px;
  padding: 10px 12px;
  border: 1px solid #c9c9c9;
  border-radius: 8px;
  font-size: 14px;
  transition: 0.3s;
}
.search-input:focus {
  border-color: #4ecdc4;
  outline: none;
  box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.2);
}

.btn.refresh {
  background: #4ecdc4;
  border: none;
  padding: 10px 16px;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  letter-spacing: 0.3px;
  transition: 0.3s;
}
.btn.refresh:hover {
  background: #3fb3a8;
  transform: translateY(-1px);
}

.article-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.article-table th {
  background-color: #f7fdfd;
  color: #333;
  font-weight: 600;
  padding: 12px;
  border-bottom: 2px solid #eaeaea;
  font-size: 14px;
}

.article-table td {
  padding: 12px;
  font-size: 14px;
  border-bottom: 1px solid #eee;
  vertical-align: middle;
}

.article-table tbody tr:hover {
  background-color: rgba(78, 205, 196, 0.05);
  transition: 0.2s;
}

.product-img {
  width: 75px;
  height: 75px;
  object-fit: cover;
  border-radius: 8px;
  border: 2px solid #e5f8f7;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #4ecdc4;
  object-fit: cover;
  margin-right: 8px;
  background: #f0f0f0;
}


.desc {
  max-width: 340px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #555;
}

.no-data {
  text-align: center;
  color: #777;
  padding: 20px;
  font-style: italic;
}
</style>

