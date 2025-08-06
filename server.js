const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

// Bug 17: CORS not properly configured
app.use(cors);
// Bug 18: Body parser middleware not properly configured
app.use(bodyParser);

// Bug 19: MongoDB connection without error handling
mongoose.connect('mongodb://localhost:27017/taskmanager');

// Bug 20: Routes imported but file doesn't exist yet
const taskRoutes = require('./server/routes/taskRoutes');
app.use('/api/tasks', taskRoutes);

// Bug 21: Port hardcoded, should use environment variable
const PORT = 5000;

// Bug 22: Server start without error handling
app.listen(PORT);
console.log(`Server running on port ${PORT}`);