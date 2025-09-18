const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
 auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


const sendConfirmationMail =async(name, email, message) =>{
  return transporter.sendMail({
    from: `"Deepak Singh" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "We Received Your Message",
    html: ` <h3>Hello ${name},</h3>
      <p>Thank you for contacting us.</p>
      <p>We will get back to you shortly!</p>
      <br>
      <p>My Website</p>
    `,
  });
};

module.exports ={sendConfirmationMail};
