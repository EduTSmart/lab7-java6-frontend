<template>
  <div class="container mt-4">
    <h2 class="mb-4">📦 Quản lý Loại Hàng</h2>
    
    <div class="card p-3 mb-4">
      <form @submit.prevent="saveCategory">
        <div class="mb-3">
          <label class="form-label">Tên Loại Hàng:</label>
          <input type="text" class="form-control" v-model="categoryForm.name" required />
        </div>
        <button type="submit" class="btn btn-success">
          {{ isEdit ? 'Cập nhật' : 'Thêm mới' }}
        </button>
        <button type="button" class="btn btn-secondary ms-2" @click="resetForm" v-if="isEdit">Hủy</button>
      </form>
    </div>

    <table class="table table-bordered table-hover">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Tên Loại Hàng</th>
          <th width="150">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="cat in categories" :key="cat.id">
          <td>{{ cat.id }}</td>
          <td>{{ cat.name }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editCategory(cat)">Sửa</button>
            <button class="btn btn-sm btn-danger" @click="deleteCategory(cat.id)">Xóa</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const categories = ref([]);
const categoryForm = ref({ id: null, name: '' });
const isEdit = ref(false);

const fetchCategories = async () => {
  try {
    const res = await api.get('/categories');
    categories.value = res.data;
  } catch (error) {
    console.error("Lỗi tải dữ liệu", error);
  }
};

const saveCategory = async () => {
  if (isEdit.value) {
    await api.put(`/categories/${categoryForm.value.id}`, categoryForm.value);
  } else {
    await api.post('/categories', categoryForm.value);
  }
  resetForm();
  fetchCategories();
};

const deleteCategory = async (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa?')) {
    await api.delete(`/categories/${id}`);
    fetchCategories();
  }
};

const editCategory = (cat) => {
  categoryForm.value = { ...cat };
  isEdit.value = true;
};

const resetForm = () => {
  categoryForm.value = { id: null, name: '' };
  isEdit.value = false;
};

onMounted(() => {
  fetchCategories();
});
</script>