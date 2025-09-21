
const nodemailer = require("nodemailer");

const sendContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
    rejectUnauthorized: false, 
    },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      subject: `Nuevo mensaje: ${subject}`,
      text: `
      Nombre: ${name}
      Email: ${email}
      Mensaje:
      ${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log("Correo enviado correctamente");
    res.json({ success: true });
  } catch (err) {
    console.error("Error enviando correo:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
};
module.exports = { sendContact };
