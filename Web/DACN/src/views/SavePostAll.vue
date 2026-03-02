<template>
    <NavBar/>
    <h2 class="title-save-post">Tất cả</h2>
    <span class="underLine"></span>
    <div v-if="postsSave.length === 0" class="no-post">
      <p>Chưa có bài chia sẻ nào.</p>
    </div>
    <div v-else>
        <SavePost v-for="post in postsSave" :key="post.id" :postSave="post"/>
    </div>
</template>

<script setup>
// Không có logic, chỉ là giao diện tĩnh
import SavePost from '@/components/SavePost.vue';
import {ref, onMounted} from 'vue';
import axios from 'axios';
import NavBar from '@/components/NavBar.vue';

const postsSave = ref([]);

const infoUser = JSON.parse(localStorage.getItem("user"));
onMounted(async () => {
    try{
        const res = await axios.get(`http://localhost:8000/api/save/${infoUser.id}`);
        postsSave.value = res.data;
        console.log(postsSave.value);
        
    } catch (error) {
        console.error('Lỗi khi lấy bài viết đã lưu:', error);
    }
})
</script>

<style scoped>
.title-save-post {
    display: flex;
    justify-content: center;
  font-size: 24px;
  font-weight: bold;
  margin: 16px;
  font-family: 'Segoe UI', sans-serif;
}

.no-post {
  text-align: center;
  margin-top: 50px;
  font-size: 2em;
  color: #666;
}

.underLine{
  display: block;       /* span mặc định inline => cần block để chiếm chiều ngang */
  height: 1px;
  background: #4ECDC4;  /* màu chủ đạo */
  width: 720px;
  margin: 12px auto;
}
</style>
