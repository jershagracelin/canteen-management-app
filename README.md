# College Canteen Management System

A comprehensive canteen management system for your college featuring separate views for students and administrators.

## Features

### Student View (Public - No Login Required)
- **Real-time Status**: See which canteens are open or closed
- **Operating Hours**: View opening and closing times for all canteens
- **Live Updates**: Refresh button to get the latest status
- **Statistics Dashboard**: Quick overview of open/closed locations
- **All Locations**:
  - C2C Canteen
  - Apurva Canteen
  - Chillout 1
  - Chillout 2
  - Tea Time
  - Tea Express
  - Main Canteen
  - College Mess

### Admin Portal (Login Required)
- **Secure Gmail-based Authentication**: Only authorized canteen owners can login
- **Manage Status**: Toggle canteens open/closed with a simple switch
- **Update Timings**: Set opening and closing times for each canteen
- **AI Recommendations**: Get Google Gemini AI-powered insights on optimal operating hours
- **Track Changes**: See who updated what and when
- **Real-time Sync**: Changes immediately reflect on the student view

## Getting Started

### Adding Authorized Admins

1. Open `lib/auth-config.ts`
2. Add Gmail addresses to the `AUTHORIZED_ADMINS` array
3. Save the file

Example:
```typescript
export const AUTHORIZED_ADMINS = [
  "owner.c2c@gmail.com",
  "owner.apurva@gmail.com",
  "owner.maincanteen@gmail.com",
]
```

### Accessing the System

**Students**: Simply visit the homepage - no login required

**Canteen Owners**:
1. Click "Owner Login" button
2. Enter your authorized Gmail address
3. Access the admin dashboard to manage your canteen

### AI Recommendations

The admin dashboard includes AI-powered recommendations using Google Gemini. Click the "Get AI Insights" button to receive:
- Analysis of current operating hours
- Suggestions for optimal opening/closing times
- Recommendations based on student traffic patterns
- Efficiency improvements

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **UI**: shadcn/ui components with Tailwind CSS
- **AI**: Google Gemini via Vercel AI SDK
- **Authentication**: Gmail-based authorization system

## Security

- Only authorized Gmail addresses can access the admin portal
- All changes are tracked with timestamps and user information
- Student view is read-only - no modifications possible
