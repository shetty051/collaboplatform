# Collabo Platform: Production Deployment Guide

The Collabo platform is a modern, collaborative storytelling ecosystem split into three core packages managed within a Turborepo monorepo:

- **api**: An Express.js backend serving as the central engine for authentication, story management, interaction analytics, and collaboration requests.
- **collabowrite**: A React frontend portal designed for authors to write, manage manuscripts, invite co-authors, and monitor analytics.
- **collaboread**: A React frontend portal designed for readers to browse published stories, read them, and provide star ratings.

## Application Interlinking

The `collabowrite` and `collaboread` frontends are independent single-page applications. They both communicate securely with the central `api` backend over HTTP. 

In development, they connect to `http://localhost:5001`. In production, the frontends use environment variables to dynamically resolve the hosted URL of the backend API. The backend strictly filters incoming requests through CORS, only allowing requests originating from the domains of the deployed frontends.

## Environment Variables

To securely run the application, configure the following environment variables across your hosting platforms.

### Frontend Configurations (Vercel, Netlify, etc.)
Set these within the deployment settings of the `collabowrite` and `collaboread` projects:

- `VITE_API_BASE_URL`: The full URL pointing to your deployed `api` backend (e.g., `https://api.collaboplatform.com/api`).

### Backend Configuration (Render, Railway, Heroku, etc.)
Set these within the deployment settings of the `api` service:

- `MONGO_URI`: The connection string for your MongoDB instance (e.g., MongoDB Atlas).
- `PORT`: The listener port for the Express server (defaults to 5001 if omitted).
- `ALLOWED_ORIGINS`: A comma-separated list of approved frontend domain URLs permitted to communicate with the backend via CORS (e.g., `https://write.collaboplatform.com,https://read.collaboplatform.com`).
- `JWT_SECRET`: A secure, cryptographically strong random string used to sign and verify JSON Web Tokens for author sessions.

## Build Process

This monorepo utilizes Turborepo to cache and efficiently build all applications. To run the production build across all packages simultaneously, execute the following command from the root directory:

```bash
npm run build
```

This triggers the underlying `turbo run build` command defined in the root `package.json`.
