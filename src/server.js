require("dotenv").config();
const express = require("express")
const mongoose = require("mongoose")
const helmet = require("helmet")
const cors = require("cors")
const userRouter = require("./routes/user.routes");
const pdfRouter=require("./routes/document.routes")
const app = express()
const PORT = process.env.PORT || 8000


// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use("/api/v1/user", userRouter);
app.use("/api/v1/pdf",pdfRouter)
// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB connected"))
    .catch((error) => {
        console.log(`MONGODB Connection error ${error}`)
    })
app.listen(PORT, (() => {
    console.log(`server is running on port ${PORT}`)
}))