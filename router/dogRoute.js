const express = require("express");
const multer = require("multer");

const {
    addDog,
    getAllDogs,
    getDogById,
    updateDog,
    deleteDog,
} = require("../controller/dogController");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({
    storage,
});

router.post("/add/dog", upload.single("image"), addDog);
router.get("/get/dogs", getAllDogs);
router.get("/get/dogs/:id", getDogById);
router.put("/update/dogs/:id", updateDog);
router.delete("/del/dogs/:id", deleteDog);

module.exports = router;