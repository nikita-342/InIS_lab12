require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const { seedIfEmpty } = require('./controllers/productController');

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
      },
    },
  })
);

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:3020');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Маршрут не найден' });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Некорректный JSON' });
  }
  return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
});

const port = process.env.PORT || 3011;

connectDB()
  .then(() => seedIfEmpty())
  .then(() => {
    const server = app.listen(port);
    server.on('listening', () => {
      console.log(`API запущен: http://127.0.0.1:${port}`);
    });
    server.on('error', (error) => {
      console.error('Не удалось занять порт:', error.message);
      process.exit(1);
    });
  })
  .catch((error) => {
    console.error('Не удалось запустить API:', error.message);
    process.exit(1);
  });
