<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { generateAllProducts } from './data/products'

const route = useRoute()
const router = useRouter()

// все товары
const allProducts = generateAllProducts()

// реактивные параметры из query
const page = ref(Number(route.query.page) || 1)
const search = ref(route.query.search || '')

// сколько товаров на странице
const perPage = 10

// фильтрация
const filteredProducts = computed(() => {
  return allProducts.filter(p =>
    p.title.toLowerCase().includes(search.value.toLowerCase())
  )
})

// количество страниц
const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / perPage)
)

// текущая страница
const paginatedProducts = computed(() => {
  const start = (page.value - 1) * perPage
  return filteredProducts.value.slice(start, start + perPage)
})

// следим за изменениями и обновляем URL
watch([page, search], () => {
  router.push({
    path: '/',
    query: { page: page.value, search: search.value },
  })
})
</script>


<template>
  <div class="container">
    <div class="content">
      <h1>Список товаров</h1>

      <!-- Фильтр -->
      <input v-model="search" placeholder="Поиск по названию" class="search" />

      <!-- Список -->
      <ul class="product-list">
        <li v-for="p in paginatedProducts" :key="p.id">
          {{ p.title }} — {{ p.price }} ₽
        </li>
      </ul>
    </div>

    <!-- Пагинация -->
    <div class="pagination">
      <button :disabled="page === 1" @click="page--">Назад</button>

      <button v-for="n in totalPages" :key="n" :class="{ active: n === page }" @click="page = n">
        {{ n }}
      </button>

      <button :disabled="page === totalPages" @click="page++">Вперёд</button>
    </div>
  </div>

</template>



<style>
body,
html {
  margin: 0;
  padding: 0;
  height: 100%;
}

.container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  padding: 20px;
  box-sizing: border-box;
}

.content {
  align-self: flex-start;
}

.search {
  margin-bottom: 10px;
  padding: 5px;
  font-size: 16px;
}

.product-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.product-list li {
  margin-bottom: 5px;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 5px;
  padding: 10px 0;
  border-top: 1px solid #ccc;
}

button {
  padding: 5px 10px;
  font-size: 14px;
  cursor: pointer;
}

button.active {
  font-weight: bold;
  color: red;
}

button:disabled {
  opacity: 0.5;
  cursor: default;
}
</style>