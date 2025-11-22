const express = require("express");
const router = express.Router();
const logController = require("../controllers/logController");
const auth = require("../middleware/auth");

// GET logs (with authentication)
router.get("/", auth, logController.getLogs);

module.exports = router;