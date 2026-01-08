import { purchaseCartService } from "../services/carts.service.js";

export const purchaseCart = async (req, res) => {
  const cart = req.cart; // viene del middleware o service previo
  const userEmail = req.user.email;

  const result = await purchaseCartService(cart, userEmail);

  res.json(result);
};
