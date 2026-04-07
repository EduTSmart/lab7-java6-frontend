<template>
  <div class="container mt-4">
    <h2>Quản lý Loại Hàng</h2>
    
    <table class="table table-bordered table-hover mt-3">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Tên Loại Hàng</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in categories" :key="category.id">
          <td>{{ category.id }}</td>
          <td>{{ category.name }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2">Sửa</button>
            <button class="btn btn-sm btn-danger">Xóa</button>
          </td>
        </tr>
        <tr v-if="categories.length === 0">
          <td colspan="3" class="text-center">Chưa có dữ liệu</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api'; // Import file cấu hình Axios

// Biến lưu trữ danh sách category, mặc định là mảng rỗng
const categories = ref([]);

// Hàm gọi API lấy dữ liệu
const fetchCategories = async () => {
  try {
    const response = await api.get('/categories');
    categories.value = response.data; // Gán dữ liệu từ backend vào biến
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu:", error);
    alert("Không thể kết nối đến Backend!");
  }
};

// Vòng đời onMounted: Chạy hàm fetchCategories ngay khi component được tải lên
onMounted(() => {
  fetchCategories();
});
</script>
