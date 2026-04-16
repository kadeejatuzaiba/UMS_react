import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  try {
    // const token = req.headers.authorization;
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "No token, access denied" });
    }

    const decoded = jwt.verify(token, "secretkey");

    req.userId = decoded.id;

    next();

  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

export default protect;