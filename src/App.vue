<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
      <div class="container">
        <a class="navbar-brand" href="#">J6Security Admin</a>
        <div class="d-flex">
          <RouterLink to="/categories" class="btn btn-outline-light me-2">Quản lý Loại Hàng</RouterLink>
          <RouterLink to="/products" class="btn btn-outline-light">Quản lý Sản Phẩm</RouterLink>
        </div>
      </div>
    </nav>

    <RouterView />
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>