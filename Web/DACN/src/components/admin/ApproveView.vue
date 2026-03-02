<template>
  <div class="approve-container">
    <!-- Toolbar -->
    <div class="toolbar">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Tìm kiếm theo tên sản phẩm..."
        class="search-input"
      />
      <button class="btn refresh" @click="fetchPosts">🔄 Làm mới</button>
    </div>

    <!-- Table -->
    <table class="approve-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Ảnh</th>
          <th>Tên sản phẩm</th>
          <th>Mô tả</th>
          <th>Người đăng</th>
          <th>Hành động</th>
        </tr>
      </thead>

      <tbody>
        <tr 
          v-for="(post, index) in filteredPosts" 
          :key="post._id"
          @click="openDetail(post)"
          class="row-click"
        >
          <td>{{ index + 1 }}</td>

          <td>
            <img
              :src="backUrl + post.images[0]"
              v-if="post.images?.length"
              class="product-img"
            />

            <video
                :src="backUrl + post.video" 
                controls 
                class="product-img"
                ></video>
          </td>

          <td>{{ post.nameProduct }}</td>
          <td class="desc">{{ post.description }}</td>

          <td class="user-col">
            <img
              :src="post.userId?.avatar ? backUrl + post.userId.avatar : defaultAvatar"
              class="avatar"
            />
            {{ post.userId?.name || "Ẩn danh" }}
          </td>

          <td>
            <button class="btn approve-btn" @click.stop="approvePost(post._id)" :disabled="post.approve">
              {{ !post.approve?'Duyệt':'Đã duyệt' }}
            </button>
          </td>
        </tr>

        <tr v-if="filteredPosts.length === 0">
          <td colspan="6" class="no-data">Không có bài cần duyệt</td>
        </tr>
      </tbody>
    </table>

    <!-- ================= MODAL DETAIL ================= -->
        <div v-if="selectedPost" class="modal-overlay" @click.self="closeDetail">
        <div class="modal-box">

            <h3>Chi tiết bài viết</h3>

            <!-- Carousel ảnh -->
            <div class="carousel">
            <div class="carousel-track">
                <img
                v-for="(img, idx) in selectedPost.images"
                :key="idx"
                :src="backUrl + img"
                />

                <video
                :src="backUrl + selectedPost.video" 
                controls
                ></video>
            </div>
            </div>

            <p><strong>Tên sản phẩm:</strong> {{ selectedPost.nameProduct }}</p>
            <p><strong>Mô tả:</strong> {{ selectedPost.description }}</p>
            <p><strong>Vị trí:</strong> {{ selectedPost.location }}</p>

            <div class="modal-actions">
            <button class="btn approve-btn" @click="approvePost(selectedPost._id)">
                ✔ Duyệt bài
            </button>
            <button class="btn close-btn" @click="closeDetail">Đóng</button>
            </div>

        </div>
        </div>


  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";

const backUrl = "http://localhost:8000";
const defaultAvatar = backUrl + "/uploads/avatars/avatar.jpg";

const posts = ref([]);
const searchQuery = ref("");
const selectedPost = ref(null);

// Chỉ lấy bài chưa duyệt
const filteredPosts = computed(() =>
  posts.value.filter(
    (p) =>
      p.approve === false
  )
);

// Lấy tất cả bài rồi lọc approve = false
async function fetchPosts() {
  try {
    const res = await axios.get("http://localhost:8000/api/posts");
    posts.value = res.data;
  } catch (err) {
    console.log(err);
    alert("Không thể tải danh sách!");
  }
}

// PUT update approve = true
async function approvePost(id) {
  if (!confirm("Xác nhận duyệt bài này?")) return;

  try {
    await axios.patch(`http://localhost:8000/api/posts/approve/${id}`);

    alert("Duyệt thành công!");
    fetchPosts();
    selectedPost.value = null;
  } catch (err) {
    console.log(err);
    alert("Duyệt thất bại!");
  }
}

function openDetail(post) {
  selectedPost.value = post;
}

function closeDetail() {
  selectedPost.value = null;
}

onMounted(() => {
  fetchPosts();
});
</script>

<style scoped>
/* ======= Container ======= */
.approve-container {
  padding: 25px;
  background: #fff;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

/* ======= Toolbar ======= */
.toolbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 18px;
}

.search-input {
  width: 280px;
  padding: 10px;
  border: 1px solid #c9c9c9;
  border-radius: 8px;
}
.search-input:focus {
  border-color: #4ecdc4;
  box-shadow: 0 0 0 2px rgba(78,205,196,0.25);
}

.btn {
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-weight: 600;
}

.refresh {
  background: #4ecdc4;
  color: white;
}

/* ======= Table ======= */
.approve-table {
  width: 100%;
  border-collapse: collapse;
  border-radius: 10px;
  overflow: hidden;
}

.approve-table th {
  background: #f7fdfd;
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.approve-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
}

.row-click {
  cursor: pointer;
}
.row-click:hover {
  background: rgba(78,205,196,0.05);
}

/* ======= Images ======= */
.product-img {
  width: 75px;
  height: 75px;
  object-fit: cover;
  border-radius: 8px;
}

/* ======= User ======= */
.user-col {
  display: flex;
  align-items: center;
  gap: 8px;
}
.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
}

/* ======= Buttons ======= */
.approve-btn {
  background: #4ecdc4;
  color: white;
}
.approve-btn:hover {
  background: #3fb3a8;
}

/* ======= Modal ======= */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.45);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-box {
  background: white;
  width: 540px;
  padding: 20px;
  border-radius: 14px;
  animation: fadeIn 0.25s ease;
}

.detail-images img {
  width: 100%;
  margin-bottom: 12px;
  border-radius: 10px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 15px;
  gap: 10px;
}

.close-btn {
  background: #ccc;
  color: black;
}

@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.9); }
  to { opacity: 1; transform: scale(1); }
}

/* ===== CAROUSEL ẢNH ===== */
.carousel {
  width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  margin-bottom: 15px;
  border-radius: 12px;
  scroll-snap-type: x mandatory;
  display: flex;
  -webkit-overflow-scrolling: touch;
}

.carousel-track {
  display: flex;
  gap: 10px;
}

.carousel-track img,video{
  width: 100%;
  max-width: 480px;
  height: 300px;
  object-fit: cover;
  border-radius: 12px;
  flex-shrink: 0;
  scroll-snap-align: center;
  box-shadow: 0 3px 10px rgba(0,0,0,0.15);
}

</style>
