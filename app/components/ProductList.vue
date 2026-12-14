<script>
import ProductCard from './ProductCard.vue'

export default {
  name: 'ProductList',
  components: {
    ProductCard
  },
  props: {
    products: {
      type: Array,
      required: true
    }
  },
  emits: ['add-to-cart'],
  methods: {
    onAddToCart(product) {
      this.$emit('add-to-cart', product)
    }
  }
}
</script>

<template>
  <section class="catalog">
    <div class="catalog-head">
      <h1>Цифровые товары</h1>
      <p>UI-киты, иконки и мокапы для ваших проектов</p>
    </div>

    <p v-if="products.length === 0" class="empty">Товары не найдены</p>
    <div v-else class="product-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :id="product.id"
        :title="product.title"
        :description="product.description"
        :price="product.price"
        :stock="product.stock"
        :rating="product.rating"
        :reviews="product.reviews"
        :image="product.image"
        @add-to-cart="onAddToCart"
      />
    </div>
  </section>
</template>

<style scoped>
.catalog-head {
  margin-bottom: 32px;
}

.catalog-head h1 {
  margin: 0 0 10px;
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
}

.catalog-head p,
.empty {
  margin: 0;
  color: #3e4452;
  font-size: 18px;
  line-height: 1.4;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 28px;
}

@media (max-width: 1200px) {
  .product-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .catalog-head h1 {
    font-size: 34px;
  }
}

@media (max-width: 720px) {
  .catalog-head h1 {
    font-size: 28px;
  }

  .catalog-head p {
    font-size: 15px;
  }

  .product-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>
