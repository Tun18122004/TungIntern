import reports from '../models/Report.js';

export const createReportPost =  async (req, res) => {
  try {
    const {content,postId, description, userId, images, userReport, report } = req.body;

    const newReportPost = new reports({
        content,
        postId,
        description,
        userId,
        images,
        userReport,
        report
    });

    await newReportPost.save();
    res.status(201).json(newReportPost);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lưu bài viết' });
  }
};

export const getReportPost =  async (req, res) => {
  try {
    const postReport = await reports.find({userReport: req.params.id}).populate("userId", "name avatar").populate("userReport", "name avatar");
        if (!postReport) return res.status(404).json({ message: "Bài đăng không tồn tại" });
        res.json(postReport);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Lỗi khi lấy bài đăng' });
  }
};

export const getReport = async (req, res) => {
  try {
    const report = await reports.find().populate("userId", "name avatar").populate("userReport", "name avatar"); // lấy tất cả category
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const approvePost = async (req, res) => {
  const reportId = req.params.id;
  try {
    const report = await reports.findByIdAndUpdate(reportId, { approve: true}, { new: true });
    // TODO: nếu user đang login, xóa token trong DB / blacklist JWT
    res.json({ message: `Bài báo cáo ${reportId} đã duyệt`, report });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}