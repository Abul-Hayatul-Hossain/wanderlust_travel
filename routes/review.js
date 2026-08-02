const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/expressError");
const Listing = require("../models/listing");
const Review = require("../models/review");
const {validateReview,isLoggedIn,isReviewOwner} = require("../middleware");

const reviewController = require("../controllers/review");



// post route
router.post("/", validateReview,isLoggedIn, wrapAsync(reviewController.createReview));

// review Delete route
router.delete("/:reviewId" ,isLoggedIn, isReviewOwner, wrapAsync(reviewController.destroyReview));

module.exports = router;