<template>
  <div class="comment-card">
    <!-- Phần bình luận -->
    <div class="comment-header">
      <img
        :src="comment.userId.avatar?backendUrl + comment.userId.avatar:defaultAvatar"
        alt="avatar"
        class="avatar"
      />
      <div class="comment-info">
        <h4 v-if="infoUser.id === comment.userId._id" class="username">You</h4>
        <h4 v-else class="username">{{ comment.userId.name }}</h4>
        <span class="time">{{ timeAgo(comment.createdAt) }}</span>
      </div>
      <div class="menu-container" @click="toggleMenu">
        <svg viewBox="0 0 24 24" class="menu-icon">
          <circle cx="5" cy="12" r="2"></circle>
          <circle cx="12" cy="12" r="2"></circle>
          <circle cx="19" cy="12" r="2"></circle>
        </svg>

        <div v-if="showMenu" class="menu-dropdown">
          <ul>
            <li v-if="infoUser.id === comment.userId._id">Xóa bình luận</li>
            <li v-else>Báo cáo bình luận</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="comment-content">
      <p>{{ comment.content }}</p>
    </div>

    <!-- Nút hành động -->
    <div class="comment-actions">
      <button @click="toggleLike" class="like-btn">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          class="heart"
          :fill="liked ? '#ff4d4d' : 'none'"
          :stroke="liked ? '#ff4d4d' : '#555'">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318
              a4.5 4.5 0 116.364 6.364L12 21.364
              l-7.682-8.682a4.5 4.5 0 010-6.364z"/>
        </svg>
        <span>{{ likeCount }}</span>
      </button>

      <button @click="showReply = !showReply" class="reply-btn">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          class="reply-icon" fill="none" stroke="#4ECDC4"
          stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 0-7-3.5H8l3-3-1-1-5 5 5 5 1-1-3-3h6a7 7 0 0 1 7 7v2h1v-2a8.38 8.38 0 0 0-3-6.5z"/>
        </svg>
        <span>Trả lời</span>
      </button>

      <button v-if="commentReply.length > 0" @click="showCommentReply = !showCommentReply" class="see-more-btn">
        <svg xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2" 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            class="see-more-icon">
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
        Xem thêm
      </button>
      

    </div>
    <!-- Bình luận trả lời -->
     <div v-if="showCommentReply" class="comment-rely">
      <CommentSection
        v-for="reply in commentReply"
        :key="reply._id"
        :comment="reply"
      />
     </div>
    <!-- Form trả lời -->
    <div v-if="showReply" class="reply-form">
      <img :src="infoUser.avatar?backendUrl + infoUser.avatar : defaultAvatar" alt="avatar" class="reply-avatar" />
      <div class="reply-input-box">
        <input
          v-model="replyText"
          type="text"
          class="reply-input"
          :placeholder="`Trả lời ${comment.userId.name}...`"
        />
        <div class="reply-actions">
          <button @click="sendReply" class="reply-btn">Trả lời</button>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
const props = defineProps({
  comment: Object,
  backendUrl: {
    type: String,
    default: "http://localhost:8000",
  },
});
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const infoUser = JSON.parse(localStorage.getItem("user"));
const showMenu = ref(false);
const liked = ref(false);
const likeCount = ref(props.comment.likes || 0);
const showReply = ref(false);
const showCommentReply = ref(false);
const replyText = ref("");
const commentReply = ref([]);

const toggleMenu = () => (showMenu.value = !showMenu.value);

const toggleLike = () => {
  liked.value = !liked.value;
  likeCount.value += liked.value ? 1 : -1;
};

