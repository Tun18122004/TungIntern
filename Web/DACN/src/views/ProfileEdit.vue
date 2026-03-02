<template>
  <NavBar />
  <div class="profile-container">
    <div class="profile-card">
      <h2 class="profile-title">Chỉnh sửa thông tin cá nhân</h2>

      <!-- Avatar -->
      <div class="avatar-section">
        <img :src="avatarUrl || backendUrl + user.avatar" alt="Avatar" class="avatar-img" />

        <label for="avatar" class="avatar-label">Thay đổi ảnh</label>
        <input id="avatar" type="file" accept="image/*" class="avatar-input" @change="handleFileChange" />
      </div>

      <!-- Form -->
      <form class="profile-form">
        <div class="form-group">
          <label>Tên hiển thị</label>
          <input type="text" v-model="user.name" placeholder="Nhập tên hiển thị" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" v-model="user.email" placeholder="Nhập email" />
        </div>

        <div class="form-group">
          <label>Mật khẩu mới</label>
          <input type="password" v-model="user.password" placeholder="Nhập mật khẩu mới" />
        </div>

        <div class="button-wrapper">
          <button type="button" class="save-btn" @click="updateUser">
            Lưu thay đổi
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import NavBar from "@/components/NavBar.vue";

const router = useRouter();
const backendUrl = "http://localhost:8000";
// ------------ STATE ------------
const avatarUrl = ref(null);
const selectedFile = ref(null);

const user = reactive({
  name: "",
  email: "",
  avatar: "",
  password: "",
});

const infoUser = JSON.parse(localStorage.getItem("user"));
const userId = infoUser?.id;

// ------------ GET USER INFO ------------
onMounted(async () => {
  try {
    const { data } = await axios.get(`${backendUrl}/api/users/${userId}`);

    user.name = data.name;
    user.email = data.email;
    user.avatar = data.avatar || "/uploads/avatars/avatar.jpg";
  } catch (err) {
    console.error("Lỗi lấy thông tin user:", err);
  }
});

// ------------ HANDLE FILE CHANGE ------------
const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    selectedFile.value = file;
    avatarUrl.value = URL.createObjectURL(file);
  }
};

// ------------ UPLOAD AVATAR ------------
const uploadAvatar = async () => {
  if (!selectedFile.value) return null;

  const formData = new FormData();
  formData.append("avatar", selectedFile.value);

  try {
    const { data } = await axios.post(
      `${backendUrl}/api/users/${userId}/avatar`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    return data.avatar; // đường dẫn avatar mới
  } catch (err) {
    console.error("Lỗi upload avatar:", err);
    alert("Upload ảnh lỗi!");
    return null;
  }
};

// ------------ UPDATE USER ------------
const updateUser = async () => {
  try {
    let newAvatar = user.avatar;

    // Nếu có chọn ảnh thì upload avatar trước
    if (selectedFile.value) {
      const uploadedAvatar = await uploadAvatar();
      if (uploadedAvatar) {
        newAvatar = uploadedAvatar;
      }
    }

    const body = {
      name: user.name,
      email: user.email,
      password: user.password || "",
      avatar: newAvatar,
    };

    // Gọi API update user
    const { data } = await axios.put(`${backendUrl}/api/users/${userId}`, body);

    // Lưu lại vào localStorage
    localStorage.setItem("user", JSON.stringify(data));
    router.push('/');

    alert("Cập nhật thông tin thành công!. Bạn vui lòng đăng nhập lại");
  } catch (err) {
    console.error(err);
    alert("Không thể cập nhật thông tin!");
  }
};
</script>

<style scoped>
/* GIỮ NGUYÊN CSS CỦA BẠN */
.profile-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20px;
}
.profile-card {
  background: #fff;
  padding: 30px 25px;
  border-radius: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 400px;
}
.profile-title {
  text-align: center;
  color: #4ecdc4;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 25px;
}
.avatar-section {
  text-align: center;
  margin-bottom: 25px;
}
.avatar-img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 4px solid #4ecdc4;
  object-fit: cover;
  transition: 0.3s;
}
.avatar-img:hover {
  box-shadow: 0 0 15px rgba(78, 205, 196, 0.4);
}
.avatar-label {
  display: block;
  color: #4ecdc4;
  font-size: 14px;
  margin-top: 10px;
  cursor: pointer;
}
.avatar-input {
  display: none;
}
.profile-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.form-group input {
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.save-btn {
  background: #4ecdc4;
  color: white;
  border: none;
  padding: 10px 25px;
  border-radius: 8px;
  cursor: pointer;
}
.save-btn:hover {
  background: #3cbeb4;
}
</style>
