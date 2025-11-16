const nodemailer = require("nodemailer");

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "shreesava08@gmail.com", // Gmail
        pass: process.env.EMAIL_PASS || "bsxa yrva nwux jjgv",     // App password
      },
    });
  }

  async sendFeedback({ name, email, phone, feedback }) {
    const mailOptions = {
      from: `"${name}" <${email}>`, // User's email as sender
      to: "shreesava08@gmail.com",   // Your email
      subject: `New Feedback from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${feedback}`,
    };

    return await this.transporter.sendMail(mailOptions);
  }
}

module.exports = EmailService;
