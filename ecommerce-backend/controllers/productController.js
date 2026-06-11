const Product = require("../models/product");

const getAllProducts = async (req, res) => {
  const { search, category, sort, minPrice, maxPrice } = req.query;

  let query = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }

  let sortOption = {};
  if (sort === "price_asc") sortOption.price = 1;
  else if (sort === "price_desc") sortOption.price = -1;
  else if (sort === "newest") sortOption.createdAt = -1;

  const products = await Product.find(query).sort(sortOption);
  res.json(products);
};

const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

const createProduct = async (req, res) => {
  const { name, description, price, category, image, stock } = req.body;

  if (!name || !description || !price || !category) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const product = await Product.create({ name, description, price, category, image, stock });
  res.status(201).json(product);
};

const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  await product.deleteOne();
  res.json({ message: "Product deleted" });
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
