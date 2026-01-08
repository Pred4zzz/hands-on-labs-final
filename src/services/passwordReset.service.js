import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import UsersRepository from "../repositories/users.repository.js";
import PasswordResetDAO from "../dao/passwordReset.dao.js";
import { sendResetEmail } from "../config/mailer.js";

const usersRepository = new UsersRepository();
const passwordResetDAO = new PasswordResetDAO();

export const requestPasswordReset = async (email) => {
  const user = await usersRepository.getUserByEmail(email);
  if (!user) return;

  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  await passwordResetDAO.create({
    userId: user._id,
    token,
    expiresAt: new Date(Date.now() + 3600000),
  });

  await sendResetEmail(user.email, token);
};

export const resetPassword = async (token, newPassword) => {
  const resetRecord = await passwordResetDAO.findByToken(token);
  if (!resetRecord) throw new Error("Token inválido o expirado");

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await usersRepository.getUserById(decoded.userId);

  const samePassword = await bcrypt.compare(newPassword, user.password);
  if (samePassword) {
    throw new Error("La nueva contraseña no puede ser igual a la anterior");
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  await usersRepository.updateUser(user._id, { password: hashedPassword });

  await passwordResetDAO.deleteById(resetRecord._id);
};
