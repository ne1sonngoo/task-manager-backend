const express = require('express');
const logger = require('./middleware/logger');
const app = express();
app.use(express.json());
app.use(logger);

const userRoutes = require('./routes/users');
const taskRoutes = require('./routes/tasks');

app.use('/users', userRoutes);
app.use('/tasks', taskRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
