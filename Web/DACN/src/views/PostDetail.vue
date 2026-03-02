<template>
  <NavBar/>
  <div class="post-detail">
    <!-- BÀI VIẾT -->
    <div class="post-card">
      <div class="post-header">
        <div class="user-info">
          <img :src="backendUrl + (postDetail.userId.avatar || '/uploads/avatars/avatar.jpg')" alt="avatar" class="avatar" />
          <div class="user-text">
            <h3 v-if="postDetail.userId._id != infoUser.id">{{postDetail.userId.name}}</h3>
            <h3 v-else>You</h3>
            <span>{{timeAgo(postDetail.createdAt)}}</span>
          </div>
        </div>
      </div>

      <div class="post-description">
        <p>{{ postDetail.description }}</p>
      </div>
<!-- Image -->
      <div v-if="Array.isArray(postDetail.images) && postDetail.images.length">
    <!-- Nếu chỉ có 1 ảnh -->
    <div v-if="postDetail.images.length === 1" class="post-single-image">
      <img :src="backendUrl + postDetail.images[0]" alt="post image" class="single-img" />
    </div>

    <!-- Nếu có nhiều ảnh -->
    <div v-else class="post-images-scroll">
      <button class="scroll-btn left" @click="scrollLeft">‹</button>

      <div ref="scrollContainer" class="scroll-container">
        <img
          v-for="(img, index) in postDetail.images"
          :key="index"
          :src="backendUrl + img"
          class="post-img-scroll"
          alt="post image"
        />
      </div>

      <button class="scroll-btn right" @click="scrollRight">›</button>
    </div>
  </div>

      <!-- Chỉ có 2 hành động -->
      <div class="post-actions">
      <button @click="focusInput" class="action-btn">
        <svg viewBox="0 0 24 24">
          <path d="M7 22h10a2 2 0 0 0 2-2v-7H5v7a2 2 0 0 0 2 2zM19 10h-3V5a2 2 0 0 0-4 0v5H9l3 4 3-4z" />
        </svg>
        Bình luận
      </button>

      <button class="action-btn">
        <svg viewBox="0 0 24 24">
          <path d="M4 12v8h16v-8M4 12l8-8 8 8" />
        </svg>
        Chia sẻ
      </button>
    </div>
  </div>
    <!-- KHU VỰC BÌNH LUẬN -->
    <div v-if="commentAll.length === 0" class="no-post">
      <p>Chưa có bình luận nào.</p>
    </div>

    <div v-else class="post-list">
      <CommentSection
        v-for="comment in commentAll"
        :key="comment.id"
        :comment="comment"
      />
    </div>

    <div class="comment-input-container">
      <img :src="infoUser.avatar?backendUrl + infoUser.avatar : defaultAvatar" class="avatar" />
      <input
        type="text"
        placeholder="Viết bình luận..."
        v-model="newComment"
        ref="myInput"
        @keyup.enter="sendComment"
      />
      <button @click="sendComment">Gửi</button>
    </div>
</div>
</template>

<script setup>
import CommentSection from '@/components/CommentSection.vue';
import { onMounted, reactive, ref} from 'vue';
import { useRoute } from 'vue-router'
import axios from 'axios';
import NavBar from '@/components/NavBar.vue';

const newComment = ref('');
const commentAll = ref([]);
const scrollContainer = ref(null);

const scrollLeft = () => {
  scrollContainer.value.scrollBy({ left: -300, behavior: 'smooth' });
};

const scrollRight = () => {
  scrollContainer.value.scrollBy({ left: 300, behavior: 'smooth' });
};
const backendUrl = "http://localhost:8000";
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const router = useRoute();
const postId = router.params.id;
const postDetail = reactive({
    description: '',
    images: [],
    userId: {
        name: '',
        avatar: ''
    },
    createdAt: ''
});
const infoUser = JSON.parse(localStorage.getItem("user"));

// Ref để tham chiếu input
const myInput = ref(null)

// Hàm focus input
function focusInput() {
  if (myInput.value) {
    myInput.value.focus()
  }
}

