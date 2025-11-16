const express = require("express");
const cors = require("cors");
require("dotenv").config();
const EmailService = require("./EmailService");

const app = express();
const emailService = new EmailService();

app.use(cors());
app.use(express.json());

app.post("/send-feedback", async (req, res) => {
  const { name, email, phone, feedback } = req.body;

  if (!name || !email || !feedback) {
    return res.status(400).json({ success: false, message: "Please fill in all required fields." });
  }

  try {
    await emailService.sendFeedback({ name, email, phone, feedback });
    res.json({ success: true, message: "Feedback sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error sending feedback." });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
