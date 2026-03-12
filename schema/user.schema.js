const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      default: ""
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user"
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    verifyOtp: {
      type: String,
      default: null
    },
    verifyOtpExpiresAt: {
      type: Date,
      default: null
    },
    resetOtp: {
      type: String,
      default: null
    },
    resetOtpExpiresAt: {
      type: Date,
      default: null
    },
    refreshToken: {
      type: String,
      default: null
    }
  },
  { timestamps: true }
);

module.exports = model("User", userSchema);