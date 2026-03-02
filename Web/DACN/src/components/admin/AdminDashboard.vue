<template>
  <div class="dashboard-container">
    <h2>📊 Thống kê theo thời gian</h2>

    <div class="filter-section">
      <div>
        <label>Từ ngày:</label>
        <input type="date" v-model="startDate" />
      </div>
      <div>
        <label>Đến ngày:</label>
        <input type="date" v-model="endDate" />
      </div>
      <button @click="fetchStatistics">Xem thống kê</button>
    </div>

    <div class="card-section">
      <div class="card" v-for="(item, index) in stats" :key="index">
        <h3>{{ item.title }}</h3>
        <p>{{ item.number }}</p>
      </div>
    </div>

    <div class="charts-row">
      <div class="chart-box">
        <canvas id="barChart"></canvas>
      </div>
      <div class="chart-box">
        <canvas id="pieChart"></canvas>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { Chart, registerables } from "chart.js";
Chart.register(...registerables);

const startDate = ref("");
const endDate = ref("");

const stats = ref([
  { title: "Bài viết", number: 0 },
  { title: "Người dùng", number: 0 },
  { title: "Báo cáo", number: 0 },
]);

let barChart = null;
let pieChart = null;

// vẽ lại biểu đồ mỗi khi có dữ liệu mới
const renderCharts = () => {
  const labels = stats.value.map((s) => s.title);
  const data = stats.value.map((s) => s.number);

  if (barChart) barChart.destroy();
  if (pieChart) pieChart.destroy();

  const barCtx = document.getElementById("barChart").getContext("2d");
  const pieCtx = document.getElementById("pieChart").getContext("2d");

  const gradient = barCtx.createLinearGradient(0, 0, 0, 400);
  gradient.addColorStop(0, "#4ECDC4");
  gradient.addColorStop(1, "#3BB3AA");

  barChart = new Chart(barCtx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Số lượng",
          data,
          backgroundColor: gradient,
          borderRadius: 10,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        title: { display: true, text: "Biểu đồ tổng hợp" },
      },
      scales: {
        y: { beginAtZero: true },
      },
    },
  });

  pieChart = new Chart(pieCtx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: ["#4ECDC4", "#FF6B6B", "#FFD93D"],
        },
      ],
    },
    options: {
      responsive: true,
      cutout: "70%",
      plugins: { legend: { position: "bottom" } },
    },
  });
};

// gọi API
const fetchStatistics = async () => {
  try {
    const params = {};
    if (startDate.value) params.start = startDate.value;
    if (endDate.value) params.end = endDate.value;

    const [postRes, userRes, reportRes] = await Promise.all([
      axios.get("http://localhost:8000/api/statistics/posts", { params }),
      axios.get("http://localhost:8000/api/statistics/users", { params }),
      axios.get("http://localhost:8000/api/statistics/reports", { params }),
    ]);

    stats.value[0].number = postRes.data.count;
    stats.value[1].number = userRes.data.count;
    stats.value[2].number = reportRes.data.count;

    renderCharts();
  } catch (err) {
    console.error("Lỗi lấy thống kê:", err);
  }
};

// tự động hiển thị tất cả khi vừa vào trang
onMounted(() => {
  fetchStatistics();
});
</script>

<style scoped>
.dashboard-container {
  padding: 30px;
  background: #f5f7fa;
  min-height: 100vh;
}

.filter-section {
  display: flex;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 25px;
}

.filter-section input {
  padding: 6px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

button {
  background: #4ECDC4;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 16px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.25s;
}

button:hover {
  background: #3BB3AA;
  transform: scale(1.05);
}

.card-section {
  display: flex;
  gap: 20px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.card {
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
  flex: 1;
  min-width: 250px;
}

.card h3 {
  color: #4ECDC4;
  font-weight: 600;
}

.card p {
  font-size: 1.5rem;
  font-weight: 700;
}

.charts-row {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.chart-box {
  flex: 1;
  min-width: 300px;
  background: #fff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}
</style>
