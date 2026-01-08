import ProductsDAO from "../dao/products.dao.js";

export default class ProductsRepository {
  constructor() {
    this.dao = new ProductsDAO();
  }

  getProductById(id) {
    return this.dao.getById(id);
  }

  updateProductStock(id, stock) {
    return this.dao.updateStock(id, stock);
  }
}
