
require('dotenv').config();
const cors = require('cors');
const express = require('express');
const path = require('path');
const connectDB = require('./Components/config/dbConnect');
const userRouter = require('./Components/router/userRouter');

connectDB();

const app = express();

const buildPath = path.join(__dirname, '../client/build');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', userRouter);

app.use(express.static(buildPath));

app.get('/{*splat}', (request, response) => {
    response.sendFile(path.join(buildPath, 'index.html'));
});

app.listen(8000, error => {
    if (error) {
        console.error('Error starting server:', error);
        process.exit(1);
    }

    console.log('Server running on port 8000');
});
