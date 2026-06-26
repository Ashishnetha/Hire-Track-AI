const express = require("express");
const multer = require("multer");
const appController = require("../controllers/application");
const { protect } = require("../middleware/auth");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

const router = express.Router();

router.get("/applications/add",protect,appController.addApplication)

router.post("/applications",protect,appController.postApplication)

router.get("/applications",protect,appController.getApplication)

router.get('/applications/edit/:id',protect,appController.getApplicationById)

router.post("/applications/edit",protect,appController.editApplication)

router.post("/applications/delete/:id",protect,appController.deleteApplication);

router.get("/resume",protect,appController.getResume);

router.post("/resume/analyze",protect,upload.single("resume"),appController.postResume);

module.exports = router;