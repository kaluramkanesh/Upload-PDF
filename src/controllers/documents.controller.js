const path = require("path")
const fs = require("fs")
const documentModel = require("../models/document")
const { extractTextFromPdf } = require("../utils/pdf")
const uploadPDF = async (req, res) => {
    try {

        const { file } = req;
        if (!file) return res.status(400).json({ message: 'No file uploaded' });

        const text = await extractTextFromPdf(file.path);

        const document = await documentModel.create({
            user: req.user.userId,
            originalName: file.originalname,
            storedPath: path.relative(process.cwd(), file.path),
            mimeType: file.mimetype,
            size: file.size,
            text,
        });

        res.status(201).json({
            status: true, document: document
        });
    } catch (err) {
        console.error(err);
        if (req.file && fs.existsSync(req.file.path)) {
            // keep file by default; comment next line if you prefer to remove on failure
            // fs.unlinkSync(req.file.path);
        }
        return res.status(err.status || 500).json({ status: false, message: err.message || 'Upload failed' });
    }
}

const deletePDF = async (req, res) => {
    try {
        const document = await documentModel.findOneAndUpdate(
            { _id: req.params.documentId, user: req.user.userId, deleted: false },
            { deleted: true, deletedAt: new Date() },
            { new: true } // return updated doc
        );

        if (!document) {
            return res.status(404).json({ status: false, message: 'Document not found or already deleted' });
        }

        return res.status(200).json({ status: true, message: 'Document soft-deleted' });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}

const getPDF = async (req, res) => {
    try {
        const docs = await documentModel.find({ user: req.user.userId, deleted: false })
            .sort({ createdAt: -1 })
            .select({ text: 0 });
        return res.status(200).json({ status: true, message: 'pdf get success', document: docs })
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message })
    }

}

module.exports = { uploadPDF, deletePDF, getPDF }