const express = require("express");
const review = require("../models/review");
const route = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js");
const Reviews = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema, reviewschema } = require("../schema.js");
const {
  validatereview,
  isLoggedIn,
  isReviewAuthor,
} = require("../middleware.js");
const reviewController = require("../controllers/review.js");

route.post(
  "/",
  validatereview,
  isLoggedIn,
  wrapAsync(reviewController.createReview),
);
//Delete route
route.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview),
);
module.exports = route;
