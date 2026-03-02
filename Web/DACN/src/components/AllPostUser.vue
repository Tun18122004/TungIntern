  <template>
    <div class="post-card">
      <!-- Thông tin người chia sẻ bài viết -->
      <div v-if="post.userParentId != null" class="post-header">
        <div class="user-info">
          <img :src="backendUrl + (post.userId.avatar || '/uploads/avatars/avatar.jpg')" @click="openConversation(post.userId._id)" class="avatar"/>
          <div class="user-text">
            <h3 v-if="infoUser.id === post.userId._id">You</h3>
            <h3 v-else>{{ post.userId.name }}</h3>
            <span>{{ timeAgo(post.createdAt) }}</span>
          </div>
        </div>

        <!-- 3 Dots Menu -->
        <div class="menu-share-container" @click="toggleMenuShare">
          <svg viewBox="0 0 24 24" class="menu-share-icon">
            <circle cx="5" cy="12" r="2"></circle>
            <circle cx="12" cy="12" r="2"></circle>
            <circle cx="19" cy="12" r="2"></circle>
          </svg>

          <div v-if="showMenuShare" class="menu-share-dropdown">
            <div v-if="infoUser.id !== post.userId._id">
            <ul v-if="post.report !== true">
              <li v-if="!isSaved" @click="handleSavePost">Lưu bài</li>
              <li v-else @click="handleCancelSavePost">Bỏ lưu bài</li>
              <li @click="showReportModal = true">Báo cáo bài viết</li>
            </ul>
            </div>
            <div v-else>
              <ul v-if="post.report !== true">
              <li v-if="!isSaved" @click="handleSavePost">Lưu bài</li>
              <li v-else @click="handleCancelSavePost">Bỏ lưu bài</li>
              <li @click="$router.push(`/edit-post/${post._id}`)">Chỉnh sửa bài viết</li>
              <li @click="showDeleteModal = true">Xóa bài viết</li>
            </ul>
            </div>
          </div>
        </div>
      </div>
      <div v-if="post.userParentId != null" class="post-description">
        <p>{{ post.descriptionChild }}</p>
      </div>


      <!-- Phân biệt người chia sẻ và chính chủ -->
      <span v-if="post.userParentId != null" class="underline"></span>
      <!-- Header -->
      <div class="post-header">
        <div class="user-info">
          <img v-if="post.userParentId == null" :src="backendUrl + (post.userId.avatar || '/uploads/avatars/avatar.jpg')" @click="openConversation(post.userId._id)" class="avatar"/>
          <img v-else :src="backendUrl + (post.userParentId.avatar || '/uploads/avatars/avatar.jpg')" @click="openConversation(post.userParentId._id)" class="avatar"/>
          <div class="user-text">
            <h3 v-if="post.userParentId != null">{{ post.userParentId.name }}</h3>
            <h3 v-else-if="infoUser.id === post.userId._id">You</h3>
            <h3 v-else>{{ post.userId.name }}</h3>
            <span v-if="post.userParentId == null">{{ timeAgo(post.createdAt) }}</span>
          </div>
        </div>

        <!-- 3 Dots Menu -->
        <div v-if="post.userParentId === undefined" class="menu-container" @click="toggleMenu">
          <svg viewBox="0 0 24 24" class="menu-icon">
            <circle cx="5" cy="12" r="2"></circle>
            <circle cx="12" cy="12" r="2"></circle>
            <circle cx="19" cy="12" r="2"></circle>
          </svg>

          <div v-if="showMenu" class="menu-dropdown">
            <div v-if="infoUser.id !== post.userId._id">
            <ul v-if="post.report !== true">
              <li v-if="!isSaved" @click="handleSavePost">Lưu bài</li>
              <li v-else @click="handleCancelSavePost">Bỏ lưu bài</li>
              <li @click="showReportModal = true">Báo cáo bài viết</li>
            </ul>
            </div>
            <div v-else>
              <ul v-if="post.report !== true">
              <li v-if="!isSaved" @click="handleSavePost">Lưu bài</li>
              <li v-else @click="handleCancelSavePost">Bỏ lưu bài</li>
              <li @click="$router.push(`/edit-post/${post._id}`)">Chỉnh sửa bài viết</li>
              <li @click="showDeleteModal = true">Xóa bài viết</li>
            </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="post-description">
        <p>{{ truncatedDescription }}</p>
        <button v-if="post.description.length > 90" @click="toggleFullDescription" class="btn-toggle-description">
          {{ showFullDescription?'Ẩn':'Xem thêm' }}
        </button>
      </div>

      <!-- Image -->
      <div v-if="Array.isArray(post.images) && post.images.length">

    <!-- Nếu có nhiều ảnh -->
    <div class="post-images-scroll">
      <button class="scroll-btn left" @click="scrollLeft">‹</button>

      <div ref="scrollContainer" class="scroll-container">
          <video v-if="post.video !== null"
          :src="backendUrl + post.video" 
          controls 
          class="post-img-scroll"
        ></video>
        <img
          v-for="(img, index) in post.images"
          :key="index"
          :src="backendUrl + img"
          class="post-img-scroll"
          alt="post image"
          @click="openImage(index)"
        />
      </div>

      <button class="scroll-btn right" @click="scrollRight">›</button>
    </div>
  </div>


      <!-- Actions -->
      <div class="post-actions">
        <button @click="$router.push(`/posts/${post.postParentId?post.postParentId : post._id}`)" class="action-btn">
          <svg viewBox="0 0 24 24">
            <path d="M7 22h10a2 2 0 0 0 2-2v-7H5v7a2 2 0 0 0 2 2zM19 10h-3V5a2 2 0 0 0-4 0v5H9l3 4 3-4z" />
          </svg>
          Bình luận <span>({{ post.commentCount }})</span>
        </button>  

        <button @click="openShareModal" v-if="infoUser.id !== post.userId._id" class="action-btn">
          <svg viewBox="0 0 24 24">
            <path d="M4 12v8h16v-8M4 12l8-8 8 8" />
          </svg>
          Chia sẻ
        </button>
        <SharePost
        :isVisible="showShareModal"
        :postId="post._id"
        @close="showShareModal = false"
        @onShare="handleShare"
      />

      <ReportPost
        :isVisible="showReportModal"
        :postId="post._id"
        @close="showReportModal = false"
      />

      <!-- Delete Modal -->
      <div v-if="showDeleteModal" class="delete-modal-overlay">
        <div class="delete-modal">
          <h3>Bạn chắc chắn muốn xóa bài viết?</h3>
          <p>Hành động này không thể hoàn tác.</p>

          <div class="delete-actions">
            <button class="cancel-btn" @click="showDeleteModal = false">Hủy</button>
            <button class="delete-btn" @click="handleDeletePost">Xóa</button>
          </div>
        </div>
      </div>

      <div v-if="showImageModal" class="image-modal" @click="closeImage">
        <img :src="activeImage" class="image-modal-content" />
      </div>

      </div>
    </div>
  </template>

  <script setup>
  import axios from 'axios';
  import { defineProps,ref,reactive,onMounted, computed} from 'vue'
  import { useRouter } from "vue-router";

  import SharePost from '@/components/SharePost.vue';
  import ReportPost from '@/components/ReportPost.vue';

  const router = useRouter();
  const emit = defineEmits(["deleted"]);
  const showMenu = ref(false);
  const showMenuShare = ref(false);
  const showReportModal = ref(false);
  const postsSave = ref([]);
  const scrollContainer = ref(null);
  const showDeleteModal = ref(false);
  const showImageModal = ref(false);
  const activeImage = ref("");

  const scrollLeft = () => {
    scrollContainer.value.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollContainer.value.scrollBy({ left: 300, behavior: 'smooth' });
  };

  const openImage = (index) => {
  activeImage.value = backendUrl + props.post.images[index];
  showImageModal.value = true;
};

