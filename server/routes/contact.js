import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

router.post('/', async (req,res)=>{
  const { name, email, message } = req.body;
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT || 587),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    const mailOptions = {
      from: email,
      to: process.env.ADMIN_EMAIL,
      subject: `Portfolio Contact from ${name}`,
      text: message,
      html: `<p><strong>${name} (${email})</strong></p><p>${message}</p>`
    };
    const info = await transporter.sendMail(mailOptions);
    res.json({ success: true, info });
  } catch(err){
    console.error(err);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

export default router;
