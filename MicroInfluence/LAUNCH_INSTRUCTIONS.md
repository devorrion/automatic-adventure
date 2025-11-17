# InfluenceHub - Launch Instructions

## Prerequisites
1. Install Node.js (version 18 or higher) from https://nodejs.org/
2. Ensure npm is installed (comes with Node.js)

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Access the Application
Open your browser and navigate to http://localhost:3000

## Deployment Instructions

### For Production Build
```bash
npm run build
npm start
```

## Environment Variables
Create a `.env.local` file in the root directory with the following variables:
```
# Database
MONGODB_URI=your_mongodb_connection_string

# Authentication
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000

# Stripe (for payments)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key

# Social Media APIs
INSTAGRAM_CLIENT_ID=your_instagram_client_id
INSTAGRAM_CLIENT_SECRET=your_instagram_client_secret
```

## Next Steps for Full Launch

1. **Database Setup**: Connect to MongoDB Atlas
2. **Authentication**: Configure NextAuth.js with social providers
3. **Payment Integration**: Set up Stripe Connect for payouts
4. **Real-time Messaging**: Implement Socket.io or Firebase
5. **Search Functionality**: Integrate Elasticsearch or Algolia
6. **Image Storage**: Configure AWS S3 for media uploads
7. **Email Service**: Set up SendGrid or similar for notifications

## Support
For any issues, contact the development team or check the project documentation.