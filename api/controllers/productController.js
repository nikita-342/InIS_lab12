const Product = require('../models/Product');
const { sanitizePlain } = require('../utils/sanitize');

const starterProducts = [
  { name: 'Modern UI kit', price: 29, imageUrl: '/assets/product-preview.svg', category: 'Интерфейсы' },
  { name: 'Form Kit', price: 35, imageUrl: '/assets/product-preview.svg', category: 'Интерфейсы' },
  { name: 'Dashboard UI', price: 42, imageUrl: '/assets/product-preview.svg', category: 'Интерфейсы' },
  { name: 'Icon Pack Pro', price: 19, imageUrl: '/assets/product-icons.svg', category: 'Иконки' },
  { name: 'Icon Pack Mini', price: 9, imageUrl: '/assets/product-icons.svg', category: 'Иконки' },
  { name: 'Landing Kit', price: 39, imageUrl: '/assets/product-landing.svg', category: 'Лендинги' },
  { name: 'Startup Landing', price: 27, imageUrl: '/assets/product-landing.svg', category: 'Лендинги' },
  { name: 'Mockup Bundle', price: 24, imageUrl: '/assets/product-mockups.svg', category: 'Мокапы' },
  { name: 'Device Mockups', price: 18, imageUrl: '/assets/product-mockups.svg', category: 'Мокапы' },
];

async function seedIfEmpty() {
  const count = await Product.countDocuments();
  if (count > 0) return;
  await Product.create(starterProducts);
  console.log('В пустую базу добавлены товары каталога');
}

function pickProductFields(body) {
  const fields = {};
  if (body.name !== undefined) fields.name = body.name;
  if (body.price !== undefined) fields.price = body.price;
  if (body.imageUrl !== undefined) fields.imageUrl = body.imageUrl;
  if (body.category !== undefined) fields.category = body.category;
  return fields;
}

function sendDbError(res, error) {
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({
      message: 'Некорректные данные',
      error: error.message,
    });
  }
  return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
}

const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    sendDbError(res, error);
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Товар не найден' });
    }
    res.status(200).json(product);
  } catch (error) {
    sendDbError(res, error);
  }
};

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(pickProductFields(req.body));
    res.status(201).json(product);
  } catch (error) {
    sendDbError(res, error);
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      pickProductFields(req.body),
      { returnDocument: 'after', runValidators: true }
    );
    if (!product) {
      return res.status(404).json({ message: 'Товар не найден' });
    }
    res.status(200).json(product);
  } catch (error) {
    sendDbError(res, error);
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Товар не найден' });
    }
    res.status(200).json({ message: 'Товар удалён' });
  } catch (error) {
    sendDbError(res, error);
  }
};

const addReview = async (req, res) => {
  try {
    const text = sanitizePlain(req.body.text);
    const author = sanitizePlain(req.body.author);
    if (!text) {
      return res.status(400).json({ message: 'Отзыв содержит только недопустимую разметку' });
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Товар не найден' });
    }

    product.reviews.push({
      author: author || 'Покупатель',
      text,
    });
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    sendDbError(res, error);
  }
};

module.exports = {
  seedIfEmpty,
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};
