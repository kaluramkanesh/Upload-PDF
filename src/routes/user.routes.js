const { Router } = require("express")

const userRouter = Router()
const { register, login } = require("../controllers/user.controller")
userRouter.route("/register").post(register)
userRouter.route("/login").post(login)
module.exports=userRouter