const User = require('../models/User');

exports.createUser = async (req, res) => {
  try {
    console.log('Dữ liệu đăng ký:', req.body);
    
    // Check if email already exists
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(409).send({ error: 'Email đã tồn tại trong hệ thống' });
    }
    
    const user = new User(req.body);
    await user.save();
 
    const userObj = user.toObject();
    delete userObj.password;
    
    res.status(201).send({ user: userObj });
  } catch (error) {
    console.error('Lỗi đăng ký:', error);

    if (error.code === 11000 && error.keyPattern && error.keyPattern.email) {
      return res.status(409).send({ error: 'Email đã tồn tại trong hệ thống' });
    }
    
    res.status(400).send({ error: error.message, details: error });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!user) {
      return res.status(404).send();
    }
    res.send(user);
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).send();
    }
    res.send(user);
  } catch (error) {
    res.status(500).send(error);
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (error) {
    res.status(500).send(error);
  } 
};

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(401).send({ error: 'Không tìm thấy người dùng' });
    }
    
    if (user.password !== password) {
      return res.status(401).send({ error: 'Sai mật khẩu' });
    }
    
    // Don't send password back to client
    const userObj = user.toObject();
    delete userObj.password;
    
    res.status(200).send({ user: userObj });
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
};

exports.getCurrentUser = async (req, res) => {
  try {
    res.status(200).send({ user: null });
  } catch (error) {
    res.status(400).send(error);
  }
};

exports.logoutUser = async (req, res) => {
  try {
    res.status(200).send({ message: 'Đăng xuất thành công' });
  } catch (error) {
    res.status(500).send({ error: 'Đã xảy ra lỗi khi đăng xuất' });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send({ error: 'Không tìm thấy người dùng' });
    }
    if (user.password !== currentPassword) {
      return res.status(401).send({ error: 'Mật khẩu hiện tại không đúng' });
    }

    user.password = newPassword;
    await user.save();
    
    res.status(200).send({ message: 'Đổi mật khẩu thành công' });
  } catch (error) {
    console.error('Lỗi đổi mật khẩu:', error);
    res.status(500).send({ error: 'Đã xảy ra lỗi khi đổi mật khẩu' });
  }
};