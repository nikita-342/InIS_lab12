export interface Product {
  id: number | string
  title: string
  description: string
  details: string
  price: number
  stock: number
  rating: number
  reviews: number
  image: string
  features: string[]
}

const products: Product[] = [
  {
    id: 1,
    title: 'Modern UI kit',
    description: 'Modern interface components for web ...',
    details:
      'Набор компонентов интерфейса: кнопки, карточки, формы и навигация. Файлы подготовлены для Figma и вёрстки веб-страниц.',
    price: 29,
    stock: 18,
    rating: 5,
    reviews: 127,
    image: '/assets/product-preview.svg',
    features: ['48 компонентов', 'Светлая и тёмная тема', 'Исходники Figma']
  },
  {
    id: 2,
    title: 'Icon Pack Pro',
    description: '800+ outlined icons for apps and sites',
    details:
      'Набор из более чем 800 контурных иконок для приложений и сайтов. Иконки поставляются в SVG и раскладываются по категориям.',
    price: 19,
    stock: 42,
    rating: 4.9,
    reviews: 84,
    image: '/assets/product-icons.svg',
    features: ['800+ иконок', 'SVG', 'Сетка 24 px']
  },
  {
    id: 3,
    title: 'Landing Kit',
    description: 'Ready-made sections for product pages',
    details:
      'Готовые секции для лендингов: первый экран, преимущества, тарифы и подвал. Секции можно собрать в страницу без дополнительной вёрстки.',
    price: 39,
    stock: 7,
    rating: 4.8,
    reviews: 56,
    image: '/assets/product-landing.svg',
    features: ['12 секций', 'Адаптивная сетка', 'Текстовые стили']
  },
  {
    id: 4,
    title: 'Mockup Bundle',
    description: 'Device and presentation mockups pack',
    details:
      'Пакет мокапов устройств и презентационных сцен. Подходит для карточек товара, кейсов и презентаций цифровых продуктов.',
    price: 24,
    stock: 25,
    rating: 5,
    reviews: 203,
    image: '/assets/product-mockups.svg',
    features: ['Телефоны и ноутбуки', 'Сцены для презентаций', 'PNG и PSD']
  }
]

export function formatServerTime(date = new Date()) {
  return new Intl.DateTimeFormat('ru-RU', {
    dateStyle: 'long',
    timeStyle: 'medium',
    timeZone: 'Europe/Moscow'
  }).format(date)
}

export function getProducts() {
  return products.map((product) => ({
    ...product,
    features: [...product.features]
  }))
}

export function getProductById(id: number) {
  if (!Number.isInteger(id)) {
    return undefined
  }

  return getProducts().find((product) => product.id === id)
}

export function getStaticPaths() {
  return products.map((product) => `/products/${product.id}`)
}
