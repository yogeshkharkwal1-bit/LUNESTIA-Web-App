const Listing = require("../model/listing");
const Review = require("../model/reviews.js");
const ExpressError = require("../utils/ExpressError.js");


module.exports.createReview = async (req,res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        // Do not save a review unless its parent listing exists.
        throw new ExpressError(404, "Listing not found");
    }

    const newReview = new Review(req.body.review);
    console.log(newReview);
    newReview.author = req.user._id; // Set the author of the review to the currently logged-in user
    console.log(newReview.author.username);
    await newReview.save();
    listing.review.push(newReview);
    await listing.save();
    req.flash("success","Review Created successfully");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview = async (req, res) => {
    let {id,reviewId} = req.params;
    // here the pull method find the id in the listings review array and perform the operations 
    await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted");

    res.redirect(`/listings/${id}`);

};