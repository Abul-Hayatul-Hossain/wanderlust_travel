const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const WrapAsync = require("../utils/wrapAsync");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/users");

router
.route("/signup")
.get(userController.renderSignupForm)
.post(WrapAsync(userController.signup));

router
.route("/login")
.get(userController.renderLoginForm)
.post( saveRedirectUrl, passport.authenticate("local",{
  failureFlash: true,
  failureRedirect: "/login"
}), userController.login
);

router.get("/logout",userController.logout);


module.exports = router;

