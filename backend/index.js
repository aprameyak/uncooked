require('dotenv').config();
const express = require('express');
const cors = require('cors');
const coachRoutes = require('./routes/coach');

const app = express();
app.use(cors());
app.use(express.json());
app.use(coachRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Uncook backend listening on port ${PORT}`);
});
