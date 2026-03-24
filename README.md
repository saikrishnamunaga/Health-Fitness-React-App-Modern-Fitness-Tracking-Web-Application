# HTML Project with Backend

This is a complete web application with frontend and backend components.

## Project Structure

```
html/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # Frontend JavaScript
└── backend/
    ├── server.js       # Express server
    ├── package.json    # Backend dependencies
    └── README.md       # Backend documentation
```

## Frontend

The frontend consists of:
- **index.html** - Responsive HTML5 structure with navigation, hero section, services, and contact form
- **styles.css** - Modern CSS with animations, responsive design, and gradient effects
- **script.js** - JavaScript for smooth scrolling, form submission, and backend API integration

### Features
- Responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Contact form with validation
- Backend API integration

## Backend

Node.js Express server providing REST API endpoints.

### Setup Instructions

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will run on `http://localhost:5000`

### API Endpoints

#### Health Check
- `GET /api/health` - Check if server is running

#### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/:id` - Get a specific message
- `POST /api/messages` - Create a new message
  - Body: `{ name, email, message }`
- `DELETE /api/messages/:id` - Delete a message

#### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
  - Body: `{ name, email }`

### Example API Requests

**Send a message:**
```bash
curl -X POST http://localhost:5000/api/messages \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "john@example.com", "message": "Hello!"}'
```

**Create a user:**
```bash
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane", "email": "jane@example.com"}'
```

## Running the Project

1. Open a terminal and navigate to the `backend` folder
2. Run `npm install` to install dependencies
3. Run `npm start` to start the server
4. Open `index.html` in your browser to see the frontend
5. Fill out the contact form - it will send data to the backend

## Technologies Used

### Frontend
- HTML5
- CSS3 (Flexbox, Grid, Gradients)
- Vanilla JavaScript (Fetch API)

### Backend
- Node.js
- Express.js
- CORS (for cross-origin requests)
- Body-parser (for JSON parsing)

## Notes

- The backend uses in-memory storage. For production, integrate a database like MongoDB or PostgreSQL
- CORS is enabled to allow frontend-backend communication
- The frontend checks backend health on page load and handles offline mode gracefully
