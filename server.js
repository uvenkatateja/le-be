require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createServer } = require('http');
const initSocket = require('./config/socket');
const socketMiddleware = require('./middleware/socketMiddleware');
const postRoutes = require('./routes/posts');
const aiRoutes = require('./routes/ai');

const app = express();
const httpServer = createServer(app);
const io = initSocket(httpServer);

app.use(cors());
app.use(express.json());
app.use(socketMiddleware(io));

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/posts', postRoutes);
app.use('/api/ai', aiRoutes);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`✓ Server running on port ${PORT}`));
