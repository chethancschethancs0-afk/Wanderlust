const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { saveRedirectUrl } = require("../middleware.js");
const userControllers = require("../controllers/user.js");
router
  .route("/signup")
  .get(userControllers.RenderSignUp)
  .post(wrapAsync(userControllers.signup));

router
  .route("/login")
  .get(userControllers.RenderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userControllers.login,
  );

router.get("/logout", userControllers.logout);

module.exports = router;
