<template>
  <NavBar />
  <div class="shop-container">
     <!-- Danh sách sản phẩm -->
    <div class="shop-header">
      <h2>Lựa chọn hôm nay</h2>
    </div>

    <!-- Bộ lọc -->
    <div class="filter-section">
      <div class="filter-header">
        <h2>Bộ lọc sản phẩm</h2>
        <button v-if="hasFilter" class="clear-filter" @click="clearFilters">Xóa tất cả</button>
      </div>

      <!-- Danh mục -->
      <div class="filter-group">
        <h3>Danh mục</h3>
        <div class="filter-items">
          <span
            v-for="(cat, index) in displayedCategories"
            :key="cat._id"
            :class="['filter-item', { active: selectedCategory === cat._id }]"
            @click="selectCategory(cat._id)"
          >
            {{ cat.name }}
          </span>
        </div>
        <button
          v-if="categories.length > 5"
          class="see-more"
          @click="showMoreCategories = !showMoreCategories"
        >
          {{ showMoreCategories ? 'Thu gọn' : 'Xem thêm' }}
        </button>
      </div>

      <!-- Giá -->
      <div class="filter-group">
        <h3>Giá</h3>
        <div class="filter-items">
          <span
            v-for="(range, index) in displayedPrices"
            :key="index"
            :class="['filter-item', { active: selectedPrice?.label === range.label }]"
            @click="selectPrice(range)"
          >
            {{ range.label }}
          </span>
        </div>
        <button
          v-if="priceRanges.length > 5"
          class="see-more"
          @click="showMorePrices = !showMorePrices"
        >
          {{ showMorePrices ? 'Thu gọn' : 'Xem thêm' }}
        </button>
      </div>

      <!-- Nơi bán -->
      <div class="filter-group">
        <h3>Nơi bán</h3>
        <div class="filter-items">
          <span
            v-for="(loc, index) in displayedLocations"
            :key="index"
            :class="['filter-item', { active: selectedLocation === loc }]"
            @click="selectLocation(loc)"
          >
            {{ loc }}
          </span>
        </div>
        <button
          v-if="locations.length > 5"
          class="see-more"
          @click="showMoreLocations = !showMoreLocations"
        >
          {{ showMoreLocations ? 'Thu gọn' : 'Xem thêm' }}
        </button>
      </div>
    </div>

    <div v-if="filteredProducts.length === 0" class="no-product">
      <p>Không có sản phẩm nào phù hợp.</p>
    </div>

    <div v-else class="product-grid">
      <div
        v-for="(product, index) in filteredProducts"
        :key="index"
        class="product-card"
        @click="handleDetailProduct(product._id)"
      >
        <div class="product-image">
          <img :src="backendUrl + product.images[0]" :alt="product.title" />
        </div>
        <div class="product-info">
          <div class="price">{{ product.price.toLocaleString() + ' VND' }}</div>
          <div class="title">{{ product.userId.name }}</div>
          <div class="location">{{ product.location }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavBar from '@/components/NavBar.vue';
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const backendUrl = 'http://localhost:8000';

// Dữ liệu
const products = ref([]);
const categories = ref([]);

// Trạng thái lọc
const selectedCategory = ref('');
const selectedPrice = ref(null);
const selectedLocation = ref('');

// Trạng thái hiển thị thêm / bớt
const showMoreCategories = ref(false);
const showMorePrices = ref(false);
const showMoreLocations = ref(false);

// Giá và địa điểm cố định
const priceRanges = ref([
  { label: 'Dưới 100k', min: 0, max: 100000 },
  { label: '100k - 300k', min: 100000, max: 300000 },
  { label: '300k - 500k', min: 300000, max: 500000 },
  { label: '500k - 1 triệu', min: 500000, max: 1000000 },
  { label: '1 triệu - 2 triệu', min: 1000000, max: 2000000 },
  { label: 'Trên 2 triệu', min: 2000000, max: Infinity },
]);

const locations = ref([
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Cần Thơ',
  'Hải Phòng',
  'Huế',
  'Nha Trang',
  'Biên Hòa',
  'Vũng Tàu',
  'Bắc Ninh',
  'Bình Dương',
  'Thanh Hóa',
  'Nghệ An',
  'Hà Nam',
  'Nam Định',
]);

// ===== Hiển thị giới hạn danh sách lọc =====
const displayedCategories = computed(() =>
  showMoreCategories.value ? categories.value : categories.value.slice(0, 5)
);
const displayedPrices = computed(() =>
  showMorePrices.value ? priceRanges.value : priceRanges.value.slice(0, 5)
);
const displayedLocations = computed(() =>
  showMoreLocations.value ? locations.value : locations.value.slice(0, 5)
);

// ===== Lọc sản phẩm =====
const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchCategory =
      !selectedCategory.value || p.categoryId === selectedCategory.value;
    const matchPrice =
      !selectedPrice.value ||
      (p.price >= selectedPrice.value.min && p.price <= selectedPrice.value.max);
    const matchLocation =
      !selectedLocation.value || p.location === selectedLocation.value;
    return matchCategory && matchPrice && matchLocation;
  });
});

