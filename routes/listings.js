const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../model/listing.js");
const {isLoggedIn} = require("../middleware.js");
const {isOwner} = require("../middleware.js");
const {validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");

const multer  = require('multer');
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage: storage });
// const upload = multer({ dest: 'uploads/' }) // This line is commented out because we are using Cloudinary storage instead of local storage.

// main route 
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn, 
        upload.single("listing[image]"),
        validateListing, 
        wrapAsync(async (req, res, next) => {
            let url = req.file.path;
            let filename = req.file.filename;            
            const newListing = new Listing(req.body.listing);
            newListing.owner = req.user._id;
            newListing.image = {url,filename};
            await newListing.save();
            req.flash("success", "New Listing Created");
            res.redirect("/listings");
}));


// create a new listing 
router.get("/new",
    isLoggedIn,
    listingController.renderNewForm);



// // Update the Route ,get a single listing item,and deleting route
router
    .route("/:id")
    .get(
        wrapAsync(listingController.renderShowForm))
    .put(
        isLoggedIn,
        upload.single("listing[image]"),
        validateListing,
        isOwner,
        wrapAsync(listingController.renderUpdateForm)
    )
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.renderDeleteForm)
    );

// Edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;
