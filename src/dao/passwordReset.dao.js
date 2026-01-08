import PasswordResetModel from "../models/passwordReset.js";

export default class PasswordResetDAO {
  async create(data) {
    return await PasswordResetModel.create(data);
  }

  async findByToken(token) {
    return await PasswordResetModel.findOne({ token });
  }

  async deleteById(id) {
    return await PasswordResetModel.findByIdAndDelete(id);
  }
}
