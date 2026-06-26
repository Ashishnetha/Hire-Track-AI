const express = require("express");

const router = express.Router();
const authController = require("../controllers/auth");

router.get("/", authController.getLogin);

router.get("/signin", authController.getSignIn);

router.post('/signin', authController.postSignIn);

router.post('/login', authController.postLogin);

router.get('/logout', authController.logout);

router.get('/forgot', authController.getForgot);

router.post('/forgot', authController.postForgot);

router.get("/reset", authController.getReset);

router.post("/reset", authController.postReset);

module.exports = router;