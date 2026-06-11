const Order = require("../models/order");

const createOrder = async (req, res) => {
  const { items, totalPrice, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "No items in order" });
  }

  const order = await Order.create({
    user: req.user.id,
    items,
    totalPrice,
    shippingAddress,
  });

  res.status(201).json(order);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate("items.product", "name image");
  res.json(orders);
};

const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate("user", "name email").populate("items.product", "name");
  res.json(orders);
};

const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = req.body.status || order.status;
  const updated = await order.save();
  res.json(updated);
};

const deleteOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  await order.deleteOne();
  res.json({ message: "Order deleted" });
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus, deleteOrder };
