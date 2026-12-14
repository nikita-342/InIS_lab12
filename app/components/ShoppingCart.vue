<script>
export default {
  name: 'ShoppingCart',
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  emits: ['close', 'remove', 'checkout'],
  data() {
    return {
      customerName: '',
      email: '',
      formSubmitted: false
    }
  },
  computed: {
    totalCount() {
      return this.items.reduce((sum, item) => sum + item.quantity, 0)
    },
    totalPrice() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    },
    countForm() {
      const value = this.totalCount
      const last = value % 10
      const lastTwo = value % 100

      if (last === 1 && lastTwo !== 11) {
        return 'one'
      }

      if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) {
        return 'few'
      }

      return 'many'
    },
    emailValid() {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())
    }
  },
  mounted() {
    window.addEventListener('keydown', this.onKeydown)
    this.$nextTick(() => {
      this.$refs.closeButton?.focus()
    })
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKeydown)
  },
  methods: {
    focusable() {
      const panel = this.$refs.panel
      if (!panel) return []
      return [...panel.querySelectorAll('button, a[href], input, select, textarea')].filter(
        (element) => !element.disabled && element.tabIndex !== -1
      )
    },
    onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        this.close()
        return
      }

      if (event.key !== 'Tab') return

      const items = this.focusable()
      if (items.length === 0) {
        event.preventDefault()
        return
      }

      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      const inside = this.$refs.panel.contains(active)

      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault()
          last.focus()
        }
        return
      }

      if (!inside || active === last) {
        event.preventDefault()
        first.focus()
      }
    },
    close() {
      this.$emit('close')
    },
    removeItem(id) {
      this.$emit('remove', id)
    },
    submitOrder() {
      this.formSubmitted = true

      if (!this.customerName.trim() || !this.emailValid) {
        return
      }

      this.$emit('checkout', {
        name: this.customerName.trim(),
        email: this.email.trim()
      })
    }
  }
}
</script>

<template>
  <div class="overlay" @click.self="close">
    <aside
      id="cart-dialog"
      ref="panel"
      class="panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
      tabindex="-1"
    >
      <div class="head">
        <h2 id="cart-title">Корзина</h2>
        <button ref="closeButton" type="button" class="close" aria-label="Закрыть" @click="close">×</button>
      </div>

      <p v-if="items.length === 0" class="empty">Корзина пуста</p>

      <div v-else class="body">
        <p v-if="countForm === 'one'" class="count">{{ totalCount }} товар</p>
        <p v-else-if="countForm === 'few'" class="count">{{ totalCount }} товара</p>
        <p v-else class="count">{{ totalCount }} товаров</p>

        <ul class="list">
          <li v-for="item in items" :key="item.id" class="item">
            <img :src="item.image" :alt="item.title" class="thumb" />
            <div class="info">
              <p class="title">{{ item.title }}</p>
              <p class="meta">${{ item.price }} × {{ item.quantity }}</p>
            </div>
            <p class="line-sum">${{ item.price * item.quantity }}</p>
            <button type="button" class="remove" @click="removeItem(item.id)">Удалить</button>
          </li>
        </ul>

        <p class="total">Итого: ${{ totalPrice }}</p>

        <form class="form" @submit.prevent="submitOrder">
          <label class="field">
            Имя
            <input v-model="customerName" type="text" placeholder="Иван" />
          </label>
          <label class="field">
            Почта
            <input v-model="email" type="email" placeholder="name@mail.ru" />
          </label>

          <p v-if="formSubmitted && !customerName.trim()" class="error">Введите имя</p>
          <p v-else-if="formSubmitted && !emailValid" class="error">Введите корректную почту</p>

          <button type="submit" class="submit">Оформить заказ</button>
        </form>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 30;
  background: rgba(21, 22, 26, 0.35);
}

.panel {
  position: absolute;
  top: 0;
  right: 0;
  width: min(420px, 100%);
  height: 100%;
  padding: 24px;
  overflow: auto;
  background: #ffffff;
  box-shadow: -12px 0 32px rgba(28, 28, 45, 0.12);
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.head h2 {
  margin: 0;
  font-size: 24px;
  letter-spacing: -0.03em;
}

.close {
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: #15161a;
  font-size: 28px;
  line-height: 1;
}

.close:hover {
  background: #f0f1f5;
}

.empty,
.count {
  margin: 0 0 16px;
  color: #3e4452;
  font-size: 15px;
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  grid-template-areas:
    'thumb title sum'
    'thumb meta remove';
  gap: 2px 12px;
  align-items: center;
  padding: 12px 0;
  border-top: 1px solid #e6e8ee;
}

.thumb {
  grid-area: thumb;
  width: 64px;
  height: 48px;
  object-fit: cover;
  border-radius: 10px;
  background: #efefee;
}

.title {
  grid-area: title;
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}

.meta {
  grid-area: meta;
  margin: 0;
  color: #3e4452;
  font-size: 13px;
}

.line-sum {
  grid-area: sum;
  margin: 0;
  font-size: 14px;
  font-weight: 700;
  text-align: right;
}

.remove {
  grid-area: remove;
  justify-self: end;
  padding: 0;
  border: 0;
  background: transparent;
  color: #3e4452;
  font-size: 13px;
}

.remove:hover {
  color: #635bff;
}

.total {
  margin: 8px 0 20px;
  font-size: 20px;
  font-weight: 700;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: #15161a;
  font-size: 13px;
  font-weight: 600;
}

.field input {
  height: 40px;
  padding: 0 12px;
  border: 1px solid #e2e5eb;
  border-radius: 10px;
  color: #15161a;
  font-weight: 400;
}

.field input:focus {
  outline: 2px solid rgba(99, 91, 255, 0.35);
  border-color: #635bff;
}

.error {
  margin: 0;
  color: #d14343;
  font-size: 13px;
}

.submit {
  height: 44px;
  border: 0;
  border-radius: 10px;
  background: #635bff;
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
}

.submit:hover {
  background: #5146f5;
}
</style>
