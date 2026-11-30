if(process.env.NODE_ENV !== "production"){
    require("dotenv").config();
}

const express = require("express");
const app = express();
const path = require("path");
const DB_URl = process.env.MONGODB_URL;
const mongoose = require("mongoose");
const port = 8000;
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./model/user.js");
const Listing = require("./model/listing.js");



const listingsRouter = require("./routes/listings.js");
const reviewsRouter = require("./routes/reviews.js");
const userRouter = require("./routes/user.js");

const session = require("express-session");
const MongoStore = require('connect-mongo').default;

const flash = require("connect-flash");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);

const store = MongoStore.create({
    mongoUrl:DB_URl,
    secret:process.env.SESSION_SECRET,
    touchAfter:24*60*60
});

store.on("error",() =>{
    console.log("Error in Mongo Store",err);
});

const sessionOptions = {
    store,
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expire:Date.now() + 7*24*60*60*1000,
        maxAge:1000*60*60*24*3,
        httpOnly: true,
    }
};



// create a session id and message with the help of express sessions and express flash middleware 
app.use(session(sessionOptions));
app.use(flash());

// initialize the passport and session middleware to handle user authentication and session management
app.use(passport.initialize());
app.use(passport.session());

// for user authentication, we are using the passport-local-mongoose plugin,
//  which provides a simple way to integrate Passport.js with Mongoose for user authentication.
//  The User model is configured to use the passport-local-mongoose plugin,
//   which adds methods for hashing and salting passwords, as well as for authenticating users.
passport.use(new LocalStrategy(User.authenticate()));

// add or remove user related info 
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next) =>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});


// check if connect to the db 
main().then(() =>{
    console.log("connected to db");
    app.listen(port, () =>{
        console.log("app is running on port :", port);
    });
}).catch( (err) =>{
    // Keep the server offline if the database connection fails during startup.
    console.log(err);
    process.exitCode = 1;
});

async function main() {
    await mongoose.connect(DB_URl);
};


app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);


// Treat unmatched URLs as missing resources, not server failures.
app.all(/(.*)/, (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

// Convert database and validation failures into clear client errors; keep unexpected failures as 500s.
app.use((err, req, res, next) => {
    const status = err.status
        || (err.name === "CastError" ? 404 : err.name === "ValidationError" ? 400 : 500);
    res.status(status).render("error.ejs", { err });
});
