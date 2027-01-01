const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");
const hostController = require("../controllers/host.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/").get(isLoggedIn, wrapAsync(hostController.renderHost));

router.route("/new").get(wrapAsync(hostController.renderNewForm)).post(
  isLoggedIn,
  upload.single("listing[image]"),
  validatelisting,

  wrapAsync(hostController.createListing),
);

module.exports = router;
