import UsersDAO from "../dao/users.dao.js";

export default class UsersRepository {
  constructor() {
    this.dao = new UsersDAO();
  }

  getUserById(id) {
    return this.dao.getById(id);
  }

  getUserByEmail(email) {
    return this.dao.getByEmail(email);
  }

  createUser(userData) {
    return this.dao.create(userData);
  }

  updateUser(id, data) {
    return this.dao.update(id, data);
  }
}
