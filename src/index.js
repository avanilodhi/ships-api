require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');

const shipsRouter = require('./routes/ships');
const authRouter = require('./routes/auth');
// const { errorHandler } = require('./middleware/errorHandler');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// routes
app.use('/auth', authRouter);
app.use('/ships', shipsRouter);

// simple root
app.get('/', (req, res) => res.json({ ok: true, message: 'Ships API up' }));

// error handler (after routes)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
