import multer from "multer";

const storage = multer.memoryStorage();
export const resumeUpload = multer({ storage }).single("resume");
export const fileUpload = multer({ storage }).single("file");