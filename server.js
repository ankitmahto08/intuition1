import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import API handlers
import hintsHandler from './api/hints.js';
import explainHandler from './api/explain.js';
import bugsHandler from './api/bugs.js';
import complexityHandler from './api/complexity.js';
import testcasesHandler from './api/testcases.js';

dotenv.config(); // Load .env file variables

const app = express();
const port = process.env.PORT || 3000;

app.use(cors()); // Enable CORS for all origins during development
app.use(express.json()); // To parse JSON request bodies

// Helper to adapt serverless function signature to Express
const adaptHandler = (handler) => async (req, res) => {
  await handler(req, res);
};

// Define API routes
app.post('/api/hints', adaptHandler(hintsHandler));
app.post('/api/explain', adaptHandler(explainHandler));
app.post('/api/bugs', adaptHandler(bugsHandler));
app.post('/api/complexity', adaptHandler(complexityHandler));
app.post('/api/testcases', adaptHandler(testcasesHandler));

app.listen(port, () => {
  console.log(`Backend API server listening at http://localhost:${port}`);
});