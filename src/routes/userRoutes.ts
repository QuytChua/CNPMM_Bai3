import express from "express";
import {
  createUser,
  getAllUsers,
  editUserForm,
  updateUser,
  deleteUser,
  showAddUserForm,
  showHomePage,
} from "../controllers/userController";

const router = express.Router();

// Trang chủ
router.get("/", showHomePage);

// Hiển thị form thêm user
router.get("/add", showAddUserForm);
router.post("/add", createUser);

// CRUD operations
router.get("/users", getAllUsers);
router.get("/users/edit/:id", editUserForm);
router.post("/users/edit/:id", updateUser);
router.get("/users/delete/:id", deleteUser);

export default router;
