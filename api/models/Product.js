const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  author: {
    type: String,
    trim: true,
    default: 'Покупатель',
  },
  text: {
    type: String,
    required: [true, 'Текст отзыва обязателен'],
  },
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Название товара обязательно'],
      trim: true,
      minlength: [1, 'Название товара не может быть пустым'],
    },
    price: {
      type: Number,
      required: [true, 'Цена товара обязательна'],
      min: [0, 'Цена не может быть отрицательной'],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Категория товара обязательна'],
      trim: true,
    },
    reviews: {
      type: [reviewSchema],
      default: [],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
