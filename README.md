# Full Stack To-Do List Application

A full-stack To-Do List application built using React.js, Node.js, Express.js, and MongoDB. The application allows users to create, view, update, delete, search, and manage tasks.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- Axios
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- Mongoose
- Express Validator
- Helmet
- CORS

**Database**
- MongoDB Atlas

**Tools**
- VS Code
- Postman
- Git and GitHub
- Render
- Netlify

## Project Structure

```text
todo-list/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd todo-list
```

### 2. Backend Setup

```bash
cd TodoBackend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd TodoListFrontend
npm install


Start the frontend:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`


## Challenges Faced and Solutions

**1. MongoDB Connection**

Challenge: The application initially faced MongoDB connection errors because the database connection string was not loaded correctly.

Solution: Configured environment variables using dotenv and added database connection validation.

**2. API Integration**

Challenge: Connecting the React frontend with the Express backend and handling API responses.

Solution: Used Axios and created a separate API service file to manage HTTP requests.

**3. Data Synchronization**

Challenge: Ensuring that task changes were reflected immediately in the frontend.

Solution: Used React useState and updated the task list after successful API responses.

**4. Input Validation**

Challenge: Preventing empty or invalid task information.

Solution: Implemented Express Validator in the backend.

**5. Error Handling**

Challenge: Handling API failures and displaying meaningful messages.

Solution: Implemented centralized backend error handling and frontend error messages.

## Deployment

- Backend: Render
- Frontend: Netlify
- Database: MongoDB Atlas

## Author

Surbhi Choudhary

