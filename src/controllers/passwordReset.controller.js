import {
  requestPasswordReset,
  resetPassword,
} from "../services/passwordReset.service.js";

export const requestReset = async (req, res) => {
  await requestPasswordReset(req.body.email);
  res.json({ message: "Si el email existe, se envió el enlace" });
};

export const confirmReset = async (req, res) => {
  try {
    await resetPassword(req.query.token, req.body.newPassword);
    res.json({ message: "Contraseña actualizada correctamente" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
