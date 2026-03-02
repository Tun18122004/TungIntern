const jwt = require("jsonwebtoken");

const auth = (roles = []) => {
  // roles có thể là mảng hoặc 1 giá trị string
  if (typeof roles === "string") roles = [roles];

  return (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Chưa đăng nhập" });

    try {
      const decoded = jwt.verify(token, "SECRET_KEY"); // nhớ đổi bằng .env
      req.user = decoded;

      // Nếu có truyền roles, kiểm tra quyền
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Không có quyền truy cập" });
      }

      next();
    } catch (err) {
      return res.status(401).json({ message: "Token không hợp lệ" });
    }
  };
};

module.exports = auth;
