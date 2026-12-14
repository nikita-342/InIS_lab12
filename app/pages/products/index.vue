<script setup lang="ts">
import { getProducts, type Product } from '~~/shared/utils/products'

interface ApiProduct {
  _id?: string
  name: string
  price: number
  imageUrl?: string
  reviews?: { text: string }[]
}

const config = useRuntimeConfig()
const products = ref<Product[]>([])
const loaded = ref(false)
const fromApi = ref(false)
const { addToCart } = useCart()

function mapApiProduct(product: ApiProduct, index: number): Product {
  return {
    id: product._id || index + 1,
    title: product.name,
    description: product.name,
    details: product.name,
    price: product.price,
    stock: 12,
    rating: 5,
    reviews: product.reviews?.length || 0,
    image: product.imageUrl || '/assets/product-preview.svg',
    features: []
  }
}

onMounted(async () => {
  try {
    const list = await $fetch<ApiProduct[]>(config.public.productsApi)

    if (Array.isArray(list) && list.length > 0) {
      products.value = list.map(mapApiProduct)
      fromApi.value = true
    } else {
      products.value = getProducts()
    }
  } catch {
    products.value = getProducts()
  } finally {
    loaded.value = true
  }
})

useSeoMeta({
  title: 'Каталог — solara',
  description: 'Каталог цифровых товаров. Список запрашивается у API и в тесте подменяется.'
})
</script>

<template>
  <div>
    <p v-if="!loaded" class="render-note">Загрузка каталога</p>
    <p v-else-if="fromApi" class="render-note">Каталог получен из API</p>
    <p v-else class="render-note">API недоступен, показан локальный каталог</p>
    <ProductList v-if="loaded" :products="products" @add-to-cart="addToCart" />
  </div>
</template>
