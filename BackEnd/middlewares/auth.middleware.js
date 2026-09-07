import jwt from "jsonwebtoken";

export const auth = async (req, res, next) => {
  try {
    const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ error: "unauthorised user", message: "Please log in to continue" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("Auth middleware error:", err.message);
    return res.status(401).json({ error: "please authenticate", message: "Session expired or invalid, please log in again" });
  }
};
export const cache = () => {};