// Gửi bài bình luận , xử lí cho việc không gửi ảnh
const sendComment = async () => {
  try {
    const res = await axios.post("http://localhost:8000/api/comments", {
      content: newComment.value,
      postId,
      userId: infoUser.id,
      parentId: null,
      likes: 0,
    }, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("Bình luận:", res.data);
    newComment.value = "";
    window.location.href = `/posts/${postId}`;
  } catch (err) {
    console.error("Lỗi bình luận:", err);
  }
};


const timeAgo = (dateString) => {
  const now = new Date();
  const postDate = new Date(dateString);
  const diffMs = now - postDate; // chênh lệch tính bằng ms

  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return `${diffSeconds} giây trước`;
  if (diffMinutes < 60) return `${diffMinutes} phút trước`;
  if (diffHours < 24) return `${diffHours} giờ trước`;
  if (diffDays < 7) return `${diffDays} ngày trước`;

  return postDate.toLocaleDateString(); // Nếu quá 1 tuần, hiện ngày cụ thể
};

onMounted(async () => {
  const {data} = await axios.get(`http://localhost:8000/api/posts/${postId}`);
  const comments = await axios.get(`http://localhost:8000/api/comments/${postId}`);
  commentAll.value = comments.data;
  postDetail.description = data.description;
  postDetail.images = data.images;
  postDetail.userId.name = data.userId.name;
  postDetail.userId.avatar = data.userId.avatar;
  postDetail.userId._id = data.userId._id;
  postDetail.createdAt = data.createdAt;
})
</script>
<style scoped>
/* ========== CẤU TRÚC CHUNG ========== */
.post-detail {
  max-width: 620px;
  margin: 50px auto;
  font-family: "Inter", sans-serif;
  color: #222;
}

/* ========== BÀI VIẾT ========== */
.post-card {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 16px rgba(78, 205, 196, 0.1);
  padding: 20px 22px;
  margin-bottom: 26px;
  transition: all 0.3s ease;
}

/* Header */
.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 2px solid rgba(78, 205, 196, 0.15);
  object-fit: cover;
}

.user-text h3 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.user-text span {
  font-size: 13px;
  color: #777;
}

/* Nội dung bài viết */
.post-description {
  margin: 16px 0 10px;
  font-size: 15px;
  line-height: 1.5;
  color: #333;
}

/* ========== ẢNH 1 TẤM ========== */
.post-single-image {
  margin-top: 12px;
}

.single-img {
  width: 100%;
  max-height: 420px;
  border-radius: 14px;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

/* ========== NHIỀU ẢNH SCROLL NGANG ========== */
.post-images-scroll {
  position: relative;
  margin-top: 12px;
}

.scroll-container {
  display: flex;
  overflow-x: auto;
  gap: 10px;
  scroll-behavior: smooth;
  padding-bottom: 6px;
}

.scroll-container::-webkit-scrollbar {
  display: none;  /* Ẩn thanh scroll cho đẹp */
}

.post-img-scroll {
  height: 320px;
  width: auto;
  border-radius: 14px;
  flex-shrink: 0;
  object-fit: cover;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

/* Nút điều hướng trái/phải */
.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0,0,0,0.45);
  color: white;
  border: none;
  width: 34px;
  height: 34px;
  font-size: 22px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: 0.2s;
}

.scroll-btn:hover {
  background: rgba(0,0,0,0.65);
}

.scroll-btn.left {
  left: 6px;
}

.scroll-btn.right {
  right: 6px;
}


/* ========== HÀNH ĐỘNG BÀI VIẾT ========== */
.post-actions {
  display: flex;
  justify-content: space-evenly;
  border-top: 1px solid #eee;
  margin-top: 14px;
  padding-top: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  cursor: pointer;
  color: #555;
  font-weight: 500;
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 12px;
  transition: all 0.25s ease;
}

.action-btn svg {
  width: 22px;
  height: 22px;
  stroke: currentColor;
  fill: none;
  stroke-width: 1.7;
  transition: 0.25s;
}

.action-btn:hover {
  background: rgba(78, 205, 196, 0.1);
  color: #4ECDC4;
  transform: translateY(-1px);
}
.action-btn:hover svg {
  transform: scale(1.1);
}
.no-post {
  text-align: center;
  margin-top: 50px;
  font-size: 2em;
  color: #666;
}
.comment-input-container {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: #fff;
  border-top: 1px solid #ddd;
  position: sticky;
  bottom: 0;
}

.comment-input-container .avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-input-container input {
  flex: 1;
  padding: 10px 14px;
  border-radius: 20px;
  border: 1px solid #ccc;
  outline: none;
  font-size: 14px;
  background: #f9f9f9;
  transition: 0.25s;
}

.comment-input-container input:focus {
  border-color: #4ecdc4;
  background: #fff;
}

.comment-input-container button {
  background: #4ecdc4;
  color: #fff;
  border: none;
  border-radius: 20px;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.25s;
}
.comment-input-container button:hover {
  background: #3ebcb3;
  transform: scale(1.05);
}
</style>

