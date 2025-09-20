import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  usertodo: {
    type: String,
    required: true,
  },
});

export const userModel = mongoose.model("usertodo", userSchema);
