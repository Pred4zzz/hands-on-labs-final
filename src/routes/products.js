import { Router } from "express";
import passport from "passport";
import Product from "../models/Product.js";
import { authorizeRoles } from "../middlewares/authorization.js";

const router = Router();

router.post(
  "/",
  passport.authenticate("current", { session: false }),
  authorizeRoles(["admin"]),
  createProduct
);

router.put(
  "/:pid",
  passport.authenticate("current", { session: false }),
  authorizeRoles(["admin"]),
  updateProduct
);

router.delete(
  "/:pid",
  passport.authenticate("current", { session: false }),
  authorizeRoles(["admin"]),
  deleteProduct
);

// Obtener productos - PUBLICO
router.get("/", async (req, res) => {
  res.send(await Product.find());
});

export default router;
