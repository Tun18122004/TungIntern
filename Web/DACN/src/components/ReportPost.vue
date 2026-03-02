<template>
  <div v-if="isVisible" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <h2 class="modal-title">Báo cáo bài viết</h2>
      <textarea
        v-model="reason"
        class="report-textarea"
        placeholder="Nhập lý do bạn muốn báo cáo bài viết này..."
      ></textarea>
      <div class="modal-actions">
        <button class="cancel-btn" @click="closeModal">Hủy</button>
        <button class="submit-btn" @click="submitReport">Gửi báo cáo</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'
import axios from 'axios'

const props = defineProps({
  isVisible: Boolean,
  postId: String
})
const infoUser = JSON.parse(localStorage.getItem("user"));
const emit = defineEmits(['close'])

const reason = ref('')

const closeModal = () => {
  emit('close')
  reason.value = ''
}

const submitReport = async () => {
  if (!reason.value.trim()) {
    alert('Vui lòng nhập lý do báo cáo!')
    return
  }

  const { data } = await axios.get(`http://localhost:8000/api/posts/${props.postId}`);

  const postBody = {
    content: reason.value,
    postId: props.postId,
    description: data.description,
    userId: data.userId,        
    images: data.images,
    userReport: infoUser.id,
    report: false
  };

  try {
    const res = await axios.post("http://localhost:8000/api/report", postBody);
    console.log("Bài report mới:", res.data);
    reason.value = '';
  } catch (err) {
    console.error("Lỗi khi report:", err.response?.data || err.message);
  }

  closeModal();
}

</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal-content {
  background: white;
  border-radius: 16px;
  padding: 20px;
  width: 400px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.modal-title {
  text-align: center;
  color: #4ECDC4;
  margin-bottom: 12px;
  font-weight: bold;
}

.report-textarea {
  width: 380px;
  height: 120px;
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 10px;
  resize: none;
  outline: none;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  gap: 10px;
}

.cancel-btn {
  background: #f5f5f5;
  color: #555;
  border: none;
  padding: 8px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.cancel-btn:hover {
  background: #e2e2e2;
}

.submit-btn {
  background: #4ECDC4;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.2s;
}

.submit-btn:hover {
  background: #45bfb7;
}
</style>
