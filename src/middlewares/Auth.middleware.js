const Jwt = require("jsonwebtoken");

const authentication = async (req, res, next) => {
  try {
    let token = req.headers["authorization"];
    if (!token) {
      return res
        .status(404)
        .json({ status: false, message: "token is not present" });
    }
    if (token.startsWith("Bearer ")) {
      token = token.slice(7, token.length);
    }
    if (token) {
      Jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
        if (error) {
          return res
            .status(401)
            .json({ status: false, message: "Authentication failed" });
        } else {
          req.user = decoded;
          // console.log(decoded);
          next();
        }
      });
    }
  } catch (error) {
    console.log("Authentication failed ", error.message);
    return res
      .status(500)
      .json({ status: false, message: `Authentication failed` });
  }
};

const autherization = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const userIdParams = req.params.userId;
    if (userId !== userIdParams) {
      return res
        .status(403)
        .json({ status: false, message: "Authorization failed" });
    } else {
      next();
    }
  } catch (error) {
    console.log("Authorization failed ", error.message);
    return res
      .status(500)
      .json({ status: false, message: `Autherization failed` });
  }
};
module.exports = { authentication,autherization };
