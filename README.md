# E-Commerce Admin Dashboard

A server-side rendered (SSR) administrative dashboard for managing products in an e-commerce system, built with Next.js 15, MongoDB, and NextAuth.js.

## Features
- **Server-Side Rendering (SSR)**: Optimized for performance and SEO.
- **Product Management**: Create, Read, Update, Delete (CRUD) products.
- **Dashboard**: Sales overview and charts.
- **Authentication**: Secure admin login and protected routes.
- **Image Upload**: Integrated with Cloudinary.
- **Premium UI**: Built with Shadcn UI and Tailwind CSS.
- **Admin Onboarding**: Secure flow to create the first admin.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Database**: MongoDB (Mongoose)
- **Auth**: NextAuth.js
- **Styling**: Tailwind CSS, Shadcn UI
- **Forms**: React Hook Form, Zod
- **Charts**: Recharts

## Setup Instructions

1. **Clone the repository.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI="mongodb://localhost:27017/ecommerce-admin-dashboard"
   NEXTAUTH_SECRET="your_secret"
   NEXTAUTH_URL="http://localhost:3000"
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   ADMIN_REGISTRATION_SECRET="secure-onboarding-token"
   ```
4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
5. **Create First Admin:**
   Visit `http://localhost:3000/admin-setup/secure-onboarding-token` to register an admin account.
6. **Access Dashboard:**
   Visit `http://localhost:3000/admin` and log in.

## Scripts
- `npm run dev`: Start development server.
- `npm run build`: Build for production.
- `npm start`: Start production server.
