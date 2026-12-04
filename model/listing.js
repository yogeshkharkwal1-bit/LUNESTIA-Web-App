const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");
const { required } = require("joi");

const listingSchema = new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    // Mongoose Schema mein default value set karne ke liye ensure karein:
    image: 
        {
            filename:{
                type:String,
                required:true
            },
            url:{
                type:String,
                required:true
            }
        },
    price:Number,
    location:{
                type:String,
                required:true
            },
    country:{
                type:String,
                required:true
            },
    review:[{
        type:Schema.Types.ObjectId,
        ref:"Review",
        },
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
});

listingSchema.post("findOneAndDelete", async (listing) =>{
    if(listing){
        await Review.deleteMany({_id :{$in :listing.reviews }});
    }
});


const Listing = mongoose.model("Listing",listingSchema);

module.exports = Listing;