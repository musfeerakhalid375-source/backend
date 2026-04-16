import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["admin", "user"],
    default: "user"
  },
  status: {
    type: String,
    enum: ["pending", "approved"],
    default: "pending"
  }
});

const User = mongoose.model("User", userSchema);

export default User;