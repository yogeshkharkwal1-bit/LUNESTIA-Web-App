# LUNESTIA — Hotel & Stay Discovery

LUNESTIA is a server-rendered accommodation discovery and property-listing web application. Visitors can browse hotel and stay listings, view property details, and read reviews; registered users can publish and manage their own listings and contribute reviews. It is built as a learning/full-stack project around the core flow of discovering and sharing places to stay.

## Features

- **Browse stays:** View listing cards with photos, location, country, and nightly price.
- **Listing details:** Open a stay to see its description, host, price, location, and reviews.
- **Property management:** Signed-in users can create listings, edit or delete their own listings, and upload or replace listing photos.
- **Accounts and sessions:** Sign up, log in, and log out using local username/password authentication. Unauthenticated users are redirected to log in before protected actions.
- **Reviews:** Signed-in users can submit a 1–5 star rating and comment. Review authors can remove their own reviews.
- **Validation and feedback:** Joi validates listing and review submissions; Bootstrap form validation and flash messages provide user feedback.
- **Responsive interface:** EJS layouts and shared navigation/footer render the site, with mobile and desktop navigation patterns.
- **Sample data:** `init/data.js` provides example property listings for local/demo use.

> **Feature status:** The listings page includes category controls and the navigation includes search forms, but the current listing controller does not apply the search query or persist/use listing categories for filtering. The footer newsletter form also has no matching subscription route yet. These UI elements should not be treated as completed backend features.

## Technology Stack

### Frontend

- **EJS** templates rendered on the server, with **EJS-Mate** layouts and partials
- **CSS** for the custom LUNESTIA design
- **Bootstrap 5.3** for responsive layout and UI utilities
- **Vanilla JavaScript** for client-side form validation, mobile navigation, and listing category UI
- **Font Awesome** icons and the Plus Jakarta Sans web font

### Backend

- **Node.js** with **Express 5** (CommonJS)
- Express routers and controller modules for listings, reviews, and user accounts
- **Passport.js** with `passport-local` and `passport-local-mongoose` for authentication
- **express-session** with **connect-mongo** for persistent sessions
- **Joi** validation middleware and centralized Express error handling
- **Multer** with `multer-storage-cloudinary` for listing image uploads

### Database and file storage

- **MongoDB** accessed through **Mongoose**
- Mongoose models: `User`, `Listing`, and `Review`; listings reference their owner and reviews, and reviews reference their author
- **Cloudinary** stores uploaded listing images; MongoDB stores their Cloudinary URL and filename

## How the application works

`app.js` connects to MongoDB, configures EJS, sessions, flash messages, and Passport, then mounts the application routers. The route modules in `routes/` apply authentication, ownership, upload, and Joi-validation middleware before handing requests to controllers in `controllers/`. Controllers use Mongoose models in `model/` to read or update data and render templates in `views/`. Uploaded images are sent to Cloudinary through `cloudConfig.js`; session data is stored in MongoDB through `connect-mongo`.

## Project Structure

```text
.
├── app.js                 # Express application setup and database connection
├── cloudConfig.js         # Cloudinary and Multer storage configuration
├── controllers/           # Listing, review, and account request handlers
├── init/                  # Sample listing data and database seeding script
├── middleware.js          # Authentication, ownership, and request validation
├── model/                 # Mongoose User, Listing, and Review models
├── public/                # Static CSS and browser-side JavaScript
├── routes/                # Express routes for listings, reviews, and users
├── schema.js              # Joi schemas for listing and review input
├── utils/                 # Async wrapper and custom Express error class
└── views/                 # EJS pages, layouts, and shared partials
```

## Getting Started

### Prerequisites

- Node.js and npm (the `package.json` currently specifies Node.js `v26.8.2`)
- A MongoDB connection string (local MongoDB or MongoDB Atlas)
- A Cloudinary account for listing image uploads

### 1. Install dependencies

```bash
git clone https://github.com/yogeshkharkwal1-bit/LUNESTIA-Web-App.git
cd LUNESTIA-Web-App
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root. Do not commit this file or share its secrets.

```env
MONGODB_URL=mongodb+srv://<username>:<password>@<cluster>/<database>
SESSION_SECRET=replace-with-a-long-random-secret
CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

`app.js` loads `.env` automatically outside production. In production, configure these variables in the hosting provider's environment settings.

### 3. Start the server

```bash
node app.js
```

The application listens on **port 8000**. Open [http://localhost:8000/listings](http://localhost:8000/listings).

There is currently no `start` script in `package.json`; use `node app.js` unless a script is added.

### Optional: load demo listings

```bash
node -r dotenv/config init/index.js
```

> **Warning:** The seed script runs `Listing.deleteMany({})` before inserting sample data, so it removes all existing listings in the configured database. Use it only with a disposable development database or after backing up data.

## Main Routes

| Method | Route | Purpose | Access |
| --- | --- | --- | --- |
| `GET` | `/listings` | Browse all stays | Public |
| `GET` | `/listings/:id` | View a listing and its reviews | Public |
| `GET` | `/signup`, `POST` | Display registration form / create an account | Public |
| `GET` | `/login`, `POST` | Display login form / authenticate | Public |
| `GET` | `/logout` | Log out | Signed-in user |
| `GET` | `/listings/new`, `POST /listings` | Display form / create a listing | Signed-in user |
| `GET` | `/listings/:id/edit` | Edit a listing | Listing owner |
| `PUT` | `/listings/:id` | Update a listing | Listing owner |
| `DELETE` | `/listings/:id` | Delete a listing | Listing owner |
| `POST` | `/listings/:id/reviews` | Add a review | Signed-in user |
| `DELETE` | `/listings/:id/reviews/:reviewId` | Delete a review | Review author |

## Validation and Security Notes

- Keep `.env` out of version control; `.gitignore` already excludes it and `node_modules/`.
- Use a unique, strong `SESSION_SECRET` and credentials with limited access for MongoDB and Cloudinary.
- Listing and review inputs are validated on the server with Joi, and edit/delete routes check listing ownership.
- The current `npm test` command is only a placeholder that exits with an error; automated tests have not been configured yet.

## Contributing

Contributions are welcome. Before opening a pull request, describe the change, test the affected user flow locally, and avoid committing credentials, database data, or generated dependencies. Useful next steps include implementing server-side search and category filtering, adding tests, and adding a real subscription endpoint or removing the newsletter form until supported.

## License

The repository currently declares the **ISC** license in `package.json`. Please refer to the repository's license file if one is added; no separate license file was present when this README was prepared.
