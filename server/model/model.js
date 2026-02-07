const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    perpustakaan: {
      buku: {
        type: Number,
        required: true,
        min: 0,
      },
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema);
module.exports = User;
