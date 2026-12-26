# Tomato Live

Tomato Live is a food ordering and delivery backend built with Node.js, Express.js, and MongoDB.

## Technologies

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JWT (JSON Web Tokens) & bcryptjs
- **Architecture:** REST APIs

## Backend Modules

- Admin management
- User management
- Restaurant management
- Food management
- Cart management
- Order management
- Payment management
- Delivery management
- Delivery partner management
- Reviews

## Setup Instructions

1. **Clone this repository:**
   ```bash
   git clone https://github.com
   cd tomato-live-backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root and add your configuration:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Production Start

```bash
npm start
```

## Important

> **Warning:** Never share your database connection string, passwords, or JWT secrets publicly. Make sure `.env` is listed in your `.gitignore` file before pushing to GitHub.