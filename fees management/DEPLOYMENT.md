# Deployment Guide

## GitHub Pages (Frontend)
1. Push code to GitHub repository
2. Go to Settings > Pages
3. Select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Your frontend will be available at: `https://username.github.io/repository-name`

## Render.com (Backend)
1. Create account on render.com
2. Connect your GitHub repository
3. Create new Web Service
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variable: `MONGODB_URI` with your MongoDB connection string
7. Deploy and get your backend URL

## Update Frontend
Frontend URL: https://karmakarsharmila40.github.io/fees-management/
Backend URL: https://fees-management-backend.onrender.com