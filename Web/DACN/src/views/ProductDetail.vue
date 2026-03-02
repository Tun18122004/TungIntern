<template>
  <NavBar/>
  <div class="product-detail">
    <!-- Ảnh sản phẩm -->
    <div class="image-section">
      <img :src= "backendUrl + postDetail.images[0]" />
    </div>

    <!-- Thông tin sản phẩm -->
    <div class="info-section">
      <h2>{{ postDetail.nameProduct }}</h2>
      <p class="price">{{ postDetail.price }}</p>

      <div class="meta">
        <p><strong>Mô tả:</strong> {{ postDetail.description }}</p>
        <p><strong>Khu vực:</strong> {{ postDetail.location }}</p>
      </div>

      <div class="seller-info">
        <h3>Thông tin người bán</h3>
        <p class="seller-name">{{ postDetail.userId.name }}</p>
      </div>

      <button class="btn-message" @click="openConversation(postDetail.userId._id)">Nhắn tin</button>
      <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal-content">
        <p>Bạn không thể tự kỷ được!!!</p>
        <button class="btn-close" @click="showModal = false">Đóng</button>
      </div>
    </div>
    </div>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router';
import { onMounted, reactive, ref } from 'vue';
import axios from 'axios';
import NavBar from '@/components/NavBar.vue';

const route = useRoute();
const router = useRouter();
const showModal = ref(false);
const idPost = route.params.id;
const backendUrl = 'http://localhost:8000';
const infoUser = JSON.parse(localStorage.getItem("user"));

const postDetail = reactive({
    description : '',
    price: 0,
    userId: {},
    images: '',
    location: '',
    nameProduct: ''
})

const openConversation = async (receiverId) => {
  if(infoUser.id !== receiverId){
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
  } else {
    showModal.value = true;
  }
};

onMounted( async () => {
    const {data} = await axios.get(`http://localhost:8000/api/posts/${idPost}`);
    postDetail.description = data.description;
    postDetail.price = data.price;
    postDetail.userId = data.userId;
    postDetail.images = data.images;
    postDetail.location = data.location;
    postDetail.nameProduct = data.nameProduct;
})
</script>

<style scoped>
body {
  background-color: #f0f2f5;
  font-family: Arial, sans-serif;
}

.product-detail {
  max-width: 950px;
  margin: 40px auto;
  display: flex;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.image-section {
  flex: 1.1;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-section img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-section {
  flex: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

h2 {
  font-size: 1.6rem;
  color: #222;
  margin-bottom: 6px;
}

.price {
  font-size: 1.4rem;
  font-weight: bold;
  color: #4ECDC4;
  margin-bottom: 16px;
}

.meta p {
  font-size: 0.95rem;
  color: #555;
  margin: 4px 0;
}

.seller-info {
  background: #e6f8f6;
  border: 1px solid #4ECDC4;
  border-radius: 10px;
  padding: 10px 14px;
  margin-top: 18px;
}

.seller-info h3 {
  font-size: 1rem;
  color: #333;
  margin-bottom: 6px;
}

.seller-name {
  font-weight: 600;
  color: #111;
}

.seller-join {
  font-size: 0.9rem;
  color: #666;
}

.btn-message {
  margin-top: 24px;
  width: 100%;
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 12px;
  font-size: 1rem;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-message:hover {
  background-color: #3cb5a9;
}

/* Overlay */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

/* Box */
.modal-content {
  background: #fff;
  border-radius: 12px;
  padding: 24px 32px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  max-width: 320px;
  animation: pop 0.25s ease;
}

/* Text */
.modal-content p {
  font-size: 36px;
  color: #222;
  margin-bottom: 18px;
}

/* Buttons */
.btn-open {
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
}
.btn-open:hover {
  background-color: #3cb5a9;
}

.btn-close {
  background: #4ECDC4;
  border: none;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
.btn-close:hover {
  background: #3cb5a9;
}

/* Animation */
@keyframes pop {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
