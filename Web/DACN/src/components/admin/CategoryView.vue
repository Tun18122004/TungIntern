<template>
  <div class="category-container">

    <!-- Form thêm / sửa -->
    <form @submit.prevent="handleSubmit" class="category-form">
      <input
        v-model="categoryName"
        type="text"
        placeholder="Nhập tên danh mục..."
        required
      />
      <button type="submit">{{ isEditing ? "Cập nhật" : "Thêm" }}</button>
      <button v-if="isEditing" type="button" class="cancel" @click="cancelEdit">
        Hủy
      </button>
    </form>

    <!-- Bảng danh mục -->
    <table class="category-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Tên danh mục</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(cat, index) in categories" :key="cat._id">
          <td>{{ index + 1 }}</td>
          <td>{{ cat.name }}</td>
          <td>
            <button class="edit" @click="editCategory(cat)">Sửa</button>
            <button class="delete" @click="deleteCategory(cat._id)">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const categories = ref([]);
const categoryName = ref("");
const isEditing = ref(false);
const editingId = ref(null);

const API_URL = "http://localhost:8000/api/categories";

// 🔹 Lấy danh sách danh mục
const fetchCategories = async () => {
  try {
    const res = await axios.get(API_URL);
    categories.value = res.data;
  } catch (err) {
    console.error("Lỗi khi lấy danh mục:", err);
  }
};

// 🔹 Thêm hoặc cập nhật danh mục
const handleSubmit = async () => {
  try {
    if (isEditing.value) {
      await axios.put(`${API_URL}/${editingId.value}`, { name: categoryName.value });
      alert("Cập nhật danh mục thành công!");
    } else {
      await axios.post(API_URL, { name: categoryName.value });
      alert("Thêm danh mục thành công!");
    }
    categoryName.value = "";
    isEditing.value = false;
    editingId.value = null;
    fetchCategories();
  } catch (err) {
    console.error("Lỗi khi lưu danh mục:", err);
  }
};

// 🔹 Xóa danh mục
const deleteCategory = async (id) => {
  if (confirm("Bạn có chắc muốn xóa danh mục này?")) {
    try {
      await axios.delete(`${API_URL}/${id}`);
      alert("Xóa danh mục thành công!");
      fetchCategories();
    } catch (err) {
      console.error("Lỗi khi xóa danh mục:", err);
    }
  }
};

// 🔹 Sửa danh mục
const editCategory = (cat) => {
  categoryName.value = cat.name;
  isEditing.value = true;
  editingId.value = cat._id;
};

// 🔹 Hủy chỉnh sửa
const cancelEdit = () => {
  categoryName.value = "";
  isEditing.value = false;
  editingId.value = null;
};

onMounted(fetchCategories);
</script>

<style scoped>
.category-container {
  max-width: 800px;
  margin: 40px auto;
  background: #ffffff;
  padding: 25px 30px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(78, 205, 196, 0.15);
  border-left: 6px solid #4ecdc4;
}

.category-container h2 {
  text-align: center;
  color: #333;
  margin-bottom: 20px;
}

.category-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.category-form input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: border 0.2s;
}

.category-form input:focus {
  border-color: #4ecdc4;
}

.category-form button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  color: white;
  background-color: #4ecdc4;
  cursor: pointer;
  transition: 0.3s;
}

.category-form button:hover {
  background-color: #3abcb3;
}

.category-form .cancel {
  background-color: #999;
}

.category-form .cancel:hover {
  background-color: #777;
}

.category-table {
  width: 100%;
  border-collapse: collapse;
  text-align: center;
}

.category-table th {
  background-color: #4ecdc4;
  color: white;
  padding: 10px;
}

.category-table td {
  padding: 10px;
  border-bottom: 1px solid #ddd;
}

.category-table button {
  border: none;
  border-radius: 6px;
  padding: 6px 12px;
  cursor: pointer;
  margin: 0 4px;
}

.category-table .edit {
  background-color: #4ecdc4;
  color: white;
}

.category-table .delete {
  background-color: #f87171;
  color: white;
}

.category-table .delete:hover {
  background-color: #ef4444;
}
</style>
