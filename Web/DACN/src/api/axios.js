// src/api/axios.js
import axios from 'axios';
import router from '@/routes';

// Tạo instance axios
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 10000,
});

// Thêm token vào header nếu có
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Kiểm tra phản hồi từ server
api.interceptors.response.use(
  (response) => {
    // Nếu user bị khóa (active = false)
    if (response.data?.user && response.data.user.active === true) {
      handleLockedAccount();
    }
    return response;
  },
  (error) => {
    if (
      error.response &&
      (error.response.status === 403 ||
        error.response.data?.message === 'Account locked')
    ) {
      handleLockedAccount();
    }
    return Promise.reject(error);
  }
);
// Hàm xử lý khi tài khoản bị khóa
function handleLockedAccount() {
  localStorage.clear();
  router.push('/');
  alert('Tài khoản của bạn đã bị khóa. Vui lòng liên hệ quản trị viên.');
}

export default api;
