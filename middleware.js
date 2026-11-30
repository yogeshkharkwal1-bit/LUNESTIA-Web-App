// middleware for check the login functionality 
const Listing = require("./model/listing");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema} = require("./schema.js");
const {reviewsSchema} = require("./schema.js");
const Review = require("./model/reviews.js");


module.exports.validateListing = (req, res, next) => {
  if (!req.file) {
    throw new ExpressError(400, "Listing image is required.");
  }

  // Validate the complete form body because the Joi schema wraps fields in `listing`.
  const { error } = listingSchema.validate(req.body);
  if (error) {
    // Invalid form data should be returned to the user as a 400 response.
    throw new ExpressError(400, error.details[0].message);
  }

  next();
};

module.exports.validateReview = (req,res,next) =>{
    // Validate the complete review form body, including its `review` wrrouterer.
    let {error}  = reviewsSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        // Reject malformed review input before creating a database document.
        throw new ExpressError(400, errMsg);
    }else{
        next();
    }
};

module.exports.isLoggedIn = (req,res,next) =>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be signed in to create a new listing");
        return res.redirect("/login");
    }
    next();
};

// middleware for redirect the page where the user wants 
module.exports.saveRedirectUrl = (req,res,next) =>{
    if(req.session.redirectUrl){
        // console.log(req.session.redirectUrl)
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async(req,res,next) =>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){ 
        req.flash("error","you are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();

};

module.exports.isReviewAuthor = async(req,res,next) =>{
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){ 
        req.flash("error","you are not the Author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();

}