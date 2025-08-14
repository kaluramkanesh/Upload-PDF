// utils/pdf.js
const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractTextFromPdf(filePath) {
    try {
        const buffer = await fs.promises.readFile(filePath);
        const data = await pdfParse(buffer);
        return (data.text || "").trim();
    } catch (err) {
        console.error("Error extracting PDF text:", err);
        throw new Error("Failed to extract text from PDF");
    }
}

module.exports = { extractTextFromPdf };
