<script>
export default {
  name: 'QuantitySelector',
  props: {
    modelValue: {
      type: Number,
      default: 1
    },
    max: {
      type: Number,
      default: 99
    },
    disabled: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  methods: {
    clamp(value) {
      const number = Number(value)

      if (!Number.isFinite(number)) {
        return 1
      }

      return Math.min(this.max, Math.max(1, Math.trunc(number)))
    },
    decrease() {
      this.$emit('update:modelValue', this.clamp(this.modelValue - 1))
    },
    increase() {
      this.$emit('update:modelValue', this.clamp(this.modelValue + 1))
    },
    onInput(event) {
      const next = this.clamp(event.target.value)
      event.target.value = String(next)
      this.$emit('update:modelValue', next)
    }
  }
}
</script>

<template>
  <div class="selector" aria-label="Количество товара">
    <button
      class="control"
      type="button"
      aria-label="Уменьшить количество"
      :disabled="disabled || modelValue <= 1"
      @click="decrease"
    >
      −
    </button>
    <input
      class="qty-input"
      type="number"
      :value="modelValue"
      :min="1"
      :max="max"
      :disabled="disabled"
      aria-label="Количество"
      @change="onInput"
    />
    <button
      class="control"
      type="button"
      aria-label="Увеличить количество"
      :disabled="disabled || modelValue >= max"
      @click="increase"
    >
      +
    </button>
  </div>
</template>

<style scoped>
.selector {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 104px;
  height: 40px;
  flex-shrink: 0;
  padding: 0 10px;
  border: 1px solid #e2e5eb;
  border-radius: 10px;
  background: #ffffff;
}

.control {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 28px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #1a1b1f;
  font-size: 18px;
  line-height: 1;
}

.control:disabled {
  color: #c0c3ca;
}

.qty-input {
  width: 28px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #1a1b1f;
  font-size: 14px;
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
</style>
