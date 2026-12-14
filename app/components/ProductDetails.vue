<script setup lang="ts">
import type { Product } from '~~/shared/utils/products'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  addToCart: [product: { id: number; title: string; price: number; image: string; quantity: number }]
}>()

const starIcon = '/assets/star.svg'
const quantity = ref(1)
const minQuantity = 1

const maxQuantity = computed(() => Math.min(99, Math.max(props.product.stock, 0)))
const inStock = computed(() => props.product.stock > 0)
const formattedRating = computed(() => Number(props.product.rating).toFixed(1))

watch(
  () => props.product.id,
  () => {
    quantity.value = props.product.stock > 0 ? 1 : 0
  }
)

function normalize(value: number) {
  if (!inStock.value) {
    return 0
  }

  if (!Number.isFinite(value)) {
    return minQuantity
  }

  return Math.min(maxQuantity.value, Math.max(minQuantity, Math.trunc(value)))
}

function decrease() {
  quantity.value = normalize(quantity.value - 1)
}

function increase() {
  quantity.value = normalize(quantity.value + 1)
}

function fixQuantity() {
  quantity.value = normalize(quantity.value)
}

function addToCart() {
  const nextQuantity = normalize(quantity.value)
  quantity.value = nextQuantity

  if (nextQuantity < 1) {
    return
  }

  emit('addToCart', {
    id: props.product.id,
    title: props.product.title,
    price: props.product.price,
    image: props.product.image,
    quantity: nextQuantity
  })
}
</script>

<template>
  <article class="product">
    <div class="layout">
      <div class="image-wrap">
        <img :src="product.image" :alt="product.title" class="image" />
      </div>

      <div class="content">
        <h1>{{ product.title }}</h1>
        <p class="description">{{ product.description }}</p>
        <p class="details">{{ product.details }}</p>

        <ul class="features">
          <li v-for="feature in product.features" :key="feature">{{ feature }}</li>
        </ul>

        <div class="rating">
          <span class="stars" aria-hidden="true">
            <img v-for="star in 5" :key="star" :src="starIcon" alt="" class="star" />
          </span>
          <span class="rating-value">{{ formattedRating }}</span>
          <span class="reviews">({{ product.reviews }})</span>
        </div>

        <p class="price">${{ product.price }}</p>
        <p class="stock" :class="{ out: !inStock }">
          {{ inStock ? `В наличии: ${product.stock}` : 'Нет в наличии' }}
        </p>

        <div class="actions">
          <div class="selector" aria-label="Количество товара">
            <button
              class="control"
              type="button"
              aria-label="Уменьшить количество"
              :disabled="!inStock || quantity <= minQuantity"
              @click="decrease"
            >
              −
            </button>
            <input
              v-model.number="quantity"
              class="qty-input"
              type="number"
              :min="minQuantity"
              :max="maxQuantity"
              :disabled="!inStock"
              aria-label="Количество"
              @change="fixQuantity"
            />
            <button
              class="control"
              type="button"
              aria-label="Увеличить количество"
              :disabled="!inStock || quantity >= maxQuantity"
              @click="increase"
            >
              +
            </button>
          </div>

          <button class="add-button" type="button" :disabled="!inStock" @click="addToCart">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.product {
  padding: 28px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(28, 28, 45, 0.08);
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(280px, 0.85fr);
  gap: 36px;
  align-items: start;
}

.image-wrap {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 16px;
  background: #efefee;
}

.image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h1 {
  margin: 0 0 8px;
  font-size: 36px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.description,
.details {
  margin: 0 0 16px;
  color: #5c6070;
  font-size: 15px;
  line-height: 1.6;
}

.features {
  margin: 0 0 20px;
  padding-left: 18px;
  color: #3c404b;
  font-size: 14px;
  line-height: 1.6;
}

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.stars {
  display: inline-flex;
  gap: 2px;
}

.star {
  display: block;
  width: 16px;
  height: 16px;
}

.rating-value {
  font-size: 14px;
  font-weight: 600;
}

.reviews {
  color: #3e4452;
  font-size: 14px;
}

.price {
  margin: 0 0 8px;
  font-size: 36px;
  font-weight: 700;
  line-height: 1;
}

.stock {
  margin: 0 0 20px;
  color: #0b6a36;
  font-size: 14px;
  font-weight: 600;
}

.stock.out {
  color: #d14343;
}

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 120px;
  height: 44px;
  padding: 0 12px;
  border: 1px solid #e2e5eb;
  border-radius: 10px;
  background: #ffffff;
}

.control {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 32px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #1a1b1f;
  font-size: 20px;
  line-height: 1;
}

.control:disabled {
  color: #c0c3ca;
}

.qty-input {
  width: 36px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #1a1b1f;
  font-size: 15px;
  font-weight: 600;
  text-align: center;
  -moz-appearance: textfield;
  appearance: textfield;
}

.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  margin: 0;
  -webkit-appearance: none;
}

.add-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 140px;
  height: 44px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: #635bff;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
}

.add-button:hover:not(:disabled) {
  background: #5146f5;
}

.add-button:disabled {
  background: #c5c3e6;
}

@media (max-width: 800px) {
  .product {
    padding: 18px;
  }

  .layout {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  h1,
  .price {
    font-size: 28px;
  }

  .actions {
    flex-wrap: wrap;
  }
}
</style>
