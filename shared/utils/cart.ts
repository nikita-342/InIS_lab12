export interface CartProduct {
  id: number | string
  title: string
  price: number
  image: string
  quantity: number
}

export function addProductToCart(items: CartProduct[], product: CartProduct) {
  const next = items.map((item) => ({ ...item }))
  const existing = next.find((item) => item.id === product.id)

  if (existing) {
    existing.quantity += product.quantity
  } else {
    next.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: product.quantity
    })
  }

  return next
}
