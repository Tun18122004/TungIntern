<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import NavBar from "@/components/NavBar.vue";

const content = ref("");
const nameProduct = ref('');
const price = ref(0);
const location = ref('');
const imageFiles = ref([]);     // Ảnh
const videoFile = ref(null);    // Video (chỉ 1 video)
const previews = ref([]);       // Preview ảnh
const videoPreview = ref("");   // Preview video
const categories = ref([]);
const selectedCategory = ref("");
const message = ref("");
const user = JSON.parse(localStorage.getItem("user"));
const isLoggedIn = ref(!!user);
const infoUser = JSON.parse(localStorage.getItem("user"));

onMounted(async () => {
  try {
    const res = await axios.get("http://localhost:8000/api/categories");
    categories.value = res.data;
  } catch (err) {
    console.error("Lỗi tải danh mục:", err);
  }
});

const removeImage = (index) => {
  imageFiles.value.splice(index, 1);
  previews.value.splice(index, 1);
};


// Xử lý chọn file ảnh + video
const handleFileChange = (e) => {
  const selectedFiles = Array.from(e.target.files);

  selectedFiles.forEach(file => {

    // Ảnh: thêm mới, không trùng
    if (file.type.startsWith("image/")) {
      const isDuplicate = imageFiles.value.some(
        img => img.name === file.name && img.size === file.size
      );

      if (!isDuplicate) {
        imageFiles.value.push(file);
        previews.value.push(URL.createObjectURL(file));
      }
    }

    // Video: chỉ giữ 1 video (chọn mới thì thay)
    if (file.type.startsWith("video/")) {
      videoFile.value = file;
      videoPreview.value = URL.createObjectURL(file);
    }
  });

  // Reset input để có thể chọn lại cùng file
  e.target.value = "";
};


const handleSubmit = async () => {
  message.value = "";

  if (!isLoggedIn.value) {
    message.value = "⚠️ Bạn cần đăng nhập để đăng bài!";
    return;
  }

  if (!content.value || (!imageFiles.value.length && !videoFile.value)) {
    message.value = "❗ Vui lòng nhập nội dung + chọn ảnh hoặc video!";
    return;
  }

  const formData = new FormData();
  formData.append("description", content.value);
  formData.append("price", parseInt(price.value));
  formData.append("nameProduct", nameProduct.value);
  formData.append("location", location.value);
  formData.append("categoryId", selectedCategory.value);
  formData.append("userId", user?.id || "unknown");

  // Thêm ảnh
  imageFiles.value.forEach(file => {
    formData.append("images", file);
  });

  // Thêm video (nếu có)
  if (videoFile.value) {
    formData.append("video", videoFile.value);
  }

  try {
    const res = await axios.post("http://localhost:8000/api/posts", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    message.value = "🎉 Đăng bài thành công!";
    window.location.href = `/profile/${infoUser.id}`;
  } catch (err) {
    console.error(err);
    message.value = "🚫 Lỗi khi đăng bài!";
  }
};
</script>


<template>
  <NavBar/>
  <div class="create-post">
    <h3>Đăng bài mới</h3>

    <div v-if="!isLoggedIn" class="alert">
      ⚠️ Bạn cần <RouterLink to="/login">đăng nhập</RouterLink> để đăng bài.
    </div>

    <div v-else>
      <textarea v-model="content" placeholder="Bạn đang nghĩ gì thế?" rows="3"></textarea>
      <input type="text" v-model="nameProduct" placeholder="Tên sản phẩm"/><br/>
      <input type="text" v-model="location" placeholder="Nơi bán"/>
      <input type="text" v-model="price" placeholder="Giá bán"/>

      <select v-model="selectedCategory">
        <option value="">-- Chọn danh mục --</option>
        <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
      </select>

      <div class="upload-section">
        <label class="upload-btn">
          <i class="pi pi-image"></i> Chọn ảnh hoặc video
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            @change="handleFileChange"
            hidden
            ref="fileInput"
          />

        </label>

        <!-- Preview ảnh -->
        <div v-if="previews.length" class="preview-box">
          <div v-for="(src, index) in previews" :key="index" class="preview-item">
            <img :src="src" alt="preview" />
            <button @click="removeImage(index)">✖</button>
          </div>
        </div>

        <!-- Preview video -->
        <div v-if="videoPreview" class="preview-box">
          <video width="100%" controls :src="videoPreview" class="preview-item"></video>
        </div>
      </div>


      <button class="post-btn" @click="handleSubmit">Đăng bài</button>
      <p v-if="message" class="message">{{ message }}</p>
    </div>
  </div>
</template>


<style scoped>
.create-post {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  padding: 20px 28px;
  max-width: 600px;
  margin: 24px auto;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.create-post h3 {
  text-align: center;
  font-size: 20px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

/* Cảnh báo đăng nhập */
.alert {
  background: rgba(255, 230, 180, 0.3);
  border-left: 4px solid #f8b400;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  color: #555;
}
.alert a {
  color: #4ECDC4;
  text-decoration: none;
  font-weight: 600;
}
.alert a:hover {
  text-decoration: underline;
}

/* Textarea */
.create-post textarea {
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #ddd;
  font-size: 14px;
  resize: none;
  outline: none;
  transition: 0.25s;
}
.create-post textarea:focus {
  border-color: #4ECDC4;
  box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.15);
}

/* Input */
.create-post input {
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid #ddd;
  font-size: 14px;
  resize: none;
  outline: none;
  transition: 0.25s;
}
.create-post input:focus {
  border-color: #4ECDC4;
  box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.15);
}
/* Select danh mục */
.create-post select {
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: #fafafa;
  font-size: 14px;
  outline: none;
  transition: 0.25s;
}
.create-post select:focus {
  border-color: #4ECDC4;
  box-shadow: 0 0 0 2px rgba(78, 205, 196, 0.15);
}

/* Upload ảnh */
.upload-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: center;
}

.upload-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(78, 205, 196, 0.1);
  color: #4ECDC4;
  border: 1px dashed #4ECDC4;
  border-radius: 10px;
  padding: 10px 16px;
  cursor: pointer;
  transition: 0.25s;
  font-weight: 600;
}
.upload-btn:hover {
  background: rgba(78, 205, 196, 0.2);
}

.upload-btn i {
  font-size: 16px;
}

.preview-box {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 10px;
  width: 100%;
  padding: 10px;
  border-radius: 12px;
  background: #fafafa;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.preview-item {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  aspect-ratio: 1/1; /* Giữ tỉ lệ vuông cho ảnh */
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
}

.preview-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.25s;
}

.preview-item img:hover {
  transform: scale(1.05);
}

.preview-item button {
  position: absolute;
  top: 6px;
  right: 6px;

  width: 24px;
  height: 24px;
  border-radius: 50%;

  border: none;
  background: rgba(0, 0, 0, 0.65);
  color: #fff;

  font-size: 14px;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  transition: all 0.2s ease;
}

/* Nút đăng bài */
.post-btn {
    width: 120px;;
  background: #4ECDC4;
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 10px 0;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
}
.post-btn:hover {
  background: #3ab5ac;
  transform: scale(1.02);
}

/* Thông báo */
.message {
  text-align: center;
  font-weight: 600;
  padding: 8px;
  border-radius: 8px;
  font-size: 14px;
  color: #4ECDC4;
}


</style>