const hasFilter = computed(() =>
  selectedCategory.value || selectedPrice.value || selectedLocation.value
);

// ===== Xử lý chọn lọc =====
function selectCategory(id) {
  selectedCategory.value = selectedCategory.value === id ? '' : id;
}
function selectPrice(range) {
  selectedPrice.value =
    selectedPrice.value?.label === range.label ? null : range;
}
function selectLocation(loc) {
  selectedLocation.value = selectedLocation.value === loc ? '' : loc;
}
function clearFilters() {
  selectedCategory.value = '';
  selectedPrice.value = null;
  selectedLocation.value = '';
}

// ===== Chuyển trang chi tiết =====
function handleDetailProduct(id) {
  window.location.href = `/product/detail/${id}`;
}

// ===== Lấy dữ liệu =====
onMounted(async () => {
  try {
    const [postRes, catRes] = await Promise.all([
      axios.get(`${backendUrl}/api/posts`),
      axios.get(`${backendUrl}/api/categories`),
    ]);

    // lọc các bài post hợp lệ
    products.value = postRes.data.filter(
      (x) =>
        x.userParentId === undefined &&
        x.image != '/uploads/posts/error.png'
    );
    categories.value = catRes.data;
  } catch (err) {
    console.log(err);
  }
});
</script>

<style scoped>
.shop-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
  font-family: 'Inter', sans-serif;
}

/* ===== Bộ lọc ===== */
.filter-section {
  margin-bottom: 30px;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.filter-header h2 {
  font-size: 20px;
  font-weight: 600;
}

.clear-filter {
  background: none;
  border: none;
  color: #4ECDC4;
  cursor: pointer;
  font-size: 14px;
}

.filter-group {
  margin-bottom: 18px;
}

.filter-group h3 {
  font-size: 17px;
  color: #333;
  margin-bottom: 8px;
  font-weight: 600;
}

.filter-items {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filter-item {
  background: #f4f4f4;
  color: #333;
  border-radius: 20px;
  padding: 6px 14px;
  font-size: 14px;
  cursor: pointer;
  transition: 0.2s;
}

.filter-item:hover {
  background: #4ECDC4;
  color: white;
}

.filter-item.active {
  background: #4ECDC4;
  color: white;
}

.see-more {
  margin-top: 8px;
  border: none;
  background: none;
  color: #4ECDC4;
  font-size: 14px;
  cursor: pointer;
}

/* ===== Danh sách sản phẩm ===== */
.shop-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.shop-header h2 {
  font-size: 22px;
  font-weight: 700;
  color: #333;
}

.no-product {
  text-align: center;
  color: #888;
  font-size: 15px;
  margin-top: 40px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 18px;
}

.product-card {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.product-image {
  width: 100%;
  height: 180px;
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-info {
  padding: 10px 12px 16px;
}

.price {
  font-weight: 700;
  color: #000;
  margin-bottom: 4px;
}

.title {
  font-size: 15px;
  color: #333;
  margin-bottom: 4px;
}

.location {
  font-size: 13px;
  color: #666;
}
</style>
