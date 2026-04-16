import User from "../models/User.js";
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(404).json({ message: "Please register account" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Admin login
    if (user.role === "admin") {
      return res.status(200).json({
        message: "Admin login successful",
        user
      });
    }

    // User login requires approval
    if (user.status !== "approved") {
      return res.status(403).json({ message: "Wait for admin approval" });
    }

    res.status(200).json({
      message: "Login successful",
      user
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
