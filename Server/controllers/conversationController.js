import Conversation from "../models/Conversation.js";

// Lấy danh sách conversation của user
export const getAllMembers =  async (req, res) => {
  const userId = req.params.userId;
  try {
    const conversations = await Conversation.find({
      members: userId
    }).populate("members", "name avatar").populate("lastSender", "name avatar");;
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getInfoChat =  async (req, res) => {
  const conversationId = req.params.id;
  try {
    const conversations = await Conversation.findById(conversationId).populate("members", "name avatar");
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createConversation = async (req, res) => {
  try {
    const { senderId, receiverId } = req.body;

    // Kiểm tra dữ liệu đầu vào
    if (!senderId || !receiverId) {
      return res.status(400).json({ message: "Thiếu senderId hoặc receiverId" });
    }

    // Kiểm tra xem conversation giữa 2 người đã tồn tại chưa
    let existingConversation = await Conversation.findOne({
      members: { $all: [senderId, receiverId] },
    });

    if (existingConversation) {
      return res.status(200).json({
        message: "Cuộc trò chuyện đã tồn tại",
        conversation: existingConversation,
      });
    }

    // Tạo conversation mới
    const newConversation = new Conversation({
      members: [senderId, receiverId],
    });

    await newConversation.save();

    res.status(201).json({
      message: "Tạo cuộc trò chuyện mới thành công",
      conversation: newConversation,
    });
  } catch (error) {
    console.error("Lỗi khi tạo cuộc trò chuyện:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};