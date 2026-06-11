const Product = require("../models/product");
const Order = require("../models/order");

/*
  Recommendation logic simulates what RapidMiner would do.
  We look at what the user has ordered before and return
  products from the same categories they bought.
  If no order history, we return top-rated products.
*/
const getRecommendations = async (req, res) => {
  const userId = req.user.id;

  const userOrders = await Order.find({ user: userId }).populate("items.product", "category");

  let recommendedCategories = [];

  userOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (item.product && item.product.category) {
        recommendedCategories.push(item.product.category);
      }
    });
  });

  let recommendations;

  if (recommendedCategories.length > 0) {
    recommendations = await Product.find({
      category: { $in: recommendedCategories },
    }).limit(6);
  } else {
    recommendations = await Product.find().sort({ rating: -1 }).limit(6);
  }

  res.json(recommendations);
};

module.exports = { getRecommendations };
