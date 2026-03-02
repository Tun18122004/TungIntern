<template>
  <div class="report-manager">

    <!-- Thanh tìm kiếm -->
    <div class="toolbar">
      <input v-model="searchTerm" placeholder="Tìm kiếm lý do hoặc người báo cáo..." />
      <button @click="fetchReports">Làm mới</button>
    </div>

    <!-- Bảng danh sách báo cáo -->
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Người báo cáo</th>
          <th>Người bị báo cáo</th>
          <th>Lý do</th>
          <th>Ảnh</th>
          <th>Ngày tạo</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(report, index) in filteredReports" :key="report._id">
          <td>{{ index + 1 }}</td>
          <td>{{ report.userId?.name || 'Ẩn danh' }}</td>
          <td>{{ report.userReport?.name || 'Không rõ' }}</td>
          <td>{{ report.content }}</td>
          <td>
            <img :src="backUrl + report.images[0]" alt="report" class="report-image" />
          </td>
          <td>{{ formatDate(report.createdAt) }}</td>
          <td>
            <button class="btn-view" @click="viewReport(report)">Xem</button>
            <button class="btn-delete" @click="reportPost(report.postId, report._id)" :disabled="report.approve">{{ report.approve ? 'Đã duyệt':'Duyệt' }}</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal xem chi tiết -->
    <div v-if="selectedReport" class="modal-overlay" @click.self="selectedReport = null">
      <div class="modal">
        <h3>Chi tiết báo cáo</h3>
        <p><strong>Nội dung:</strong> {{ selectedReport.description }}</p>
        <p><strong>Lý do:</strong> {{ selectedReport.content }}</p>
        <p><strong>Bài viết:</strong> {{ selectedReport.postId }}</p>
        <p><strong>Người báo cáo:</strong> {{ selectedReport.userId?.name || 'Ẩn danh' }}</p>
        <p><strong>Người bị báo cáo:</strong> {{ selectedReport.userReport?.name || 'Không rõ' }}</p>
        <img :src="backUrl + selectedReport.image" alt="report image" />
        <button @click="selectedReport = null">Đóng</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const reports = ref([])
const selectedReport = ref(null)
const searchTerm = ref('')
const backUrl = 'http://localhost:8000' // Nếu backend có /uploads

// Lấy danh sách báo cáo
const fetchReports = async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/report')
    reports.value = res.data
  } catch (err) {
    console.error('Lỗi khi tải báo cáo:', err)
  }
}

// Duyệt báo cáo
const reportPost = async (id, reportid) => {
  try {
    await axios.patch(`http://localhost:8000/api/posts/report/${id}`);
    await axios.patch(`http://localhost:8000/api/report/post/${reportid}`);
    alert('Đã duyệt báo cáo!')
  } catch (err) {
    console.error('Lỗi khi xóa báo cáo:', err)
  }
}

// Xem chi tiết
const viewReport = (report) => {
  selectedReport.value = report
}

// Lọc báo cáo theo tìm kiếm
const filteredReports = computed(() => {
  return reports.value.filter((r) =>
    r.description.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
    r.userId?.name?.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})

// Định dạng ngày
const formatDate = (date) => {
  return new Date(date).toLocaleString('vi-VN')
}

onMounted(fetchReports)
</script>

<style scoped>
.report-manager {
  padding: 30px;
  font-family: "Segoe UI", sans-serif;
  background: #f8fafa;
  color: #333;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.toolbar input {
  flex: 1;
  margin-right: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.toolbar button {
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.toolbar button:hover {
  background-color: #45bcb3;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 3px 8px rgba(0,0,0,0.05);
}

th {
  background: #4ECDC4;
  color: white;
  text-align: left;
  padding: 12px;
}

td {
  padding: 12px;
  border-bottom: 1px solid #eee;
}

tr:hover {
  background: #f4fdfa;
}

.report-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #ddd;
}

.btn-view {
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 6px 12px;
  margin-right: 6px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.btn-delete {
  background-color: #ff6b6b;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.btn-view:hover {
  background-color: #45bcb3;
}

.btn-delete:hover {
  background-color: #e65b5b;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 25px;
  border-radius: 10px;
  width: 450px;
  max-width: 90%;
  text-align: left;
}

.modal img {
  width: 100%;
  border-radius: 8px;
  margin-top: 10px;
}

.modal button {
  background-color: #4ECDC4;
  color: white;
  border: none;
  padding: 8px 16px;
  margin-top: 10px;
  border-radius: 8px;
  cursor: pointer;
  float: right;
}
</style>
