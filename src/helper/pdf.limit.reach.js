// Helper to enforce per-user limit (non-deleted)
const documentModel = require("../models/document")
async function ensureUnderLimit(req, res, next) {
    try {
        const userId = req.user.userId
        const max = Number(process.env.MAX_UPLOADS_PER_USER || 5);
        const count = await documentModel.countDocuments({ user: userId, deleted: false });
        if (count >= max) {
            return res.status(400).json({ status: false, message: `Upload limit reached. You can upload up to ${max} PDFs.` })
        }
        next()
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
}
module.exports = { ensureUnderLimit }