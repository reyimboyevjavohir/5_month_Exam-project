const mongoose = require("mongoose");
const Car = require("../schema/car.schema");
const Category = require("../schema/category.schema");
const CarError = require("../error/car.error");

const createCar = async (req, res, next) => {
  try {
    const {
      category,
      name,
      price,
      gearbox,
      tinting,
      motor,
      year,
      color,
      distance,
      description,
      outerImage,
      innerImage,
      modelImage
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(category)) {
      return next(new CarError("Category ID noto'g'ri", 400));
    }

    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return next(new CarError("Category topilmadi", 404));
    }

    const car = await Car.create({
      category,
      name,
      price,
      gearbox,
      tinting: tinting || "Yo'q",
      motor,
      year,
      color,
      distance,
      description,
      outerImage: outerImage || "",
      innerImage: innerImage || "",
      modelImage: modelImage || "",
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      message: "Car yaratildi",
      data: car
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

const getAllCars = async (req, res, next) => {
  try {
    const cars = await Car.find()
      .populate("category", "name image")
      .populate("createdBy", "fullName email role")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: cars.length,
      data: cars
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

const getCarById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CarError("Car ID noto'g'ri", 400));
    }

    const car = await Car.findById(id)
      .populate("category", "name image")
      .populate("createdBy", "fullName email role");

    if (!car) {
      return next(new CarError("Car topilmadi", 404));
    }

    res.json({
      success: true,
      data: car
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

const updateCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CarError("Car ID noto'g'ri", 400));
    }

    const car = await Car.findById(id);
    if (!car) {
      return next(new CarError("Car topilmadi", 404));
    }

    const fields = [
      "category",
      "name",
      "price",
      "gearbox",
      "tinting",
      "motor",
      "year",
      "color",
      "distance",
      "description",
      "outerImage",
      "innerImage",
      "modelImage",
      "isLiked"
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        car[field] = req.body[field];
      }
    });

    await car.save();

    res.json({
      success: true,
      message: "Car yangilandi",
      data: car
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

const deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CarError("Car ID noto'g'ri", 400));
    }

    const car = await Car.findById(id);
    if (!car) {
      return next(new CarError("Car topilmadi", 404));
    }

    await Car.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Car o'chirildi"
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

const toggleLikeCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new CarError("Car ID noto'g'ri", 400));
    }

    const car = await Car.findById(id);
    if (!car) {
      return next(new CarError("Car topilmadi", 404));
    }

    car.isLiked = !car.isLiked;
    await car.save();

    res.json({
      success: true,
      message: car.isLiked ? "Yurakcha qo'shildi" : "Yurakcha olib tashlandi",
      data: {
        id: car._id,
        isLiked: car.isLiked
      }
    });
  } catch (error) {
    next(new CarError(error.message, 500));
  }
};

module.exports = {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
  toggleLikeCar
};