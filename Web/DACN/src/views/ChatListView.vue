<template>
  <NavBar/>
  <div class="chat-list">
    <ChatItem
      v-for="chat in chats"
      :key="chat._id"
      :chat="chat"
    />
  </div>
</template>

<script setup>
import ChatItem from '@/components/ChatItem.vue'
import NavBar from '@/components/NavBar.vue';
import {ref, onMounted} from 'vue';
import axios from 'axios';

const infoUser = JSON.parse(localStorage.getItem("user"));
const chats = ref([])


onMounted(async () => {
  const res = await axios.get(`http://localhost:8000/api/conversations/${infoUser.id}`);
  chats.value = res.data;
})
</script>

<style scoped>
.chat-list {  
  display: flex;
  flex-direction: column;
  gap: 8px;
  background-color: #f9fdfd;
  border-radius: 16px;
  padding: 10px;
}
</style>
