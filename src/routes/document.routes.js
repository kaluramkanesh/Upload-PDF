const { Router } = require("express")
// auth(true), upload.single('file'),
const pdfRouter = Router()
const { authentication, autherization } = require("../middlewares/Auth.middleware")
const { uploadPDF, deletePDF, getPDF } = require("../controllers/documents.controller")
const { upload } = require("../utils/multer")
const { ensureUnderLimit } = require("../helper/pdf.limit.reach")
pdfRouter.route("/upload/:userId").post(authentication, autherization,ensureUnderLimit, upload.single('file'), uploadPDF)
pdfRouter.route("/get/:userId").get(authentication,autherization,getPDF)
pdfRouter.route("/delete/:documentId/:userId").patch(authentication, autherization, deletePDF)
module.exports = pdfRouter

