import UserDTO from "../dto/UserDTO.js";
import { getUserCurrent } from "../services/users.service.js";

export const currentUser = async (req, res) => {
  const user = await getUserCurrent(req.user.id);
  const userDTO = new UserDTO(user);
  res.json(userDTO);
};
req.user = {
  id,
  email,
  role
}
