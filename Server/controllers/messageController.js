import Message from "../models/Message.js";
import Conversation from "../models/Conversation.js";

// 🟢 Lấy tất cả tin nhắn của 1 cuộc hội thoại
export const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    // Kiểm tra đầu vào
    if (!conversationId) {
      return res.status(400).json({ message: "Thiếu conversationId" });
    }

    // Tìm tất cả tin nhắn trong cuộc trò chuyện đó
    const messages = await Message.find({ conversationId })
      .populate("senderId", "name avatar") // lấy thêm thông tin người gửi
      .sort({ createdAt: 1 }); // sắp xếp theo thời gian tăng dần (tin cũ -> mới)

    res.status(200).json(messages);
  } catch (error) {
    console.error("Lỗi khi lấy tin nhắn:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// 🟢 Tạo tin nhắn mới
export const createMessage = async (req, res) => {
  try {
    const {conversationId, senderId, message} = req.body;
    const newMessage = new Message({
      conversationId, senderId, message,
    });
     await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: message,
      lastSender: senderId,
      updatedAt: Date.now(),   // để sorting conversation mới nhất
    });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
