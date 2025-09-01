# APM Fee Management System

## Live Demo
- **Frontend**: GitHub Pages
- **Backend**: Render.com + MongoDB Atlas

## Local Development
1. Install dependencies: `npm install`
2. Start server: `npm start`
3. Open `fees_management.html`

## Deployment
See `DEPLOYMENT.md` for GitHub Pages + Render.com setup.

## Admin Login
- Email: admin@apm.edu
- Password: admin123

## Features

- **Student Management**: Add, edit, delete students
- **Fee Tracking**: Track entrance and tuition fees
- **Receipt Generation**: Generate and print receipts
- **WhatsApp Integration**: Send messages and receipts
- **AI Assistant**: Smart Q&A system
- **Analytics Dashboard**: Real-time insights

## Database
- MongoDB Atlas cloud database
- Real-time data synchronization

## API Endpoints

- `POST /api/admin/login` - Admin authentication
- `POST /api/student/login` - Student authentication
- `GET /api/students` - Get all students
- `POST /api/students` - Add new student
- `PUT /api/students/:id/fees` - Update student fees

## Architecture
- **Frontend**: HTML/CSS/JS (GitHub Pages)
- **Backend**: Node.js/Express (Render.com)
- **Database**: MongoDB Atlas

## Features
- Cloud-based data storage
- Real-time updates
- Mobile responsive
- WhatsApp integration
- Receipt generation