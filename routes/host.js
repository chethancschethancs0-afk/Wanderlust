const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");
const hostController = require("../controllers/host.js");

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/").get(isLoggedIn, wrapAsync(hostController.renderHost)).post(
  isLoggedIn,
  upload.single("listing[image]"),
  validatelisting,

  wrapAsync(hostController.createListing),
);

router.route("/new").get(wrapAsync(hostController.renderNewForm));

router
  .route("/:id")
  .get(isLoggedIn, isOwner, wrapAsync(hostController.showlisting))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validatelisting,
    wrapAsync(hostController.updateListing),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(hostController.deleteListing));
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(hostController.editListing),
);

module.exports = router;
