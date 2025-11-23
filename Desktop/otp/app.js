const express = require('express');
const session = require('express-session');
const connectDB = require('./src/config/db');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(
  session({
    secret: 'supersecretkey',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  })
);

// Body parser
app.use(express.json());

// Auth routes
const authRouters = require('./src/module/user/routes/routes');
app.use('/api/auth', authRouters);

// Database connect
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
