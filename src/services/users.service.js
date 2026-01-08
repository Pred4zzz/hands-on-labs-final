import UsersRepository from "../repositories/users.repository.js";

const usersRepository = new UsersRepository();

export const getUserCurrent = async (userId) => {
  return await usersRepository.getUserById(userId);
};

export const updatePassword = async (userId, newPassword) => {
  return await usersRepository.updateUser(userId, {
    password: newPassword,
  });
};
