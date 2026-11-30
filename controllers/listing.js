const Listing = require("../model/listing");
const Review = require("../model/reviews.js");
const ExpressError = require("../utils/ExpressError.js");


// show all listings 
module.exports.index = async (req,res) =>{
    const allListing = await Listing.find({});
    res.render("./listings/index.ejs",{allListing});
};

module.exports.renderNewForm = (req,res) =>{
    res.render("./listings/new.ejs");
};


module.exports.renderShowForm =async (req,res) =>{
    let {id} = req.params;

    const listing = await Listing.findById(id)
    .populate({path:"review",
        populate:{
            path:"author"}})
    .populate("owner");

    if (!listing) {
        // Render the not-found page instead of passing a null listing to the template.
        throw new ExpressError(404, "Listing not found");
    }
    console.log(listing);
    res.render("./listings/show.ejs",{listing});
};

module.exports.renderEditForm = async (req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, "Listing not found");
    }
    let originalImage = listing.image.url;
    originalImage = originalImage.replace("/uploads/","/uploads/h_300,w_250");
    res.render("listings/edit.ejs",{listing,originalImage});
};

module.exports.renderUpdateForm = async (req,res) =>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing });

    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename; 
        listing.image = {url,filename};
        await listing.save();
    }

    req.flash("success","Listing Updated");
    res.redirect(`/listings/${id}`);
    
};

module.exports.renderDeleteForm = async (req,res) =>{
    let {id} = req.params;
    
    const listing = await Listing.findByIdAndDelete(id);
    if (!listing) {
        // Report missing listings instead of treating a no-op delete as success.
        throw new ExpressError(404, "Listing not found");
    }
    await Review.deleteMany({ _id: { $in: listing.review } });
    req.flash("success","Listing deleted");
    res.redirect("/listings");
}