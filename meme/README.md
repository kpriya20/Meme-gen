# MemeVerse - Advanced Full-Stack Meme Engine & Canvas Editor

MemeVerse is a professional, portfolio-quality, full-stack Meme platform engineered using the MERN concept (without database dependency, leveraging in-memory caches and localStorage). It allows users to browse trending memes scraped in real-time from Reddit subreddits, select templates (or upload custom ones), add draggable texts, configure font styling, and download high-definition PNG meme creations.

Designed as a showcase for a B.Tech CSE portfolio and internship application.

## 🚀 Features

1. **Reddit Meme Scraper API**: Real-time integration with Reddit JSON APIs. Includes in-memory caching with a 10-minute TTL to reduce latency and throttle risks.
2. **Interactive Meme Editor**: Draggable absolute percentage-positioned text boxes, custom fonts (Outfit, Inter, Impact), color pickers, and stroke customization.
3. **HD Canvas Export Engine**: Proportional font-scaling math that outputs high-resolution PNGs regardless of device screen size.
4. **Usage Analytics Dashboard**: Session tracking for total memes viewed, generated, and favorites saved.
5. **Dark Mode & Glassmorphic UI**: High-fidelity translucent components, backdrop-blurs, glowing neon orbs, and layout grids built on Tailwind CSS.
6. **Advanced UX Components**: Infinite scrolling feed, skeleton card loaders, toast notification pipelines, and responsive mobile-drawer views.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (v18), Vite, React Router, Tailwind CSS, Lucide Icons, Axios, Canvas Confetti.
- **Backend**: Node.js, Express.js, Axios, Express Rate Limit, Dotenv.
- **Data Persistence**: LocalStorage (favorites, theme states, session analytics).
- **Caching**: In-memory Map cache.

---

## 📁 Project Structure

```
meme/
├── backend/
│   ├── src/
│   │   ├── cache/       # In-memory cache implementation
│   │   ├── controllers/ # Express route controllers
│   │   ├── middleware/  # Error handlers & rate limiters
│   │   ├── routes/      # Express API routers
│   │   ├── services/    # Reddit API integrations
│   │   └── app.js       # Main server entrypoint
│   ├── .env             # Backend environment configs
│   └── package.json     # Dependencies & Scripts
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Toast, Navbar, MemeCard, MemeEditor
│   │   ├── context/     # Global state & theme management
│   │   ├── layouts/     # Glassmorphic layout wrapper
│   │   ├── pages/       # Home, Generator, Trending, Favorites, About
│   │   ├── services/    # Axios API mappings
│   │   ├── index.css    # Core stylesheets & Tailwind imports
│   │   └── main.jsx     # Root rendering script
│   ├── .env             # Frontend API mappings
│   ├── tailwind.config.js # Extended theme colors & animations
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── package.json     # Frontend dependencies
```

---

## 📥 Installation & Running Locally

Ensure you have [Node.js](https://nodejs.org) installed on your system.

### 1. Running the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173
   ```
4. Spin up the local API server:
   ```bash
   npm run dev
   ```
   *The server will start on [http://localhost:5000](http://localhost:5000).*

### 2. Running the Frontend
1. Open another terminal and navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `frontend/` directory:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:5173](http://localhost:5173) in your web browser.*

---

## 📡 API Endpoints (Backend)

- `GET /health` - Server health check status.
- `GET /api/memes` - Fetch memes from standard subreddits (r/memes, r/dankmemes, r/me_irl).
- `GET /api/memes/:subreddit` - Fetch memes from a custom subreddit (e.g. `r/wholesomememes`).
- `GET /api/memes/:subreddit/:count` - Fetch a specific count of memes from a custom subreddit (max 50).
- `GET /api/memes/random/:count` - Fetch a custom count of shuffled memes from standard subreddits.

---

## ☁️ Deployment Ready

### Frontend (Vercel)
The React client is structured for instant deployments to Vercel. 
Create a `vercel.json` in the frontend root if needed, or simply configure the **Build Command** as `npm run build` and **Output Directory** as `dist` in the Vercel dashboard.

### Backend (Render / Railway)
The Node/Express API runs dynamically using port environment variables. Configure the web service with:
- Build command: `npm install`
- Start command: `node src/app.js`
- Set `NODE_ENV=production` and `CLIENT_URL` mapping to the deployed Vercel domain.
