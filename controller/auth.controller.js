const User = require("../schema/user.schema");
const AuthError = require("../error/auth.error");
const { hashPassword, comparePassword } = require("../utils/hash");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
  verifyAccessToken
} = require("../utils/jwt");
const { generateOTP, getOTPExpireTime } = require("../utils/otp");

const register = async (req, res, next) => {
  try {
    const { fullName, email, password, phone, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return next(new AuthError("Bu email allaqachon ro'yxatdan o'tgan", 409));
    }

    const hashedPassword = await hashPassword(password);
    const otp = generateOTP();

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      phone: phone || "",
      role: role || "user",
      verifyOtp: otp,
      verifyOtpExpiresAt: getOTPExpireTime(5)
    });

    res.status(201).json({
      success: true,
      message: "Ro'yxatdan o'tildi. Avval verify qiling",
      data: {
        id: user._id,
        email: user.email,
        demoVerifyOtp: otp
      }
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

const verify = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return next(new AuthError("Foydalanuvchi topilmadi", 404));
    }

    if (user.isVerified) {
      return next(new AuthError("Foydalanuvchi allaqachon tasdiqlangan", 400));
    }

    if (!user.verifyOtp || !user.verifyOtpExpiresAt) {
      return next(new AuthError("Tasdiqlash kodi topilmadi", 400));
    }

    if (user.verifyOtp !== otp) {
      return next(new AuthError("OTP noto'g'ri", 400));
    }

    if (user.verifyOtpExpiresAt < new Date()) {
      return next(new AuthError("OTP muddati tugagan", 400));
    }

    user.isVerified = true;
    user.verifyOtp = null;
    user.verifyOtpExpiresAt = null;
    await user.save();

    res.json({
      success: true,
      message: "Account tasdiqlandi"
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return next(new AuthError("Email yoki parol noto'g'ri", 401));
    }

    if (!user.isVerified) {
      return next(new AuthError("Avval accountni verify qiling", 403));
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return next(new AuthError("Email yoki parol noto'g'ri", 401));
    }

    const payload = {
      id: user._id,
      role: user.role,
      email: user.email
    };

    const accessToken = signAccessToken(payload);
    const refreshToken = signRefreshToken(payload);

    user.refreshToken = refreshToken;
    await user.save();

    res.json({
      success: true,
      message: "Tizimga kirildi",
      data: {
        accessToken,
        refreshToken,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          phone: user.phone
        }
      }
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    const decoded = verifyRefreshToken(refreshToken);

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(new AuthError("Foydalanuvchi topilmadi", 404));
    }

    if (user.refreshToken !== refreshToken) {
      return next(new AuthError("Refresh token noto'g'ri", 401));
    }

    const newAccessToken = signAccessToken({
      id: user._id,
      role: user.role,
      email: user.email
    });

    res.json({
      success: true,
      message: "Yangi access token berildi",
      data: {
        accessToken: newAccessToken
      }
    });
  } catch (error) {
    next(new AuthError("Refresh token yaroqsiz yoki muddati tugagan", 401));
  }
};

const accessToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AuthError("Access token topilmadi", 401));
    }

    const token = authHeader.split(" ")[1];
    const decoded = verifyAccessToken(token);

    res.json({
      success: true,
      message: "Access token yaroqli",
      data: decoded
    });
  } catch (error) {
    next(new AuthError("Access token noto'g'ri yoki muddati tugagan", 401));
  }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    const user = await User.findOne({ refreshToken });
    if (!user) {
      return next(new AuthError("Refresh token topilmadi", 404));
    }

    user.refreshToken = null;
    await user.save();

    res.json({
      success: true,
      message: "Tizimdan chiqildi"
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

const forgotPasswordStart = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return next(new AuthError("Bu email bo'yicha foydalanuvchi topilmadi", 404));
    }

    const otp = generateOTP();
    user.resetOtp = otp;
    user.resetOtpExpiresAt = getOTPExpireTime(5);
    await user.save();

    res.json({
      success: true,
      message: "Parolni tiklash kodi yaratildi",
      data: {
        demoResetOtp: otp
      }
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

const forgotPasswordFinish = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return next(new AuthError("Foydalanuvchi topilmadi", 404));
    }

    if (!user.resetOtp || !user.resetOtpExpiresAt) {
      return next(new AuthError("Reset kodi topilmadi", 400));
    }

    if (user.resetOtp !== otp) {
      return next(new AuthError("Reset OTP noto'g'ri", 400));
    }

    if (user.resetOtpExpiresAt < new Date()) {
      return next(new AuthError("Reset OTP muddati tugagan", 400));
    }

    user.password = await hashPassword(newPassword);
    user.resetOtp = null;
    user.resetOtpExpiresAt = null;
    user.refreshToken = null;

    await user.save();

    res.json({
      success: true,
      message: "Parol yangilandi"
    });
  } catch (error) {
    next(new AuthError(error.message, 500));
  }
};

module.exports = {
  register,
  verify,
  login,
  refreshToken,
  accessToken,
  logout,
  forgotPasswordStart,
  forgotPasswordFinish
};