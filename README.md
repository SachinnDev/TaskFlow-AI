# TaskFlow AI – AI-Powered Project Management Tool

TaskFlow AI is a full-stack project management application inspired by Trello. It allows users to organize projects, manage tasks through customizable boards, and gain actionable insights using AI-powered board summaries.

Live Link: https://taskflow-ai-kappa-two.vercel.app/

## Features

- **User Authentication:** Secure signup and login using JWT and password hashing with bcrypt.
- **Board Management:** Create, edit, view, and delete project boards.
- **List Management:** Create, rename, and delete lists within boards.
- **Task Management:** Create, edit, and delete tasks with descriptions, priorities, and due dates.
- **Drag and Drop:** Move tasks between lists using an interactive drag-and-drop interface.
- **Data Persistence:** Store boards, lists, and tasks in MongoDB.
- **User Authorization:** Users can access and manage only their own boards and associated tasks.
- **AI Board Summary:** Generate project insights, analyze priorities, identify potential bottlenecks, and receive actionable recommendations using Google Gemini.
- **AI Retry Handling:** Automatically retry temporary Gemini API failures.
- **Responsive UI:** Clean interface designed for desktop and mobile screens.

## Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- DaisyUI
- Axios
- React Router
- dnd-kit
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)
- bcryptjs
- REST APIs

### AI Integration

- Google Gemini API
- `@google/genai`

## Project Structure

```text
TaskFlow-AI/
├── client/
│   └── src/
│       ├── components/
│       │   ├── ai/
│       │   ├── board/
│       │   ├── cards/
│       │   ├── layout/
│       │   └── lists/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── services/
│       └── utils/
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB database
- Google AI Studio API key

### 1. Clone the Repository

```bash
git clone https://github.com/SachinnDev/TaskFlow-AI.git

cd TaskFlow-AI
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## API Endpoints

All board, list, card, and AI endpoints require JWT authentication.

### Authentication

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | `/api/auth/signup` | Register a new user   |
| POST   | `/api/auth/login`  | Login and receive JWT |

### Boards

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | `/api/boards`     | Get user's boards |
| GET    | `/api/boards/:id` | Get board details |
| POST   | `/api/boards`     | Create a board    |
| PUT    | `/api/boards/:id` | Update a board    |
| DELETE | `/api/boards/:id` | Delete a board    |

### Lists

| Method | Endpoint         | Description   |
| ------ | ---------------- | ------------- |
| POST   | `/api/lists`     | Create a list |
| PUT    | `/api/lists/:id` | Update a list |
| DELETE | `/api/lists/:id` | Delete a list |

### Cards

| Method | Endpoint              | Description               |
| ------ | --------------------- | ------------------------- |
| POST   | `/api/cards`          | Create a card             |
| PUT    | `/api/cards/:id`      | Update a card             |
| DELETE | `/api/cards/:id`      | Delete a card             |
| PATCH  | `/api/cards/:id/move` | Move a card between lists |

### AI

| Method | Endpoint                          | Description                  |
| ------ | --------------------------------- | ---------------------------- |
| POST   | `/api/ai/boards/:boardId/summary` | Generate an AI board summary |

## AI Board Summary

TaskFlow AI integrates Google's Gemini API to analyze project board data.

The AI feature provides:

- Overall project progress overview
- Task analysis
- Priority insights
- Potential bottlenecks
- Three actionable recommendations

The backend fetches board data from MongoDB and sends it to Gemini for analysis. A retry mechanism handles temporary API availability issues.

## Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected API routes verify user identity.
- Board ownership is checked before allowing access or modifications.
- Environment variables are excluded from version control.

Never commit `.env` files or expose API keys publicly.

## Future Improvements

- Team collaboration with owner/member/viewer roles
- Task filtering, search, and advanced sorting
- Advanced AI-powered project analytics

## Author

**Sachin Kumar Ojha**

- GitHub: [SachinnDev](https://github.com/SachinnDev)
- LinkedIn: [Sachin Ojha](https://www.linkedin.com/in/sachin-ojha-1585a2296/)

---

Built with React, Node.js, MongoDB, and Google Gemini AI.
