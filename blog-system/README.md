# Personal Blog System

A complete personal blog system built with React, Node.js, and MongoDB, containerized with Docker.

## Features

### User Authentication
- User registration (username, email, password)
- User login with JWT token
- Login status persistence with localStorage

### Article Management
- Create articles with title, summary, content (Markdown), cover image, tags
- Edit existing articles
- Delete articles (only by author)
- Article list with pagination, tag filtering, and sorting
- Article detail with Markdown rendering

### Comment System
- Add comments (logged-in users only)
- Comment list by article
- Delete comments (by author)

### Tag Management
- View all tags with usage counts
- Tag cloud on homepage

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite 6
- **UI Framework**: TailwindCSS 3
- **Routing**: React Router v6
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB
- **Authentication**: JWT + bcrypt
- **File Upload**: Multer
- **API Documentation**: Swagger UI
- **Containerization**: Docker + Docker Compose

## Project Structure

```
blog-system/
├── frontend/          # React frontend
├── backend/           # Node.js backend
├── docker-compose.yml # Docker Compose configuration
└── README.md
```

## Prerequisites

- Docker and Docker Compose installed
- Node.js 20+ (for development)

## Getting Started

### Running with Docker Compose

```bash
cd blog-system
docker-compose up -d
```

This will start three containers:
- MongoDB on port 27017
- Backend API on port 3001
- Frontend on port 5173

### Accessing the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001/api
- **Swagger Documentation**: http://localhost:3001/api-docs

### Development

#### Backend

```bash
cd backend
npm install
npm run dev
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts (with pagination, tag filtering)
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create a new post (requires auth)
- `PUT /api/posts/:id` - Update post (requires auth)
- `DELETE /api/posts/:id` - Delete post (requires auth)

### Comments
- `GET /api/posts/:id/comments` - Get comments for a post
- `POST /api/posts/:id/comments` - Add a comment (requires auth)
- `DELETE /api/posts/:id/comments/:commentId` - Delete comment (requires auth)

### Tags
- `GET /api/tags` - Get all tags
- `POST /api/tags` - Create a new tag

## Usage

1. Register a new user at http://localhost:5173/register
2. Login at http://localhost:5173/login
3. Create a new post at http://localhost:5173/create-post
4. View posts on the homepage or at http://localhost:5173/posts
5. Click on a post to view details and add comments

## License

MIT