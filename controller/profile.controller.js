const ProfileError = require("../error/profile.error");
const { comparePassword, hashPassword } = require("../utils/hash");
const User = require("../schema/user.schema");

const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password -verifyOtp -resetOtp -refreshToken");

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(new ProfileError(error.message, 500));
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (req.body.fullName !== undefined) user.fullName = req.body.fullName;
    if (req.body.phone !== undefined) user.phone = req.body.phone;

    await user.save();

    res.json({
      success: true,
      message: "Profil yangilandi",
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
  } catch (error) {
    next(new ProfileError(error.message, 500));
  }
};

const changePassword = async (req, res, next) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id);
    const isMatch = await comparePassword(oldPassword, user.password);

    if (!isMatch) {
      return next(new ProfileError("Eski parol noto'g'ri", 400));
    }

    user.password = await hashPassword(newPassword);
    user.refreshToken = null;

    await user.save();

    res.json({
      success: true,
      message: "Parol o'zgartirildi. Qayta login qiling"
    });
  } catch (error) {
    next(new ProfileError(error.message, 500));
  }
};

const deleteProfile = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user._id);

    res.json({
      success: true,
      message: "Profil o'chirildi"
    });
  } catch (error) {
    next(new ProfileError(error.message, 500));
  }
};

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
  deleteProfile
};