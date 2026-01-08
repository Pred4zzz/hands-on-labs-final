import ProductModel from "../models/Product.js";

export default class ProductsDAO {
  async getById(id) {
    return await ProductModel.findById(id);
  }

  async updateStock(id, newStock) {
    return await ProductModel.findByIdAndUpdate(
      id,
      { stock: newStock },
      { new: true }
    );
  }
}
