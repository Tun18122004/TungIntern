<template>
  <div v-if="isVisible" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <h3 class="modal-title">Chia sẻ bài viết</h3>

      <textarea
        v-model="shareText"
        placeholder="Viết nội dung chia sẻ của bạn..."
        class="share-input"
        rows="4"
      ></textarea>

      <div class="modal-actions">
        <button @click="closeModal" class="btn cancel">Hủy</button>
        <button @click="handleShare" class="btn share">Chia sẻ</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'
import axios from 'axios';


const props = defineProps({
  isVisible: Boolean,
  postId: String, // id bài viết cần chia sẻ
})

const emit = defineEmits(['close', 'onShare'])

const shareText = ref('')

const closeModal = () => {
  emit('close')
  shareText.value = ''
}

const infoUser = JSON.parse(localStorage.getItem("user"));

const handleShare = async () => {
  const { data } = await axios.get(`http://localhost:8000/api/posts/${props.postId}`);

  const postBody = {
    description: data.description,
    price: data.price || 0,
    categoryId: data.categoryId,
    userId: infoUser.id,        
    userParentId: data.userId?._id,
    postParentId: data._id,
    descriptionChild: shareText.value || "",
    images: data.images,
  };

  try {
    const res = await axios.post("http://localhost:8000/api/posts/share", postBody);
    console.log("Bài đăng mới:", res.data);
    window.location.href = "/profile";
    shareText.value = '';
  } catch (err) {
    console.error("Lỗi khi chia sẻ:", err.response?.data || err.message);
  }

  closeModal();
};

</script>

<style scoped>
/* Nền mờ */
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
  z-index: 999;

}

/* Hộp nội dung modal */
.modal-content {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  width: 400px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.modal-title {
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
}

.share-input {
  width: 380px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 10px;
  font-size: 14px;
  resize: none;
  outline: none;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
}

.btn {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn.cancel {
  background: #ccc;
}

.btn.share {
  background: #4ecdc4;
  color: white;
}
</style>
