<template>
  <NavBar />
  <div class="chat-view">
    <!-- Header -->
    <div class="chat-header">
      <div class="user-info" v-if="otherMember._id">
        <img :src="otherMember.avatar?backUrl + otherMember.avatar:defaultAvatar" class="avatar"/>
        <div><h2 class="username">{{ otherMember.name }}</h2></div>
      </div>
    </div>

    <!-- Chat body -->
    <div class="chat-body" ref="messagesContainer">
      <div
        v-for="msg in messages"
        :key="msg._id"
        :class="['message', msg.senderId._id === infoUser.id ||  msg.senderId === infoUser.id? 'from-me' : 'from-them']"
      >
        <div class="text">{{ msg.message }}</div>
        <div class="time">{{ new Date(msg.createdAt).toLocaleTimeString() }}</div>
      </div>
    </div>

    <!-- Chat input -->
    <form @submit.prevent="handleSend" class="chat-input">
      <input v-model="newMessage" type="text" placeholder="Nhập tin nhắn..." />
      <button type="submit">Gửi</button>
    </form>
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue';
import {ref, onMounted, reactive, computed, watch, nextTick} from 'vue';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useRoute } from 'vue-router';
const route = useRoute();
const conversationId = route.params.id;
const infoUser = JSON.parse(localStorage.getItem("user"));
const backUrl = 'http://localhost:8000';
const messages = ref([]);
const newMessage = ref('');
const messagesContainer = ref(null);
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const infoChat = reactive({
  members: [],
  lastMessage: '',
  lastSender: {}

});

const socket = io("http://localhost:8000", { transports: ['websocket'] });

async function handleSend() {
  if (!newMessage.value.trim()) return;

  const data = {
    conversationId,
    senderId: infoUser.id,
    message: newMessage.value,
  };

  try {
    // 1️⃣ Gọi API lưu tin nhắn vào DB
    const res = await axios.post(`${backUrl}/api/messages`, data);
    const savedMessage = res.data;

    // 2️⃣ Gửi socket để user khác nhận real-time
    socket.emit("sendMessage", savedMessage);

    newMessage.value = "";
  } catch (err) {
    console.error("❌ Lỗi gửi tin nhắn:", err);
  }
}

watch(
  () => messages.value.length,
  async () => {
    await nextTick();
    const container = messagesContainer.value;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth"
      });
    }
  }
);


onMounted(async () => {
  socket.emit("joinConversation", conversationId);
  const res = await axios.get(`http://localhost:8000/api/messages/${conversationId}`);
  messages.value = res.data;
  const {data} = await axios.get(`http://localhost:8000/api/conversations/chat/${conversationId}`);
  infoChat.members = data.members;
  infoChat.lastMessage = data.lastMessage;
  infoChat.lastSender = data.lastSender;

  socket.on("receiveMessage", (msg) => {
    if (msg.conversationId === conversationId) {
      messages.value.push(msg);
      console.log(messages.value);
    }
  });
})

const otherMember = computed(() => {
  return infoChat.members.find(m => m._id !== infoUser.id) || {};
});

</script>

<style scoped>
.chat-view {
  display: flex;
  flex-direction: column;
  height: 720px;
  background-color: #f9fdfd;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* HEADER */
.chat-header {
  background-color: #4ECDC4;
  color: white;
  padding: 14px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info .avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 2px solid white;
  object-fit: cover;
}

.username {
  font-size: 1.1rem;
  margin: 0;
  font-weight: 600;
}

.status {
  font-size: 0.85rem;
  color: #e0fff9;
  margin: 0;
}

/* CHAT BODY */
.chat-body {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
}

.message {
  max-width: 70%;
  padding: 10px 14px;
  border-radius: 18px;
  font-size: 0.95rem;
  line-height: 1.4;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.from-them {
  align-self: flex-start;
  background-color: #ffffff;
  border: 1px solid #e4f9f8;
}

.from-me {
  align-self: flex-end;
  background-color: #4ECDC4;
  color: white;
}

.time {
  align-self: flex-end;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
}

.from-them .time {
  color: #999;
}

/* INPUT */
.chat-input {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-top: 1px solid #e0f3f2;
  background-color: white;
  position: sticky;
  bottom: 0;
}

.chat-input input {
  flex: 1;
  padding: 10px 12px;
  border-radius: 20px;
  border: 1px solid #d7f5f3;
  outline: none;
  transition: all 0.2s;
  font-size: 0.95rem;
}

.chat-input input:focus {
  border-color: #4ECDC4;
  box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.2);
}

.chat-input button {
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 10px 18px;
  margin-left: 8px;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.25s ease;
}

.chat-input button:hover {
  background-color: #3cc6bd;
}
</style>
