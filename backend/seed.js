require('dotenv').config();
const mongoose = require('mongoose');
const Professional = require('./models/Professional');
const connectDB = require('./DB/connection');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing documents (optional, for clean slate)
    await Professional.deleteMany({});

    // Insert sample data
    await Professional.create({
      professionalName: "Minenhle Hlongwane",
      base64Image: "iVBORw0KGgoAAAANSUhEUg...", // replace with real base64 string
      nameLink: {
        firstName: "Minenhle",
        url: "https://portfolio.example.com"
      },
      primaryDescription: "Web and software developer with 1 year of hands-on experience.",
      workDescription1: "Proficient in Python, C#, JavaScript, HTML/CSS, SQL.",
      workDescription2: "Experienced in building dynamic websites and applications.",
      linkTitleText: "Connect with me:",
      linkedInLink: {
        text: "LinkedIn Profile",
        link: "https://linkedin.com/in/minenhle"
      },
      githubLink: {
        text: "GitHub Repos",
        link: "https://github.com/minnie-star"
      }
    });

    console.log("✅ Seed data inserted successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err.message);
    process.exit(1);
  }
};

seedData();
