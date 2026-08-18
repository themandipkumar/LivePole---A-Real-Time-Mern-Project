# 🗳️ LivePoll – Real-Time Polling Application
A full-stack real-time polling application built with the **MERN Stack** and **Socket.IO**. LivePoll enables users to create polls, vote instantly, and watch results update live without refreshing the page.

## 🚀 Live Demo

**Frontend:** *Coming Soon*
**Backend API:** *Coming Soon*

---

## ✨ Features

* 📝 Create custom polls with multiple options
* ⚡ Real-time voting using Socket.IO
* 📊 Live vote count updates for all connected users
* 📱 Fully responsive and modern UI
* 🗑️ Delete polls
* 🔄 Instant synchronization across multiple clients
* 🌐 RESTful API with Express.js
* 🗄️ MongoDB database integration
* ⚙️ Environment variable configuration
* 🚀 Ready for deployment on Render

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* CSS3
* Axios / Fetch API
* Socket.IO Client

### Backend

* Node.js
* Express.js
* Socket.IO
* MongoDB
* Mongoose
* CORS
* dotenv

### Development Tools

* Nodemon
* Git & GitHub
* VS Code
* Postman

---

## 📁 Project Structure

```text
Live-Poll/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── package.json
├── .gitignore
└── README.md
```
## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/live-poll.git
```

```bash
cd live-poll
```

---

### 2. Install Root Dependencies

```bash
npm install
```

---

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

---

### 4. Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## 🔐 Environment Variables

Create a **.env** file inside the **server** directory.

```env
PORT=4000

MONGO_URI=your_mongodb_connection_string

NODE_ENV=development
```

If you're using environment variables in the frontend, create another **.env** file inside the **client** directory.

Example (Vite):

```env
VITE_BACKEND_URL=http://localhost:4000
```

---

## ▶️ Running the Application

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm start
```

*or*

```bash
npm run dev
```

depending on your frontend setup.

---

## 📡 API Endpoints

| Method | Endpoint         | Description       |
| ------ | ---------------- | ----------------- |
| GET    | `/api/polls`     | Get all polls     |
| GET    | `/api/polls/:id` | Get a single poll |
| POST   | `/api/polls`     | Create a poll     |
| DELETE | `/api/polls/:id` | Delete a poll     |

---

## 🔄 Real-Time Events

### Client → Server

* Join Poll Room
* Submit Vote

### Server → Client

* Poll Updated

---

## 📸 Screenshots

Add screenshots of:

* Home Page
* Create Poll Page
* Live Voting
* Poll Results

---

## 🚀 Deployment

This application can be deployed using:

* Render
* MongoDB Atlas
* GitHub

---

## 📚 What I Learned

While building this project, I gained hands-on experience with:

* MERN Stack development
* Real-time communication using Socket.IO
* REST API development
* MongoDB & Mongoose
* React Hooks
* State Management
* Express Routing
* Environment Variables
* Git & GitHub Workflow
* Debugging production and deployment issues

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push your branch
5. Open a Pull Request

---

## Future Improvements

- User authentication with JWT
- User-specific poll management
- Role-based authorization
- Poll analytics dashboard

## 👨‍💻 Author

**Mandip Kumar**

Full Stack MERN Developer

GitHub: https://github.com/your-username

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

It motivates me to build and share more open-source projects.

Thank You 