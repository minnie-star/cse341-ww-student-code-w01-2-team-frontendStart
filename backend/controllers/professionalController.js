const Professional = require('../models/Professional');

const getProfessionalData = async (req, res) => {
  try {
    const data = await Professional.findOne(); // fetch first record
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch professional data" });
  }
};

module.exports = { getProfessionalData };