const sendReply = async () => {
  try {
    const res = await axios.post("http://localhost:8000/api/comments/reply", {
      content: replyText.value,
      postId: props.comment.postId,
      userId: infoUser.id,
      parentId: props.comment._id,
      likes: 0,
    }, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("Bình luận:", res.data);
    replyText.value = "";
    showReply.value = false;  
    window.location.href = `/posts/${props.comment.postId}`;
  } catch (err) {
    console.error("Lỗi bình luận:", err);
  }

  replyText.value = "";
  showReply.value = false;
};


const timeAgo = (date) => {
  const now = new Date();
  const past = new Date(date);
  const diff = (now - past) / 1000;
  if (diff < 60) return `${Math.floor(diff)} giây trước`;
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`;
  return `${Math.floor(diff / 86400)} ngày trước`;
};

onMounted(async () => {
  if (infoUser && infoUser.id) {
    try {
      const res = await axios.get(`http://localhost:8000/api/comments/reply/${props.comment._id}`);
      commentReply.value = res.data;
    } catch (err) {
      console.error("Lỗi lấy thông tin user:", err);
    }
  }
});
</script>

<style scoped>
.comment-card {
  background: #fff;
  border-radius: 1rem;
  padding: 1rem;
  margin: 0.5rem 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
}

.comment-card:hover {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;
}

.comment-info {
  display: flex;
  flex-direction: column;
}

.username {
  font-weight: 600;
  margin: 0;
}

.time {
  font-size: 0.85rem;
  color: #888;
}
/* Menu ba chấm */
.menu-container {
  position: relative;
  cursor: pointer;
}
.menu-icon {
  width: 22px;
  height: 22px;
  fill: #666;
}
.menu-dropdown {
  position: absolute;
  right: -120px;
  top: 28px;
  background: white;
  border: 1px solid #eee;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  width: 160px;
  z-index: 10;
}
.menu-dropdown ul {
  list-style: none;
  padding: 8px 0;
  margin: 0;
}
.menu-dropdown li {
  padding: 10px 16px;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}
.menu-dropdown li:hover {
  background: rgba(78,205,196,0.15);
  color: #4ECDC4;
}

.comment-content {
  margin-top: 0.5rem;
  font-size: 0.95rem;
  color: #333;
}

.comment-actions {
  display: flex;
  align-items: center;
  margin-top: 0.5rem;
  gap: 12px;
}

/* Nút Tym ❤️ */
.like-btn {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 500;
  color: #555;
}
.heart {
  width: 22px;
  height: 22px;
  transition: all 0.25s ease;
}
.like-btn:hover .heart {
  transform: scale(1.15);
}

.see-more-btn {
  background-color: transparent;
  border: none;
  color: #4ECDC4;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.see-more-btn:hover {
  background-color: rgba(78, 205, 196, 0.15);
  transform: scale(1.05);
}

.see-more-icon {
  width: 18px;
  height: 18px;
}

.comment-rely{
  padding-left: 30px;
}

/* Nút Trả lời 💬 */
.reply-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: 500;
  color: #4ECDC4;
  transition: all 0.25s ease;
}
.reply-icon {
  width: 20px;
  height: 20px;
  transition: transform 0.25s;
}
.reply-btn:hover {
  color: #34bdb3;
}
.reply-btn:hover .reply-icon {
  transform: translateX(2px);
}

.reply-form {
  display: flex;
  align-items: flex-start;
  margin-top: 8px;
  margin-left: 52px;
  gap: 8px;
}

.reply-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.reply-input-box {
  flex: 1;
  background: #f0f2f5;
  border-radius: 20px;
  padding: 6px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.reply-input {
  border: none;
  outline: none;
  background: transparent;
  width: 100%;
  font-size: 14px;
}

.reply-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.icon-btn {
  border: none;
  background: none;
  cursor: pointer;
  color: #65676b;
  font-size: 16px;
  transition: 0.2s;
}

.icon-btn:hover {
  color: #4ECDC4;
}

.reply-btn {
  width: 90px;
  background-color: transparent;
  border: none;
  color: #4ECDC4; /* xanh mint chủ đạo */
  font-size: 14px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.reply-btn:hover {
  background-color: rgba(78, 205, 196, 0.15);
}
</style>
