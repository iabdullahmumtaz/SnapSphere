# SnapSphere

Instagram-inspired social app with photo posts, likes, comments, and 24-hour stories.

## Features

- User registration with unique username
- Image posts with captions (multipart upload)
- Like/unlike and comment on posts
- Stories with 24h TTL and purge job
- Multi-page UI: feed, profile, auth

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Backend  | TypeScript, Node.js, Express, Mongoose |
| Uploads  | Multer                  |
| Frontend | TypeScript, React, Vite, React Router |

## Ports

| Service | Port |
|---------|------|
| UI      | 5021 |
| API     | 6021 |

## Quick Start

```bash
cp .env.example .env
cd backend && npm install
cd ../frontend && npm install
```

Terminal 1: `cd backend && npm run dev`  
Terminal 2: `cd frontend && npm run dev`

- **UI:** http://localhost:5021
- **API:** http://localhost:6021

## Project Structure

```
SnapSphere/
├── backend/          # Express API
├── frontend/         # React social UI
├── docker-compose.yml
└── .env.example
```

## License

MIT
