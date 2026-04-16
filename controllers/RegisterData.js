import User from "../models/User.js";
export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already registered" });
    }

    const newUser = new User({
      username,
      email,
      password,
      role: "user",
      status: "pending"
    });

    await newUser.save();

    res.status(201).json({
      message: "Registered successfully, wait for admin approval"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
