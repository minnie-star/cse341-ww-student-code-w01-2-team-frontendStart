const express = require('express');
const cors = require('cors');
const connectDB = require('./DB/Connection');
const professionalRoutes = require('./routes/professional');

const app = express();
const PORT = 8080;

connectDB();

app.use(cors());
// REST endpoint
// app.get('/professional', async (req, res) => {
//   try {
//     const data = await Professional.findOne(); // fetch first record
//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch professional data" });
//   }
// });

// Routes
app.use('/professional', professionalRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/professional`);
});
