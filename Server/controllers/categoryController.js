import categories from '../models/Category.js';

// 🔹 Lấy tất cả danh mục
export const getCategories = async (req, res) => {
  try {
    const category = await categories.find();
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Lấy danh mục theo ID
export const getCategoriesId = async (req, res) => {
  try {
    const id = req.params.id;
    const category = await categories.findById(id);

    if (!category)
      return res.status(404).json({ message: 'Category not found' });

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Thêm danh mục
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    // Kiểm tra trùng tên
    const existed = await categories.findOne({ name });
    if (existed)
      return res.status(400).json({ message: 'Tên danh mục đã tồn tại' });

    const newCategory = new categories({ name });
    await newCategory.save();

    res.status(201).json({ message: 'Tạo danh mục thành công', data: newCategory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Cập nhật danh mục
export const updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;

    const updatedCategory = await categories.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    if (!updatedCategory)
      return res.status(404).json({ message: 'Category not found' });

    res.json({ message: 'Cập nhật danh mục thành công', data: updatedCategory });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 Xóa danh mục
export const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCategory = await categories.findByIdAndDelete(id);

    if (!deletedCategory)
      return res.status(404).json({ message: 'Category not found' });

    res.json({ message: 'Xóa danh mục thành công' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
