// Multer setup (disk storage)
const multer = require("multer")
const path = require("path")
const fs = require("fs")
const mime = require("mime-types")
const uploadDir = process.env.UPLOAD_DIR || 'uploads';
const documentModel=require("../models/document")
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.resolve(process.cwd(), uploadDir);
        fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const timestamp = Date.now();
        const safeOriginal = file.originalname.replace(/[^a-zA-Z0-9_.-]/g, '_');
        cb(null, `${timestamp}-${safeOriginal}`);
    },
});

function pdfFileFilter(req, file, cb) {
    const type = file.mimetype || mime.lookup(file.originalname);
    if (type === 'application/pdf') cb(null, true);
    else cb(new Error('Only .pdf files are allowed'));
}

const upload = multer({ storage, fileFilter: pdfFileFilter, limits: { fileSize: 25 * 1024 * 1024 } }); // 25MB



module.exports = { upload }