router.get('/test', async (req, res) => {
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

    await transporter.verify();
    res.send("✅ SMTP connection successful");
  } catch (error) {
    console.error("❌ SMTP test failed:", error);
    res.status(500).send(error.message);
  }
});
