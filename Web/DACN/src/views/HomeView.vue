<script setup>
import NavBar from '@/components/NavBar.vue';
import AllPostUser from '@/components/AllPostUser.vue';
import { onMounted, ref } from "vue";
import axios from "axios";


// base URL backend
const posts = ref([]);
const commentAll = ref([]);
// Lấy user ID từ localStorage
const infoUser = JSON.parse(localStorage.getItem("user"));

onMounted(async () => {
  if (infoUser && infoUser.id) {
    try {
      const res = await axios.get("http://localhost:8000/api/posts");
      posts.value = res.data.filter(p => p.approve === true);

      posts.value.forEach(async post => {
        const comments = await axios.get(`http://localhost:8000/api/comments/all/${post._id}`);
        commentAll.value = comments.data;
        post.commentCount = commentAll.value.length;
      });
    } catch (err) {
      console.error("Lỗi lấy thông tin user:", err);
    }
  }
});
</script>

<template>
    <NavBar/>
    
    <div v-if="posts.length === 0" class="no-post">
      <p>Chưa có bài viết nào.</p>
    </div>

    <div v-else class="post-list">
      <AllPostUser
        v-for="post in posts"
        :key="post.id"
        :post="post"
      />
    </div>

</template>

<style scoped>
.no-post {
  text-align: center;
  margin-top: 50px;
  font-size: 2em;
  color: #666;
}
</style>