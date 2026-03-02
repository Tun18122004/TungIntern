<template>
  <div @click="handleChatDetail" class="chat-item">
    <img :src="otherMember.avatar?backendUrl + otherMember.avatar:defaultAvatar" alt="Avatar" class="chat-avatar" />
    <div class="chat-info">
      <h3 class="chat-name">{{ otherMember.name }}</h3>
      <p v-if="props.chat.lastSender._id !== infoUser.id" class="chat-last-message">
        {{ props.chat.lastMessage }}
      </p>

      <p v-else class="chat-last-message">
        Bạn : {{ props.chat.lastMessage }}
      </p>
    </div>
  </div>
</template>

<script setup>
import {computed} from 'vue';
const infoUser = JSON.parse(localStorage.getItem("user"));
const defaultAvatar = "http://localhost:8000/uploads/avatars/avatar.jpg";
const props = defineProps({
  chat: {
    typeof: Object,
    required: true,
  }
});

const backendUrl = "http://localhost:8000";

function handleChatDetail(){
    window.location.href = `/chat/${props.chat._id}`;
}
const otherMember = computed(() => {
  return props.chat.members.find(m => m._id !== infoUser.id) || {};
});

</script>

<style scoped>
.chat-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #e8f5f4;
  cursor: pointer;
  border-radius: 14px;
  transition: all 0.25s ease;
}

.chat-item:hover {
  background-color: #e8fdfb;
  transform: translateY(-1px);
  box-shadow: 0 2px 6px rgba(78, 205, 196, 0.15);
}

.chat-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 14px;
  border: 2px solid #4ECDC4;
}

.chat-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
}

.chat-name {
  font-weight: 600;
  font-size: 1rem;
  color: #333;
  margin: 0;
  transition: color 0.25s ease;
}

.chat-item:hover .chat-name {
  color: #4ECDC4;
}

.chat-last-message {
  color: #777;
  font-size: 0.9rem;
  margin-top: 3px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
