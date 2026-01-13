# GigFlow - Freelance Marketplace

GigFlow is a full-stack freelance marketplace application where clients can post jobs (gigs) and freelancers can bid on them. It features real-time notifications, secure authentication, and a modern UI.

## Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS
- Context API
- Socket.io Client

**Backend:**
- Node.js
- Express.js
- MongoDB (Mongoose)
- Socket.io (Real-time updates)
- JWT Authentication (HttpOnly Cookies)

## Project Structure

- `client/`: Frontend React application.
- `server/`: Backend Node.js/Express application.

## Getting Started

### Prerequisites
- Node.js installed.
- MongoDB instance (local or Atlas).

### Installation

1.  **Clone the repository** (if applicable).

2.  **Server Setup:**
    ```bash
    cd server
    npm install
    ```
    - Create a `.env` file in `server/` based on `.env.example`.
    - Add your `MONGO_URI` and `JWT_SECRET`.

3.  **Client Setup:**
    ```bash
    cd client
    npm install
    ```

### Running the Application

You need to run both the backend and frontend terminals.

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```
*Server runs on port 5000 by default.*

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```
*Frontend runs on http://localhost:5173.*

## Features
- **User Authentication**: Secure Sign-up and Login.
- **Gig Management**: Post and browse gigs.
- **Bidding System**: Freelancers can place bids.
- **Hiring Logic**: Clients can hire freelancers, rejecting other bids automatically.
- **Real-time Notifications**: Freelancers get notified instantly when hired.
