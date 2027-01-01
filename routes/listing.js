const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema, reviewschema } = require("../schema.js");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

const listingController = require("../controllers/listing.js");
router.route("/").get(wrapAsync(listingController.index));

router.route("/:id").get(wrapAsync(listingController.showListing));

module.exports = router;