const closeImage = () => {
  showImageModal.value = false;
};

  const toggleMenu = () => (showMenu.value = !showMenu.value);
  const toggleMenuShare = () => (showMenuShare.value = !showMenuShare.value);
  const backendUrl = "http://localhost:8000"; // base URL backend
  const showShareModal = ref(false);
  const infoUser = JSON.parse(localStorage.getItem("user"));
  const props = defineProps({
    post: {
      type: Object,
      required: true
    },

  });

  const user = reactive({
    name: "",
    email: "",
    avatar: null,
  });

  const openShareModal = () => {
    showShareModal.value = true
  }

  const handleShare = (data) => {
    console.log('Dữ liệu chia sẻ:', data)
    // Gọi API chia sẻ bài viết
    // await axios.post('/api/share', data)
  }
  const showFullDescription = ref(false);

  const toggleFullDescription = () => {
    showFullDescription.value = !showFullDescription.value;
  }

  const truncatedDescription = computed(() => {
    let description = props.post.description;
    if(!showFullDescription.value && description.length > 90){
      description = description.substring(0,90) + '...';
    }

    return description;
  });

  const handleSavePost = async () => {
    const postSave = {
      postId: props.post._id,
      description: props.post.description,
      userId: props.post.userId._id,
      images: props.post.images,
      user: infoUser.id,
    };
    try {
      const res = await axios.post("http://localhost:8000/api/save", postSave);
      alert('Lưu bài viết thành công!');
    } catch (error) {
      console.error('Lỗi khi lưu bài viết:', error);
      alert('Lưu bài viết thất bại. Vui lòng thử lại.');
    } 
  };

  const openConversation = async (receiverId) => {
    try {
      const res = await axios.post("http://localhost:8000/api/conversations", {
        senderId: infoUser.id,
        receiverId,
      });

      const conversation = res.data.conversation;
      // 👉 Sau khi tạo hoặc tìm được conversation, điều hướng sang trang chat
      router.push(`/chat/${conversation._id}`);
    } catch (err) {
      console.error("❌ Lỗi khi tạo hoặc mở conversation:", err);
    }
  };

  const handleDeletePost = async () => {
    try {
      await axios.delete(`http://localhost:8000/api/posts/${props.post._id}`);

      showDeleteModal.value = false;

      // Xóa thành công → emit ra ngoài để parent xoá khỏi danh sách
      emit("deleted", props.post._id);

      alert("Đã xóa bài viết!");
    } catch (err) {
      console.error(err);
      alert("Xóa thất bại! Vui lòng thử lại.");
    }
  };

  const isSaved = computed(() =>
    postsSave.value.some(p => p.postId === props.post._id)
  );
  // Hàm tính thời gian dạng "x giờ trước", "x phút trước", "x ngày trước"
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
    if (infoUser && infoUser.id) {
      try {
        const res = await axios.get(`http://localhost:8000/api/save/${infoUser.id}`);
          postsSave.value = res.data;
        const { data } = await axios.get(`${backendUrl}/api/users/${infoUser.id}`);
        user.name = data.name;
        user.email = data.email;
        if(data.avatar){
          user.avatar = data.avatar;
        } else {
          user.avatar = "/uploads/avatars/avatar.jpg";
        }
      } catch (err) {
        console.error("Lỗi lấy thông tin user:", err);
      }
    }
  });

  </script>

  <style scoped>
  .post-card {
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    margin: 20px auto;
    width: 600px;
    padding: 16px;
    font-family: 'Inter', sans-serif;
    position: relative;
  }

  /* HEADER */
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
    width: 45px;
    height: 45px;
    border-radius: 50%;
  }
  .user-text h3 {
    font-size: 16px;
    margin: 0;
  }
  .user-text span {
    font-size: 13px;
    color: #777;
  }

  /* 3 DOTS MENU */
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
    right: 0;
    top: 28px;
    background: white;
    border: 1px solid #eee;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    width: 180px;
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

  /* 3 DOTS MENU SHARE*/
  .menu-share-container {
    position: relative;
    cursor: pointer;
  }
  .menu-share-icon {
    width: 22px;
    height: 22px;
    fill: #666;
  }
  .menu-share-dropdown {
    position: absolute;
    right: 0;
    top: 28px;
    background: white;
    border: 1px solid #eee;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    width: 180px;
    z-index: 10;
  }
  .menu-share-dropdown ul {
    list-style: none;
    padding: 8px 0;
    margin: 0;
  }
  .menu-share-dropdown li {
    padding: 10px 16px;
    font-size: 14px;
    cursor: pointer;
    transition: 0.2s;
  }
  .menu-share-dropdown li:hover {
    background: rgba(78,205,196,0.15);
    color: #4ECDC4;
  }

  .underline{
    display: block;       /* span mặc định inline => cần block để chiếm chiều ngang */
    height: 1px;
    background: #4ECDC4;  /* màu chủ đạo */
    width: 100%;
    margin: 12px 0;
  }
  /* DESCRIPTION */
  .post-description {
    margin: 12px 0;
    font-size: 15px;
  }
  .btn-toggle-description{
    border: none;
    background-color: transparent;
    color: #4ECDC4;
  }

  /* HÌNH ẢNH DUY NHẤT */
  .post-single-image {
    width: 100%;
    border-radius: 14px;
    overflow: hidden;
    margin-top: 10px;
  }

  .single-img {
    width: 100%;
    height: auto;
    border-radius: 14px;
    object-fit: cover;
    transition: transform 0.25s ease;
    max-height: 500px; /* để không quá cao */
  }

  .single-img:hover {
    transform: scale(1.02);
  }

  /* IMAGE */
  .post-images-scroll {
    position: relative;
    width: 100%;
    overflow: hidden;
    margin-top: 10px;
  }

  .post-images-scroll:hover button{
    display: block;
  }

  .scroll-container {
    display: flex;
    overflow-x: auto;
    scroll-behavior: smooth;
    scrollbar-width: none; /* ẩn scrollbar trên Firefox */
  }
  .scroll-container::-webkit-scrollbar {
    display: none; /* ẩn scrollbar trên Chrome/Safari */
  }

  .post-img-scroll {
    flex: 0 0 auto;
    width: 280px;
    height: 280px;
    object-fit: cover;
    border-radius: 14px;
    margin-right: 10px;
    transition: transform 0.25s ease;
  }
  .post-img-scroll:hover {
    transform: scale(1.02);
  }

  /* NÚT CUỘN */
  .scroll-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 5;
    background: rgba(255, 255, 255, 0.9);
    border: none;
    font-size: 28px;
    cursor: pointer;
    color: #4ECDC4;
    border-radius: 50%;
    width: 38px;
    height: 38px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    transition: background 0.2s ease;
  }
  .scroll-btn:hover {
    background: rgba(78,205,196,0.2);
  }
  .scroll-btn.left {
    left: 6px;
    display: none;
  }

  .scroll-btn.right {
    right: 6px;
    display: none;
  }

  /* ACTIONS */
  .post-actions {
    display: flex;
    justify-content: space-around;
    padding-top: 10px;
    border-top: 1px solid #eee;
    margin-top: 10px;
  }
  .action-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    color: #555;
    font-weight: 500;
    font-size: 14px;
    padding: 8px 12px;
    border-radius: 10px;
    transition: 0.2s;
  }
  .action-btn:hover {
    background: rgba(78,205,196,0.1);
    color: #4ECDC4;
  }
  .action-btn svg {
    width: 20px;
    height: 20px;
    fill: currentColor;
  }
  /* Overlay */
  .delete-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.45);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 5000;
  }

  /* Modal */
  .delete-modal {
    background: #ffffff;
    padding: 22px;
    width: 320px;
    border-radius: 14px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    text-align: center;
  }

  .delete-modal h3 {
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 8px;
    color: #333;
  }

  .delete-modal p {
    font-size: 14px;
    color: #666;
    margin-bottom: 18px;
  }

  /* Nút */
  .delete-actions {
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }

  .cancel-btn {
    flex: 1;
    padding: 10px;
    font-size: 14px;
    border-radius: 8px;
    border: 1px solid #ccc;
    background: #fff;
    cursor: pointer;
    transition: 0.2s;
  }

  .cancel-btn:hover {
    background: #f3f3f3;
  }

  .delete-btn {
    flex: 1;
    padding: 10px;
    font-size: 14px;
    border-radius: 8px;
    background: #4ECDC4;
    color: white;
    border: none;
    font-weight: bold;
    cursor: pointer;
    transition: 0.2s;
  }

  .delete-btn:hover {
    background: #3bc2b8;
  }

/* Modal */
.image-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.image-modal-content {
  width: 900;
  height: 500px;
  border-radius: 10px;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.8);
  animation: zoomIn 0.25s ease;
}

@keyframes zoomIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

  </style>
