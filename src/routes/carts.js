router.post(
  "/:cid/product/:pid",
  passport.authenticate("current", { session: false }),
  authorizeRoles(["user"]),
  addProductToCart
);
router.post(
  "/:cid/purchase",
  passport.authenticate("current", { session: false }),
  authorizeRoles(["user"]),
  purchaseCart
);
