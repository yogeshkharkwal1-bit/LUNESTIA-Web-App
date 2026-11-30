const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controllers/user.js");


router.route("/signup")
    .get(userController.userSignup)
    .post(wrapAsync(userController.Signup));


router
    .route("/login")
    .get(userController.userLogin)
    .post(
        saveRedirectUrl,
        passport.authenticate("local", 
            { failureRedirect: "/login", 
                failureFlash: true }
            ), userController.Login
        );

router.get("/logout",userController.userLogout);

module.exports = router;
