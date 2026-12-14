<script setup lang="ts">
const logo = '/assets/solara.svg'
const iconUser = '/assets/user.svg'
const iconCart = '/assets/cart.svg'
const iconSearch = '/assets/search.svg'

const {
  items,
  open,
  message,
  cartCount,
  toggleCart,
  closeCart,
  removeFromCart,
  checkout
} = useCart()

const cartButton = ref(null)

function onCartClose() {
  closeCart()
  nextTick(() => {
    cartButton.value?.focus()
  })
}
</script>

<template>
  <div class="app">
    <header class="topbar">
      <div class="topbar-inner">
        <NuxtLink class="logo" to="/products" aria-label="solara">
          <img :src="logo" alt="solara" class="logo-img" />
        </NuxtLink>

        <nav class="topbar-actions" aria-label="Навигация">
          <NuxtLink class="analytics-link" to="/analytics">Аналитика</NuxtLink>
          <button type="button" aria-label="Поиск">
            <img :src="iconSearch" alt="" />
          </button>
          <button type="button" aria-label="Профиль">
            <img :src="iconUser" alt="" />
          </button>
          <button
            ref="cartButton"
            type="button"
            class="cart-btn"
            :class="{ active: open }"
            aria-label="Корзина"
            aria-controls="cart-dialog"
            :aria-expanded="open"
            @click="toggleCart"
          >
            <img :src="iconCart" alt="" />
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </button>
        </nav>
      </div>
    </header>

    <main class="page">
      <slot />
    </main>

    <ShoppingCart
      v-if="open"
      :items="items"
      @close="onCartClose"
      @remove="removeFromCart"
      @checkout="checkout"
    />

    <div v-if="message" class="toast">{{ message }}</div>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  background: #ffffff;
  border-bottom: 1px solid #e6e8ee;
  box-shadow: 0 1px 0 rgba(15, 23, 42, 0.02);
}

.topbar-inner {
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: 18px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.logo {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}

.logo-img {
  display: block;
  height: 52px;
  width: auto;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.analytics-link {
  margin-right: 8px;
  color: #15161a;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
}

.analytics-link:hover,
.analytics-link.router-link-active {
  color: #635bff;
}

.topbar-actions button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
}

.topbar-actions button img {
  width: 24px;
  height: 24px;
}

.topbar-actions button:hover,
.cart-btn.active {
  background: #f0f1f5;
}

.cart-badge {
  position: absolute;
  top: 6px;
  right: 6px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: #635bff;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  line-height: 18px;
  text-align: center;
}

.page {
  flex: 1;
  width: min(1440px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 56px;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 32px;
  z-index: 40;
  transform: translateX(-50%);
  padding: 14px 18px;
  border-radius: 12px;
  background: #635bff;
  color: #ffffff;
  font-size: 14px;
  box-shadow: 0 12px 30px rgba(99, 91, 255, 0.35);
}

@media (max-width: 720px) {
  .topbar-inner,
  .page {
    width: min(100% - 32px, 1440px);
  }

  .logo-img {
    height: 40px;
  }

  .topbar-actions button {
    width: 42px;
    height: 42px;
  }
}
</style>
