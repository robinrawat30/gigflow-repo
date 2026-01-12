# GigFlow 🚀

**GigFlow** is a premium freelance marketplace platform designed to connect clients with top-tier talent seamlessly. Built with a modern tech stack, it offers real-time interactions, a sleek user interface, and robust functionality for managing gigs and bids.

## 🌟 Features

*   **Modern & Aesthetic UI**: Built with **React** and **TailwindCSS**, featuring a clean, responsive design.
*   **Real-time Updates**: Powered by **Socket.io** for instant notifications and bid updates.
*   **Secure Authentication**: JWT-based authentication system for secure login and registration.
*   **Gig Management**: comprehensive tools for posting, browsing, and managing gigs.
*   **Bidding System**: Interactive bidding functionality for freelancers.

## 🛠️ Tech Stack

### Client
*   **Framework**: React (Vite)
*   **Styling**: TailwindCSS
*   **State/Routing**: React Router DOM, Context API
*   **Real-time**: Socket.io Client

### Server
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MongoDB (Mongoose)
*   **Authentication**: JSON Web Token (JWT), bcryptjs
*   **Real-time**: Socket.io

## 📂 Project Structure

```bash
GigFlow/
├── client/         # Frontend React application
├── server/         # Backend Express API and Socket.io server
└── README.md       # Project documentation
```

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
*   Node.js (v14+ recommended)
*   MongoDB (make sure your local instance is running, or use Atlas)

### 1. Backend Setup (Server)

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gigflow
JWT_SECRET=your_super_secret_key
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the development server:

```bash
npm run dev
```
*The server will run on `http://localhost:5000`*

### 2. Frontend Setup (Client)

Open a new terminal, navigate to the client directory and install dependencies:

```bash
cd client
npm install
```

Start the client development server:

```bash
npm run dev
```
*The client will run on `http://localhost:5173`*

## 📜 Scripts

**Server**
*   `npm run dev`: Runs the server in watch mode (using node --watch or nodemon).
*   `npm start`: Runs the server in production mode.

**Client**
*   `npm run dev`: Starts the Vite development server.
*   `npm run build`: Builds the app for production.
*   `npm run preview`: Previews the production build locally.

## 🤝 Contributing
1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.
