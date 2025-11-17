# InfluenceHub

A modern, highly responsive marketplace where brands can discover, hire, and manage micro-influencers.

## Project Overview

InfluenceHub is a platform that connects brands with micro-influencers for marketing campaigns. The platform provides tools for both brands and influencers to manage campaigns, communications, and payments.

## Tech Stack

- **Frontend**: Next.js (React) + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **Real-time**: Socket.io
- **Hosting**: Vercel (frontend), AWS/Railway (backend)

## Features

### For Brands
- Create and manage marketing campaigns
- Search and discover relevant influencers
- Communicate with influencers through built-in messaging
- Manage payments and track campaign performance

### For Influencers
- Create and manage service packages (gigs)
- Build and showcase a professional profile
- Receive and manage campaign requests
- Track earnings and performance metrics

### Admin Features
- User and content management
- Campaign and payment oversight
- Analytics and reporting dashboards
- Dispute resolution tools

## Project Structure

```
app/
  ├── api/              # API routes
  ├── auth/             # Authentication pages
  ├── dashboard/        # User dashboards
  │   ├── brand/        # Brand dashboard
  │   └── influencer/   # Influencer dashboard
  ├── influencer/[id]/  # Influencer profile pages
  ├── search/           # Search and discovery pages
  └── layout.tsx        # Root layout
components/             # Reusable UI components
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development Guidelines

- Mobile-first responsive design
- Consistent design system with Tailwind CSS
- TypeScript for type safety
- Component-based architecture
- RESTful API design

## Database Schema

The application uses MongoDB with the following collections:
- Users
- InfluencerProfiles
- Gigs/Packages
- Campaigns/Orders
- Messages
- Payments
- Reviews

## API Endpoints

Key API endpoints include:
- Authentication (register, login)
- Profile management
- Campaign creation and management
- Order and payment processing
- Messaging system
- Search functionality

## Deployment

The frontend is deployed on Vercel, and the backend can be deployed on AWS ECS/EKS or Railway.