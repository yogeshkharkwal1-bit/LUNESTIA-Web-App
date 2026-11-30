const mongoose = require("mongoose");
const Listing = require("../model/listing")
const initData = require("./data")

const MONGO_URL = process.env.MONGODB_URL;

async function initDB() {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("connected to db");
        await Listing.deleteMany({});
        await Listing.insertMany(initData.data);
        console.log("data was initialize");
    } finally {
        await mongoose.disconnect();
    }
}

initDB().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
