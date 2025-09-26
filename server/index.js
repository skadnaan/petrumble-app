require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const path = require('path');
const routes = require('./routes');

const app = express();
app.use(cookieParser());
const PORT = 7000;

app.use(express.json());
app.use(
  cors({
    origin: [process.env.FRONTEND_LINK, 'http://localhost:3000'],
    credentials: true,
  })
);

// app.use(express.static(path.join(__dirname, '../client/build')));

// console.log(path.join(__dirname, '../client/build'))
// // Catch-all route to serve index.html for all non-API routes
// app.get('*', (req, res) => {
//   res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
// });

console.log('MongoDB URL:', process.env.DB_CONNECTION_STRING);

mongoose.connect(`${process.env.DB_CONNECTION_STRING}`);

app.use('/', routes);

app.listen(PORT, () => {
  console.log(`Server started on PORT ${PORT}`);
});
