import { addProductToCart, type CartProduct } from '~~/shared/utils/cart'

export interface CartItem extends CartProduct {}

interface CheckoutOrder {
  name: string
  email: string
}

let messageTimer: ReturnType<typeof setTimeout> | undefined

export function useCart() {
  const items = useState<CartItem[]>('cart-items', () => [])
  const open = useState('cart-open', () => false)
  const message = useState('cart-message', () => '')

  const cartCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  function showMessage(text: string) {
    message.value = text
    clearTimeout(messageTimer)
    messageTimer = setTimeout(() => {
      message.value = ''
    }, 2000)
  }

  function toggleCart() {
    open.value = !open.value
  }

  function closeCart() {
    open.value = false
  }

  function addToCart(product: CartItem) {
    items.value = addProductToCart(items.value, product)

    const word =
      product.quantity === 1 ? 'товар' : product.quantity < 5 ? 'товара' : 'товаров'
    showMessage(`${product.title}: +${product.quantity} ${word}`)
  }

  function removeFromCart(id: number) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function checkout(order: CheckoutOrder) {
    items.value = []
    open.value = false
    showMessage(`Заказ оформлен: ${order.name}`)
  }

  onScopeDispose(() => {
    clearTimeout(messageTimer)
  })

  return {
    items,
    open,
    message,
    cartCount,
    toggleCart,
    closeCart,
    addToCart,
    removeFromCart,
    checkout
  }
}
