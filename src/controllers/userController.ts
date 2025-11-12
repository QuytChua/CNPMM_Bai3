import { Request, Response } from "express";
import { userService } from "../services/userService";

// Home page
export const showHomePage = (req: Request, res: Response) => {
  res.render("index");
};

// Show add user form
export const showAddUserForm = (req: Request, res: Response) => {
  res.render("addUser");
};

// Create
export const createUser = async (req: Request, res: Response) => {
  try {
    // Validate dữ liệu
    const validation = userService.validateUserData(req.body);
    if (!validation.isValid) {
      return res.status(400).render("addUser", {
        errors: validation.errors,
        user: req.body,
      });
    }

    // Kiểm tra email đã tồn tại
    const emailExists = await userService.isEmailExists(req.body.email);
    if (emailExists) {
      return res.status(400).render("addUser", {
        errors: ["Email đã tồn tại"],
        user: req.body,
      });
    }

    await userService.createUser(req.body);
    res.redirect("/users");
  } catch (error) {
    console.error("Create user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    res.status(500).render("addUser", {
      errors: [errorMessage],
      user: req.body,
    });
  }
};

// Read all
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.render("listUser", { users });
  } catch (error) {
    console.error("Get users error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    res.status(500).render("listUser", {
      users: [],
      error: errorMessage,
    });
  }
};

// Edit form
export const editUserForm = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.render("editUser", { user });
  } catch (error) {
    console.error("Get user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Không tìm thấy user";
    res.status(404).render("editUser", {
      user: null,
      error: errorMessage,
    });
  }
};

// Update
export const updateUser = async (req: Request, res: Response) => {
  try {
    // Validate dữ liệu
    const validation = userService.validateUserData(req.body);
    if (!validation.isValid) {
      const user = await userService.getUserById(req.params.id);
      return res.status(400).render("editUser", {
        errors: validation.errors,
        user: { ...user?.toObject(), ...req.body },
      });
    }

    // Kiểm tra email đã tồn tại (ngoại trừ user hiện tại)
    const emailExists = await userService.isEmailExists(
      req.body.email,
      req.params.id
    );
    if (emailExists) {
      const user = await userService.getUserById(req.params.id);
      return res.status(400).render("editUser", {
        errors: ["Email đã tồn tại"],
        user: { ...user?.toObject(), ...req.body },
      });
    }

    await userService.updateUser(req.params.id, req.body);
    res.redirect("/users");
  } catch (error) {
    console.error("Update user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    try {
      const user = await userService.getUserById(req.params.id);
      res.status(500).render("editUser", {
        errors: [errorMessage],
        user: { ...user?.toObject(), ...req.body },
      });
    } catch {
      res.redirect("/users");
    }
  }
};

// Delete
export const deleteUser = async (req: Request, res: Response) => {
  try {
    await userService.deleteUser(req.params.id);
    res.redirect("/users");
  } catch (error) {
    console.error("Delete user error:", error);
    // Redirect về danh sách với thông báo lỗi (có thể implement flash messages)
    res.redirect("/users");
  }
};
