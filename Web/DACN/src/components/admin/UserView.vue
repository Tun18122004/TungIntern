<template>
  <div class="user-management">
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Tên</th>
          <th>Email</th>
          <th>Role</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(user, index) in users" :key="user._id">
          <td>{{ index + 1 }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.role }}</td>
          <td>{{ user.active ? 'Đã khóa' : 'Hoạt động' }}</td>
          <td>
            <button class="lock-btn" :disabled="user.active" @click="lockAccount(user)">Khóa tài khoản</button>
            <button class="open-btn" :disabled=!user.active @click="openAccount(user)">Mở tài khoản</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const users = ref([]);

const fetchUsers = async () => {
  const res = await axios.get("http://localhost:8000/api/users");
  users.value = res.data;
  users.value = users.value.filter((x) => x.role !== 'admin');
};

const lockAccount = async (user) => {
  try {
    await axios.patch(`http://localhost:8000/api/users/${user._id}/lock`);
    alert(`Tài khoản ${user.name} đã bị khóa!`);

    // Cập nhật local state
    user.active = true;

    // Nếu user hiện tại đang login, server sẽ reject request -> client tự động logout
    // Ví dụ: gửi thông báo WebSocket đến user đó cũng được
  } catch (err) {
    console.error(err);
    alert("Khóa tài khoản thất bại!");
  }
};

const openAccount = async (user) => {
  try {
    await axios.patch(`http://localhost:8000/api/users/${user._id}/open`);
    alert(`Tài khoản ${user.name} đã mở!`);

    // Cập nhật local state
    user.active = false;

    // Nếu user hiện tại đang login, server sẽ reject request -> client tự động logout
    // Ví dụ: gửi thông báo WebSocket đến user đó cũng được
  } catch (err) {
    console.error(err);
    alert("Mở tài khoản thất bại!");
  }
};

onMounted(() => fetchUsers());
</script>

<style scoped>
.user-management {
  background: #fff;
  padding: 25px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
}

.user-management h2 {
  color: #4ECDC4;
  font-weight: 600;
  margin-bottom: 20px;
}

.user-management table {
  width: 100%;
  border-collapse: collapse;
}

.user-management th,
.user-management td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #eee;
}

.user-management th {
  background: #f3f6f9;
  font-weight: 600;
  color: #555;
}

.user-management tr:hover {
  background: #f9f9f9;
  transition: 0.2s;
}

.lock-btn {
  background: #ff6b6b;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s;
}

.lock-btn:hover {
  background: #e85a5a;
  transform: scale(1.05);
}

.open-btn {
  background: #13844d;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s;
}

.open-btn:hover {
  background: #26c374;
  transform: scale(1.05);
}
</style>
