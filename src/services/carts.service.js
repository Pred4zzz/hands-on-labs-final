import ProductsRepository from "../repositories/products.repository.js";
import TicketsRepository from "../repositories/tickets.repository.js";

const productsRepository = new ProductsRepository();
const ticketsRepository = new TicketsRepository();

export const purchaseCartService = async (cart, userEmail) => {
  let totalAmount = 0;
  const purchasedProducts = [];
  const rejectedProducts = [];

  for (const item of cart.products) {
    const product = await productsRepository.getProductById(item.product._id);

    if (product.stock >= item.quantity) {
      product.stock -= item.quantity;
      totalAmount += product.price * item.quantity;

      await productsRepository.updateProductStock(
        product._id,
        product.stock
      );

      purchasedProducts.push(item);
    } else {
      rejectedProducts.push(item);
    }
  }

  if (purchasedProducts.length === 0) {
    return { status: "failed", rejectedProducts };
  }

  const ticket = await ticketsRepository.createTicket({
    code: Date.now().toString(),
    amount: totalAmount,
    purchaser: userEmail,
    products: purchasedProducts,
  });

  return {
    status: "success",
    ticket,
    rejectedProducts,
  };
};
