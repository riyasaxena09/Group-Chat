import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {

  try {

    // token from headers
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Token missing"
      });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // store user data in request
    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid token"
    });

  }

};
