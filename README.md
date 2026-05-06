# 🛡️ AuthMaster - Secure Authentication Portal

AuthMaster is a premium, lightweight authentication application built using **Vanilla JavaScript**, **Tailwind CSS**, and the **FreeAPI** Authentication Module. It demonstrates a complete frontend authentication flow including registration, login, session management via cookies, and secure profile access.

## ✨ Features

- **🚀 Premium UI**: Sleek dark mode design with glassmorphism, smooth animations, and responsive layout.
- **🔐 Secure Auth**: Complete implementation of Login, Register, and Logout.
- **🍪 Session Management**: Uses browser cookies and `credentials: "include"` for persistent sessions.
- **⚡ Real-time Feedback**: Loading spinners, disabled button states, and a custom toast notification system.
- **🛠️ Developer Ready**: Built with Vite for a fast development experience and easy proxy configuration to bypass CORS.

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide Icons
- **Build Tool**: Vite
- **API**: FreeAPI Authentication Module

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files.
2. Open your terminal in the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
   *Note: If you don't have a `node_modules` folder, simply running the dev command below will use `npx` to handle it.*

### Running the App

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5174`.

## 📂 Project Structure

```text
Authentication App/
├── index.html      # Main entry point and SPA structure
├── style.css       # Custom animations and refinements
├── app.js          # Core logic and API interaction
├── vite.config.js  # Proxy configuration for CORS
└── package.json    # Scripts and dependencies
```

## 🧠 Key Learnings

- **CORS Handling**: Using a Vite proxy (`/api`) to communicate with a remote API that requires credentials.
- **Session Auth**: Handling HTTP-only cookies in a frontend application.
- **SPA Logic**: Managing multiple "views" within a single HTML file without a heavy framework.

