<template>
  <div class="container mt-4">
    <h2 class="mb-4">🛒 Quản lý Sản Phẩm</h2>
    
    <div class="card p-3 mb-4 bg-light">
      <form @submit.prevent="saveProduct">
        <div class="row">
          <div class="col-md-6 mb-3">
            <label>Tên Sản Phẩm:</label>
            <input type="text" class="form-control" v-model="productForm.name" required />
          </div>
          <div class="col-md-6 mb-3">
            <label>Giá (VNĐ):</label>
            <input type="number" class="form-control" v-model="productForm.price" required />
          </div>
          <div class="col-md-6 mb-3">
            <label>Ngày nhập:</label>
            <input type="date" class="form-control" v-model="productForm.date" required />
          </div>
          <div class="col-md-6 mb-3">
            <label>Loại Hàng:</label>
            <select class="form-select" v-model="productForm.category.id" required>
              <option value="" disabled>-- Chọn loại hàng --</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>
        </div>
        <button type="submit" class="btn btn-primary">{{ isEdit ? 'Cập nhật' : 'Thêm Sản Phẩm' }}</button>
        <button type="button" class="btn btn-secondary ms-2" @click="resetForm" v-if="isEdit">Hủy</button>
      </form>
    </div>

    <table class="table table-bordered table-striped">
      <thead class="table-dark">
        <tr>
          <th>ID</th>
          <th>Tên SP</th>
          <th>Giá</th>
          <th>Ngày nhập</th>
          <th>Loại Hàng</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pro in products" :key="pro.id">
          <td>{{ pro.id }}</td>
          <td>{{ pro.name }}</td>
          <td>{{ pro.price }}</td>
          <td>{{ pro.date }}</td>
          <td>{{ pro.category ? pro.category.name : 'N/A' }}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" @click="editProduct(pro)">Sửa</button>
            <button class="btn btn-sm btn-danger" @click="deleteProduct(pro.id)">Xóa</button>
          </td>
        </tr>
        <tr v-if="products.length === 0">
          <td colspan="6" class="text-center">Chưa có dữ liệu</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';

const products = ref([]);
const categories = ref([]); // Cần danh sách này cho thẻ <select>
const productForm = ref({ id: null, name: '', price: 0, date: '', category: { id: '' } });
const isEdit = ref(false);

const fetchData = async () => {
  try {
    // Tải song song cả 2 API cho nhanh
    const [proRes, catRes] = await Promise.all([
      api.get('/products'),
      api.get('/categories')
    ]);
    products.value = proRes.data;
    categories.value = catRes.data;
  } catch (error) {
    console.error("Lỗi khi tải dữ liệu", error);
  }
};

const saveProduct = async () => {
  try {
    if (isEdit.value) {
      await api.put(`/products/${productForm.value.id}`, productForm.value);
    } else {
      await api.post('/products', productForm.value);
    }
    resetForm();
    fetchData(); // Tải lại bảng sau khi lưu
  } catch (error) {
    console.error("Lỗi khi lưu sản phẩm", error);
    alert("Có lỗi xảy ra khi lưu!");
  }
};

const deleteProduct = async (id) => {
  if (confirm('Xóa sản phẩm này?')) {
    try {
      await api.delete(`/products/${id}`);
      fetchData();
    } catch (error) {
      console.error("Lỗi khi xóa", error);
    }
  }
};

const editProduct = (pro) => {
  // Lấy dữ liệu sản phẩm gán vào form, đảm bảo object category không bị null
  productForm.value = { ...pro, category: { id: pro.category?.id || '' } };
  isEdit.value = true;
};

const resetForm = () => {
  productForm.value = { id: null, name: '', price: 0, date: '', category: { id: '' } };
  isEdit.value = false;
};

onMounted(() => {
  fetchData();
});
</script>