const Product = require('../models/Product');

const getSummary = async (req, res) => {
  try {
    const summary = await Product.aggregate([
      { $match: { category: { $type: 'string', $ne: '' } } },
      {
        $group: {
          _id: '$category',
          averagePrice: { $avg: '$price' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      {
        $project: {
          _id: 0,
          category: '$_id',
          averagePrice: { $round: ['$averagePrice', 2] },
          count: 1,
        },
      },
    ]);
    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Не удалось собрать аналитику' });
  }
};

module.exports = { getSummary };
