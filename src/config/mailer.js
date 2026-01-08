import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendResetEmail = async (email, token) => {
  const resetLink = `http://localhost:8080/reset-password?token=${token}`;

  const info = await transporter.sendMail({
    from: "Ecommerce <no-reply@ecommerce.com>",
    to: email,
    subject: "Restablecer contraseña",
    html: `
      <p>Haz clic en el siguiente enlace para restablecer tu contraseña:</p>
      <a href="${resetLink}">Restablecer contraseña</a>
      <p>Este enlace expira en 1 hora.</p>
    `,
  });

  console.log("📩 Email de prueba:", nodemailer.getTestMessageUrl(info));
};
