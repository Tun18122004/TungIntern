import users from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const getUsers = async (req, res) => {
  try {
    const keyword = req.query.q;

    let query = {};

    // Nếu có ?q=... thì search theo name (không phân biệt hoa thường)
    if (keyword) {
      query = {
        name: { $regex: keyword, $options: "i" }
      };
    }

    // Trả đầy đủ field để frontend dùng
    const usersList = await users.find(query).select(
      "_id name email role active avatar"
    );

    return res.json(usersList);  // 🚀 trả ra array trực tiếp
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};



export const getUserById = async (req, res) => {
  try {
    const user = await users.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const lockUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await users.findByIdAndUpdate(userId, { active: true }, { new: true });
    // TODO: nếu user đang login, xóa token trong DB / blacklist JWT
    res.json({ message: `Tài khoản ${user.name} đã bị khóa`, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

export const openUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await users.findByIdAndUpdate(userId, { active: false }, { new: true });
    // TODO: nếu user đang login, xóa token trong DB / blacklist JWT
    res.json({ message: `Tài khoản ${user.name} đã open`, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}


// [POST] /api/users/register
export const register = async (req, res) => {
  try {
    const { name, email, password, role, active } = req.body;

    // kiểm tra email tồn tại
    const existingUser = await users.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'Email đã được sử dụng' });

    // mã hoá password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await users.create({
      name,
      email,
      password: hashedPassword,
      role,
      active
    });

    res.status(201).json({
      message: 'Đăng ký thành công',
      user: { id: newUser._id, name: newUser.name, email: newUser.email }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// [POST] /api/users/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // kiểm tra user tồn tại
    const user = await users.findOne({ email });
    if (!user)
      return res.status(404).json({ message: 'Email không tồn tại' });

    // so sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Mật khẩu không đúng' });

    // tạo token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Đăng nhập thành công',
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar, role: user.role, active: user.active },
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadAvatar = async (req, res) => {
  try {
    const userId = req.params.id;

    if (!req.file) {
      return res.status(400).json({ message: "Chưa chọn ảnh" });
    }

    const avatarPath = `/uploads/avatars/${req.file.filename}`;

    // ✅ Cập nhật vào MongoDB
    const user = await users.findByIdAndUpdate(
      userId,
      { avatar: avatarPath },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy người dùng" });
    }

    res.json({
      message: "Cập nhật ảnh đại diện thành công!",
      avatar: avatarPath,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Lỗi server khi cập nhật avatar" });
  }
};


export const putUser = async (req, res) => {
  try {
    const { name, email, password, avatar } = req.body;

    const updateData = {
      name,
      email,
      avatar,
    };

    // Chỉ hash khi có password mới
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await users
      .findByIdAndUpdate(req.params.id, updateData, {
        new: true,
        runValidators: true,
      })
      .select("-password"); // Ẩn password

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Update user successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: "Update user failed" });
  }
};

