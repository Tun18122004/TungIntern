<template>
  <NavBar/>
  <div class="edit-container">
    <h2>Chỉnh sửa bài viết</h2>

    <!-- Nội dung bài viết -->
    <div class="form-group">
      <label>Mô tả</label>
      <textarea v-model="description" class="input"></textarea>
    </div>

    <div class="form-group">
      <label>Tên sản phẩm</label>
      <input type="text" v-model="nameProduct" class="input" />
    </div>

    <div class="form-group">
      <label>Giá</label>
      <input type="number" v-model="price" class="input" />
    </div>

    <div class="form-group">
      <label>Địa điểm</label>
      <input type="text" v-model="location" class="input" />
    </div>

    <!-- Ảnh cũ -->
    <div class="form-group">
      <label>Ảnh cũ</label>
      <div class="old-images">
        <div
          v-for="img in oldImages"
          :key="img"
          class="image-box"
        >
          <img :src="backendUrl + img" />
          <button @click="removeOldImage(img)" class="remove-btn">X</button>
        </div>
      </div>
    </div>

    <!-- Upload ảnh mới -->
    <div class="form-group">
      <label>Thêm ảnh mới</label>
      <input type="file" multiple @change="handleFileSelect" />
      <div class="preview-images">
        <img
          v-for="src in previewImages"
          :key="src"
          :src="src"
          class="preview"
        />
      </div>
    </div>

    <div class="btn-group">
      <button @click="handleUpdate" class="btn-save">Lưu thay đổi</button>
      <button @click="$router.back()" class="btn-cancel">Hủy</button>
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import NavBar from "@/components/NavBar.vue";

const route = useRoute();
const router = useRouter();

const backendUrl = "http://localhost:8000"; // đổi nếu cần

const description = ref("");
const nameProduct = ref("");
const price = ref(0);
const location = ref("");

// Ảnh cũ
const oldImages = ref([]);
const removedImages = ref([]);

// Ảnh mới
const newFiles = ref([]);
const previewImages = ref([]);

// Lấy dữ liệu bài viết
onMounted(async () => {
  const id = route.params.id;
  const res = await axios.get(`http://localhost:8000/api/posts/${id}`);

  const p = res.data;

  description.value = p.description;
  nameProduct.value = p.nameProduct;
  price.value = p.price;
  location.value = p.location;
  oldImages.value = p.images || [];
});

// Xoá ảnh cũ
const removeOldImage = (img) => {
  removedImages.value.push(img);
  oldImages.value = oldImages.value.filter((i) => i !== img);
};

// Lấy ảnh mới
const handleFileSelect = (e) => {
  const files = Array.from(e.target.files);
  newFiles.value = files;

  // Create preview
  previewImages.value = files.map((f) => URL.createObjectURL(f));
};

// Submit update
const handleUpdate = async () => {
  const id = route.params.id;

  const formData = new FormData();
  formData.append("content", description.value);
  formData.append("nameProduct", nameProduct.value);
  formData.append("price", price.value);
  formData.append("location", location.value);
  formData.append("removeImages", JSON.stringify(removedImages.value));

  newFiles.value.forEach((f) => {
    formData.append("images", f);
  });

  await axios.put(`http://localhost:8000/api/posts/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  alert("Cập nhật thành công!");
  router.push("/");
};
</script>


<style scoped>
.edit-container {
  max-width: 600px;
  margin: 40px auto;
  background: #fff;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 18px rgba(0,0,0,0.1);
}

h2 {
  color: #4ECDC4;
  text-align: center;
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 16px;
}

label {
  font-weight: bold;
  color: #333;
}

.input {
  width: 100%;
  padding: 10px;
  margin-top: 6px;
  border-radius: 10px;
  border: 1px solid #ccc;
  transition: 0.2s;
}

.input:focus {
  border-color: #4ECDC4;
}

/* Ảnh cũ */
.old-images {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.image-box {
  position: relative;
}

.image-box img {
  width: 110px;
  height: 110px;
  border-radius: 10px;
  object-fit: cover;
  border: 2px solid #4ECDC4;
}

.remove-btn {
  position: absolute;
  top: -6px;
  right: -6px;
  background: red;
  color: white;
  font-size: 12px;
  border: none;
  border-radius: 50%;
  width: 22px;
  height: 22px;
  cursor: pointer;
}

/* preview ảnh mới */
.preview-images {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.preview {
  width: 110px;
  height: 110px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px dashed #4ECDC4;
}

/* Buttons */
.btn-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-save {
  flex: 1;
  background: #4ECDC4;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.btn-save:hover {
  background: #3bc2b8;
}

.btn-cancel {
  flex: 1;
  background: #eee;
  padding: 12px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
}
</style>

