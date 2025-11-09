# Discussion Forum Backend

Clean, modular Node.js backend for Learnato Discussion Forum.

## Structure
```
backend/
├── config/          # DB & Socket config
├── controllers/     # Business logic
├── models/          # Data models
├── routes/          # API routes
├── middleware/      # Custom middleware
├── scripts/         # DB init scripts
└── server.js        # Entry point
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env`:
```
DATABASE_URL=your_postgresql_url
PORT=5000
FRONTEND_URL=http://localhost:5173
```

3. Initialize database:
```bash
npm run init-db
```

4. Start server:
```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create post |
| GET | `/api/posts` | Get all posts |
| GET | `/api/posts/:id` | Get post with replies |
| POST | `/api/posts/:id/upvote` | Upvote post |
| POST | `/api/posts/:id/reply` | Add reply |
| PATCH | `/api/posts/:id/answered` | Mark as answered |

## WebSocket Events

- `new-post` - Broadcast new post
- `new-reply` - Notify post subscribers
- `post-updated` - Broadcast vote/answer updates
- `join-post` - Subscribe to post updates

## Docker

```bash
docker build -t forum-backend .
docker run -p 5000:5000 --env-file .env forum-backend
```
