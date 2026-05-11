const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).send(order);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!order) {
      return res.status(404).send();
    }
    res.send(order);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).send();
    }
    res.send(order);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({});
    res.send(orders);
  } catch (error) {
    res.status(500).send(error);
  } 
};
exports.deleteAllOrders = async (req, res) => {
  try {
    await Order.deleteMany({});
    res.status(200).send({ message: 'Tất cả đơn hàng đã được xóa' });
  } catch (error) {
    res.status(500).send(error);
  }
};
exports.getOrdersByUserId = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log('Đang tìm đơn hàng cho user ID:', userId);
    if (!userId) {
      return res.status(400).send({ error: 'User ID không hợp lệ' });
    } 
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    console.log('Đã tìm thấy đơn hàng:', orders.length);
    
    res.status(200).send(orders);
  } catch (error) {
    console.error('Lỗi khi lấy đơn hàng theo user ID:', error);
    res.status(500).send({ error: 'Không thể lấy đơn hàng', details: error.message });
  }
};