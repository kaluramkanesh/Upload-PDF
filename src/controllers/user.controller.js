const userModel = require("../models/user.model")
const Joi = require("joi");
const bcrypt = require("bcrypt");
const Jwt = require("jsonwebtoken");
const register = async (req, res) => {
    try {
        const schema = Joi.object({
          name: Joi.string().min(3).max(20).required(),
          email: Joi.string().email().required(),
          password: Joi.string().min(6).max(30).required()
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
          return res
            .status(400)
            .json({ status: false, message: error.details[0].message });
        }
        const { name, email, password} = value;
        const hashPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
          name: name,
          email: email,
          password: hashPassword
        });
        return res
          .status(201)
          .json({ status: true, message: "user created successfully" });
      } catch (error) {
        console.log(error);
        return res
          .status(500)
          .json({ status: false, message: `Internal server ${error.message}` });
      }
}

const login = async (req, res) => {
    try {
        const schema = Joi.object({
          email: Joi.string().email().required(),
          password: Joi.string().min(6).max(30).required(),
        });
        const { error, value } = schema.validate(req.body);
        if (error) {
          return res
            .status(400)
            .json({ status: false, message: error.details[0].message });
        }
        const { email, password } = value;
    
        const user = await userModel.findOne({ email: email });
        if (!user) {
          return res
            .status(404)
            .json({ status: false, message: "passowrd invalid" });
        }
        const comparePassword = await bcrypt.compare(password, user.password);
        if (comparePassword) {
          const token = await Jwt.sign(
            {
              userId: user._id,
              exp: Math.floor(Date.now() / 1000) + 60 * 60 * 1, //after 1 hours token will expire
            },
            process.env.JWT_SECRET
          );
          return res
            .status(200)
            .json({ status: true, message: "login success", token: token });
        } else {
          return res
            .status(404)
            .json({ status: false, message: "user or password invalid" });
        }
      } catch (error) {
        console.log(error.message);
      }
}
module.exports = { register, login }