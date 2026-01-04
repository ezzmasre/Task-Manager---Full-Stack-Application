# 📝 Task Manager - Full Stack Application

A modern, feature-rich task management application built with React and Node.js. Organize your tasks efficiently with a beautiful, responsive interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)
![Node.js](https://img.shields.io/badge/Node.js-16%2B-339933.svg)
![Express](https://img.shields.io/badge/Express-4.18.2-000000.svg)

## ✨ Features

- ✅ **Full CRUD Operations** - Create, read, update, and delete tasks
- 🔍 **Advanced Filtering** - Filter tasks by status and priority
- 🔎 **Real-time Search** - Search tasks by title or description
- 📊 **Status Management** - Track tasks through Pending → In Progress → Completed
- 🎯 **Priority Levels** - Organize with Low, Medium, and High priorities
- 🎨 **Modern UI/UX** - Beautiful gradient design with smooth animations
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- ⚡ **Fast & Efficient** - Built with Vite for lightning-fast development

## 🚀 Demo

![Task Manager Demo](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Task+Manager+Demo)

## 🛠️ Tech Stack

### Frontend
- **React 18.2** - Modern UI library
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **Lucide React** - Beautiful icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Fast, minimalist web framework
- **CORS** - Cross-origin resource sharing
- **Nodemon** - Auto-restart development server

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ezzmasre/task-manager.git
cd task-manager
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
echo "PORT=5000" > .env

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install dependencies
npm install

# Install Tailwind CSS v3
npm install -D tailwindcss@3.4.1 postcss@8.4.33 autoprefixer@10.4.17

# Start the frontend development server
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Open the Application

Visit `http://localhost:5173` in your browser and start managing your tasks!

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── server.js           # Express server and API routes
│   ├── package.json        # Backend dependencies
│   └── .env               # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── main.jsx       # Application entry point
│   │   └── index.css      # Global styles with Tailwind
│   ├── index.html         # HTML template
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.js     # Vite configuration
│   ├── tailwind.config.js # Tailwind CSS configuration
│   └── postcss.config.js  # PostCSS configuration
│
└── README.md              # Project documentation
```

## 🎯 API Endpoints

### Tasks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/tasks` | Get all tasks (with optional filters) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/health` | Health check endpoint |

### Query Parameters

- `status` - Filter by status (pending, in-progress, completed)
- `priority` - Filter by priority (low, medium, high)
- `search` - Search in title and description

### Example Requests

```bash
# Get all tasks
curl http://localhost:5000/api/tasks

# Filter by status
curl http://localhost:5000/api/tasks?status=completed

# Search tasks
curl http://localhost:5000/api/tasks?search=meeting

# Create a task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","description":"Task description","priority":"high"}'
```

## 🎨 Features Showcase

### Task Creation
Create tasks with title, description, and priority level.

### Status Management
- **Pending** - Newly created tasks
- **In Progress** - Tasks currently being worked on
- **Completed** - Finished tasks

### Priority Levels
- 🔴 **High** - Urgent tasks requiring immediate attention
- 🟡 **Medium** - Important tasks with moderate urgency
- 🟢 **Low** - Tasks that can be done when time permits

### Filtering & Search
- Filter tasks by status and priority
- Real-time search across title and description
- Instant results as you type

## 🔐 Environment Variables

### Backend (.env)

```env
PORT=5000
```

## 🚢 Deployment

### Deploy Backend (Railway)

1. Create account on [Railway](https://railway.app/)
2. Connect your GitHub repository
3. Deploy the `backend` folder
4. Set environment variable `PORT=5000`

### Deploy Frontend (Vercel)

1. Create account on [Vercel](https://vercel.com/)
2. Connect your GitHub repository
3. Set root directory to `frontend`
4. Update `API_URL` in `App.jsx` to your backend URL
5. Deploy

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 🐛 Bug Reports

If you discover a bug, please create an issue on GitHub with:
- Bug description
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Ezz Masre**

- GitHub: [@ezzmasre](https://github.com/ezzmasre)
- Email: ezzmasre2002@gmail.com

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI Library
- [Vite](https://vitejs.dev/) - Build Tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Express.js](https://expressjs.com/) - Backend Framework
- [Lucide Icons](https://lucide.dev/) - Icon Library

## 📸 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Dashboard+View)

### Task Creation
![Create Task](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Create+Task+Form)

### Task Management
![Task List](https://via.placeholder.com/800x400/4F46E5/FFFFFF?text=Task+List+View)

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] File attachments
- [ ] Dark mode toggle
- [ ] Task comments and collaboration
- [ ] Email notifications
- [ ] Export tasks to CSV/PDF
- [ ] Mobile app (React Native)

## 💬 Support

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Email me at ezzmasre2002@gmail.com

---

<div align="center">

### ⭐ Star this repository if you find it helpful!

Made with ❤️ by [Ezz Masre](https://github.com/ezzmasre)

</div>
