<script>
export default {
  name: 'ProductCard',
  props: {
    id: {
      type: [Number, String],
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    stock: {
      type: Number,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    reviews: {
      type: Number,
      required: true
    },
    image: {
      type: String,
      required: true
    }
  },
  emits: ['add-to-cart'],
  data() {
    return {
      starIcon: '/assets/star.svg',
      quantity: 1
    }
  },
  computed: {
    formattedRating() {
      return Number(this.rating).toFixed(1)
    },
    maxQuantity() {
      return Math.min(99, Math.max(this.stock, 0))
    },
    inStock() {
      return this.stock > 0
    }
  },
  methods: {
    addToCart() {
      const quantity = Math.max(1, Math.trunc(Number(this.quantity)) || 1)
      this.quantity = quantity

      if (!this.inStock) {
        return
      }

      this.$emit('add-to-cart', {
        id: this.id,
        title: this.title,
        price: this.price,
        image: this.image,
        quantity
      })
    }
  }
}
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/products/${id}`" class="image-wrap">
      <img :src="image" :alt="title" class="image" />
    </NuxtLink>

    <div class="content">
      <h2 class="title">
        <NuxtLink :to="`/products/${id}`">{{ title }}</NuxtLink>
      </h2>
      <p class="description">{{ description }}</p>

      <div class="rating">
        <span class="stars" aria-hidden="true">
          <img
            v-for="star in 5"
            :key="star"
            :src="starIcon"
            alt=""
            class="star"
          />
        </span>
        <span class="rating-value">{{ formattedRating }}</span>
        <span class="reviews">({{ reviews }})</span>
      </div>

      <div class="price">${{ price }}</div>
      <p class="stock" :class="{ out: !inStock }">
        {{ inStock ? `В наличии: ${stock}` : 'Нет в наличии' }}
      </p>

      <div class="actions">
        <QuantitySelector v-model="quantity" :max="maxQuantity" :disabled="!inStock" />

        <button class="add-button" type="button" :disabled="!inStock" @click="addToCart">
          Add to Cart
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  width: 100%;
  padding: 16px;
  border-radius: 24px;
  background: #ffffff;
  box-shadow: 0 14px 36px rgba(28, 28, 45, 0.08);
}

.image-wrap {
  display: block;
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

.content {
  padding: 16px 4px 4px;
}

.title {
  margin: 0 0 6px;
  color: #15161a;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
}

.title a {
  color: inherit;
  text-decoration: none;
}

.title a:hover {
  color: #635bff;
}

.description {
  margin: 0 0 12px;
  overflow: hidden;
  color: #3e4452;
  font-size: 13px;
  line-height: 1.4;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.stars {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.star {
  display: block;
  width: 14px;
  height: 14px;
}

.rating-value {
  color: #1a1b1f;
  font-size: 13px;
  font-weight: 600;
}

.reviews {
  color: #3e4452;
  font-size: 13px;
}

.price {
  margin-bottom: 8px;
  color: #15161a;
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.stock {
  margin: 0 0 16px;
  color: #0b6a36;
  font-size: 13px;
  font-weight: 600;
}

.stock.out {
  color: #d14343;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.add-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 118px;
  height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #635bff;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease;
}

.add-button:hover:not(:disabled) {
  background: #5146f5;
  box-shadow: 0 8px 18px rgba(99, 91, 255, 0.32);
  transform: translateY(-1px);
}

.add-button:active:not(:disabled) {
  transform: translateY(0);
}

.add-button:disabled {
  background: #c5c3e6;
}
</style>
