const { Schema, model } = require("mongoose");

const carSchema = new Schema(
  {
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true
    },
    gearbox: {
      type: String,
      required: true,
      trim: true
    },
    tinting: {
      type: String,
      default: "Yo'q",
      trim: true
    },
    motor: {
      type: String,
      required: true,
      trim: true
    },
    year: {
      type: Number,
      required: true
    },
    color: {
      type: String,
      required: true,
      trim: true
    },
    distance: {
      type: Number,
      required: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    outerImage: {
      type: String,
      default: ""
    },
    innerImage: {
      type: String,
      default: ""
    },
    modelImage: {
      type: String,
      default: ""
    },
    isLiked: {
      type: Boolean,
      default: false
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = model("Car", carSchema);