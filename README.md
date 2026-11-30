# WanderLust 🏕️

> A full-stack, Airbnb-inspired property listing and review platform where users can discover stays, list their own properties, and share community reviews — built with **Node.js, Express, MongoDB, and EJS**.

WanderLust solves the problem of scattered, hard-to-browse accommodation options by providing a single, clean platform where travelers can explore curated properties across the globe, view detailed information, and read authentic reviews from other guests. Property owners can list their spaces, manage them through a full CRUD interface, and engage with their community through a rating and review system. The project demonstrates a complete **MVC architecture**, secure session-based authentication, role-based authorization, and robust error handling — making it a production-quality reference for full-stack development.

---

## ✨ Key Features

- **Full CRUD for Listings** — Create, read, update, and delete property listings with title, description, image, price, location, and country.
- **Full CRUD for Reviews** — Authenticated users can post reviews with a 1–5 star rating and comment, and delete their own reviews.
- **Authentication & Authorization** — Secure sign-up, login, and logout powered by **Passport.js** with hashed & salted passwords via `passport-local-mongoose`.
- **Role-Based Access Control** — Ownership checks ensure only the listing owner can edit/delete a listing, and only the review author can delete a review.
- **Server-Side Validation** — **Joi** schemas validate all incoming listing and review data before it reaches the database.
- **Flash Messaging** — User-friendly success and error notifications using `connect-flash`.
- **Session Management** — Persistent login sessions with HTTP-only cookies via `express-session`.
- **Cascade Deletion** — Deleting a listing automatically removes all associated reviews via a Mongoose post-hook.
- **Responsive UI** — Clean, mobile-friendly interface built with **Bootstrap 5**, custom CSS, and Font Awesome icons.
- **Client-Side Validation** — Bootstrap-powered form validation for instant user feedback.
- **MVC Architecture** — Clean separation of concerns across Models, Views, and Controllers with a dedicated routing and middleware layer.

---

## Tech Stack & Architecture

### Backend
- **Node.js** — JavaScript runtime
- **Express.js 5** — Web application framework
- **EJS** — Templating engine with [ejs-mate](https://www.npmjs.com/package/ejs-mate) for layouts and partials

### Database
- **MongoDB** — NoSQL document database
- **Mongoose 9** — ODM with schema validation, middleware hooks, and population

### Frontend
- **EJS Templates** — Server-side rendered views
- **Bootstrap 5.3** — Responsive CSS framework
- **Font Awesome 6** — Icon library
- **Google Fonts** — Plus Jakarta Sans typography

### Security & Validation
- **Passport.js** — Authentication middleware
- **passport-local-mongoose** — Username/password strategy with automatic salting & hashing
- **express-session** — Session management with HTTP-only cookies
- **Joi** — Server-side schema validation
- **connect-flash** — Flash messaging for user feedback

### Architecture: MVC Pattern

WanderLust follows the **Model–View–Controller (MVC)** architectural pattern:

- **Models** (`model/`) — Mongoose schemas defining the data structure and business logic for Users, Listings, and Reviews.
- **Views** (`views/`) — EJS templates that render the HTML sent to the client, organized with a base layout and reusable partials.
- **Controllers** (`controllers/`) — Business logic that sits between routes and models, handling data processing and response decisions.
- **Routes** (`routes/`) — Express routers that map HTTP endpoints to controller functions.
- **Middleware** (`middleware.js`) — Cross-cutting concerns like authentication, authorization, and validation applied before controllers.

---

## 📂 Folder Structure

```
WanderList/
│
├── app.js                          # Application entry point — config, middleware, DB connect
├── middleware.js                   # Custom middleware (auth, validation, ownership checks)
├── schema.js                       # Joi validation schemas (listing & review)
├── package.json                    # Project metadata and dependencies
│
├── controllers/                    # Business logic (MVC "C")
│   ├── listing.js                  # Listing CRUD operations
│   ├── review.js                   # Review create/delete logic
│   └── user.js                     # Signup, login, logout logic
│
├── init/                           # Database seeding
│   ├── data.js                     # 35 sample listings across global destinations
│   └── index.js                    # Seeder script — populates the database
│
├── model/                          # Mongoose schemas (MVC "M")
│   ├── listing.js                  # Listing schema + post-delete cascade hook
│   ├── reviews.js                  # Review schema
│   └── user.js                     # User schema (passport-local-mongoose plugin)
│
├── public/                         # Static assets served directly
│   ├── css/
│   │   └── style.css               # Custom styling
│   └── javascript/
│       └── script.js               # Client-side Bootstrap form validation
│
├── routes/                         # Express routers (routing layer)
│   ├── listings.js                 # /listings routes
│   ├── reviews.js                  # /listings/:id/reviews routes
│   └── user.js                     # /signup, /login, /logout routes
│
├── utils/                          # Reusable helpers
│   ├── ExpressError.js             # Custom error class with HTTP status codes
│   └── wrapAsync.js                # Async error wrapper (avoids try/catch clutter)
│
└── views/                          # EJS templates (MVC "V")
    ├── error.ejs                   # Error page
    ├── includes/                   # Reusable partials
    │   ├── flash.ejs               # Flash message alerts
    │   ├── footer.ejs              # Site footer
    │   └── navbar.ejs              # Navigation bar
    ├── layouts/
    │   └── boilerplate.ejs         # Base layout with <head> and scripts
    ├── listings/
    │   ├── index.ejs               # All listings grid
    │   ├── new.ejs                 # New listing form
    │   ├── show.ejs                # Listing detail + reviews
    │   └── edit.ejs                # Edit listing form
    └── users/
        ├── login.ejs               # Login form
        └── signup.ejs              # Signup form
```

---

## 🚀 Local Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

### Step-by-Step

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/WanderList.git
   cd WanderList
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root:
   ```env
   MONGO_URL=mongodb://127.0.0.1:27017/wanderlust
   SECRET=your_session_secret_key
   ```
   > The app currently uses hardcoded values in `app.js` and `init/index.js`. For production, these should be read from environment variables.

4. **Seed the database (optional)**
   Populate 35 sample listings across global destinations:
   ```bash
   node init/index.js
   ```

5. **Start the development server**
   ```bash
   nodemon app.js
   ```
   or simply:
   ```bash
   node app.js
   ```

6. **Open the app**
   Visit [`http://localhost:8000`](http://localhost:8000) in your browser.

---

## 🔮 Future Enhancements

1. **Cloudinary Image Uploads** — Replace plain image URLs with direct file uploads via Cloudinary, giving users a seamless photo experience.
2. **Mapbox Integration** — Add interactive maps to the listing detail page so users can see exact property locations and explore nearby attractions.
3. **Search & Filter** — Implement text search, price-range filters, and country/location dropdowns to help users find the perfect stay faster.
4. **Booking System** — Add date-range selection, availability calendars, and a reservation workflow so users can book stays directly on the platform.

---


## 👨‍💻 Author

Built with ❤️ as a full-stack web development project.

Feel free to fork this repository, raise issues, or submit pull requests!

---

<p align="center">
  <b>⭐ If you like this project, consider giving it a star on GitHub! ⭐</b>
</p>