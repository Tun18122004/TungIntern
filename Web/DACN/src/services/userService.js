// services/userService.js
import axios from "axios";

export const searchUsers = async (keyword) => {
  if (!keyword?.trim()) return [];

  const res = await axios.get("http://localhost:8000/api/users", {
    params: { q: keyword }
  });

  // Backend trả về array trực tiếp
  return res.data;
};
