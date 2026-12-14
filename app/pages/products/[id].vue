<script setup lang="ts">
interface Review {
  _id?: string
  author: string
  text: string
}

interface ApiProduct {
  _id: string
  name: string
  price: number
  imageUrl?: string
  reviews?: Review[]
}

const route = useRoute()
const config = useRuntimeConfig()
const author = ref('')
const text = ref('')
const sending = ref(false)
const formError = ref('')

function readId() {
  const raw = route.params.id
  return String(Array.isArray(raw) ? raw[0] : raw)
}

const { data, error } = await useAsyncData(
  () => `shop-product-${readId()}`,
  () => $fetch<ApiProduct>(`${config.public.productsApi}/${readId()}`)
)

const { data: catalog } = await useAsyncData('shop-catalog-links', () =>
  $fetch<ApiProduct[]>(config.public.productsApi)
)

if (error.value || !data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Товар не найден',
    fatal: true
  })
}

const product = computed(() => data.value as ApiProduct)
const otherProducts = computed(() =>
  (catalog.value || []).filter((item) => item._id !== product.value._id)
)
const { addToCart } = useCart()

const view = computed(() => ({
  id: product.value._id,
  title: product.value.name,
  description: product.value.name,
  details: product.value.name,
  price: product.value.price,
  stock: 12,
  rating: 5,
  reviews: product.value.reviews?.length || 0,
  image: product.value.imageUrl || '/assets/product-preview.svg',
  features: [] as string[]
}))

async function submitReview() {
  formError.value = ''
  if (!text.value) {
    formError.value = 'Введите текст отзыва'
    return
  }

  sending.value = true
  try {
    await $fetch(`${config.public.productsApi}/${readId()}/reviews`, {
      method: 'POST',
      body: {
        author: author.value,
        text: text.value
      }
    })
    window.location.reload()
  } catch (error) {
    formError.value = error?.data?.message || 'Не удалось сохранить отзыв'
    sending.value = false
  }
}

useSeoMeta({
  title: () => `${product.value.name} — solara`,
  description: () => product.value.name
})
</script>

<template>
  <div class="product-page">
    <NuxtLink to="/products" class="back">← В каталог</NuxtLink>
    <ProductDetails :product="view" @add-to-cart="addToCart" />

    <section class="reviews" aria-label="Отзывы о товаре">
      <h2>Отзывы</h2>

      <p v-if="!product.reviews?.length" class="empty">Отзывов пока нет</p>
      <article v-for="review in product.reviews" :key="review._id" class="review">
        <p class="author">{{ review.author }}</p>
        <p class="review-text">{{ review.text }}</p>
      </article>

      <form class="form" @submit.prevent="submitReview">
        <label class="field">
          Имя
          <input v-model="author" type="text" placeholder="Иван" />
        </label>
        <label class="field">
          Отзыв о товаре
          <textarea v-model="text" rows="4" placeholder="Ваш отзыв"></textarea>
        </label>
        <p v-if="formError" class="error">{{ formError }}</p>
        <button type="submit" :disabled="sending">Отправить</button>
      </form>
    </section>

    <nav v-if="otherProducts.length" class="others" aria-label="Другие товары">
      <h2>Другие товары</h2>
      <ul>
        <li v-for="item in otherProducts" :key="item._id">
          <NuxtLink :to="`/products/${item._id}`">{{ item.name }} — ${{ item.price }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.back {
  display: inline-block;
  margin: 0 0 20px;
  color: #635bff;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

.reviews {
  margin-top: 28px;
  padding: 20px;
  border-radius: 16px;
  background: #ffffff;
}

.reviews h2,
.others h2 {
  margin: 0 0 16px;
  font-size: 22px;
}

.empty {
  margin: 0 0 16px;
  color: #3e4452;
}

.review {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e6e8ee;
}

.author {
  margin: 0 0 6px;
  font-weight: 700;
}

.review-text {
  color: #15161a;
}

.form {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}

.field {
  display: grid;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}

.field input,
.field textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e2e5eb;
  border-radius: 10px;
  font: inherit;
  font-weight: 400;
}

.form button {
  justify-self: start;
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #635bff;
  color: #ffffff;
  font-weight: 600;
}

.error {
  margin: 0;
  color: #d14343;
}

.others {
  margin-top: 28px;
}

.others ul {
  margin: 0;
  padding-left: 18px;
}

.others a {
  color: #3d35c4;
}
</style>
