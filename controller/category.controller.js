const mongoose = require("mongoose");
const Category = require("../schema/category.schema");
const Car = require("../schema/car.schema");
const CategoryError = require("../error/category.error");

const createCategory = async (req, res, next) => {
  try {
    const { name, image } = req.body;

    const exists = await Category.findOne({ name });
    if (exists) {
      return next(new CategoryError("Bu category allaqachon mavjud", 409));
    }

    const category = await Category.create({
      name,
      image: image || "",
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Category yaratildi",
      data: category
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find()
      .populate("createdBy", "fullName email role")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CategoryError("Category ID noto'g'ri", 400));
    }

    const category = await Category.findById(id).populate("createdBy", "fullName email role");
    if (!category) {
      return next(new CategoryError("Category topilmadi", 404));
    }

    res.json({
      success: true,
      data: category
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CategoryError("Category ID noto'g'ri", 400));
    }

    const category = await Category.findById(id);
    if (!category) {
      return next(new CategoryError("Category topilmadi", 404));
    }

    if (req.body.name) category.name = req.body.name;
    if (req.body.image !== undefined) category.image = req.body.image;

    await category.save();

    res.json({
      success: true,
      message: "Category yangilandi",
      data: category
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CategoryError("Category ID noto'g'ri", 400));
    }

    const category = await Category.findById(id);
    if (!category) {
      return next(new CategoryError("Category topilmadi", 404));
    }

    await Car.deleteMany({ category: id });
    await Category.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Category va unga tegishli cars o'chirildi"
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

const getCarsByCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CategoryError("Category ID noto'g'ri", 400));
    }

    const category = await Category.findById(id);
    if (!category) {
      return next(new CategoryError("Category topilmadi", 404));
    }

    const cars = await Car.find({ category: id })
      .populate("category", "name image")
      .populate("createdBy", "fullName email");

    res.json({
      success: true,
      category,
      count: cars.length,
      data: cars
    });
  } catch (error) {
    next(new CategoryError(error.message, 500));
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCarsByCategory
};
