import { Request, Response } from "express";
import User from "../models/userModel";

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
    await User.create(req.body);
    res.redirect("/users");
  } catch (error) {
    res.status(400).send(error);
  }
};

// Read all
export const getAllUsers = async (req: Request, res: Response) => {
  const users = await User.find();
  res.render("listUser", { users });
};

// Edit form
export const editUserForm = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  res.render("editUser", { user });
};

// Update
export const updateUser = async (req: Request, res: Response) => {
  await User.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/users");
};

// Delete
export const deleteUser = async (req: Request, res: Response) => {
  await User.findByIdAndDelete(req.params.id);
  res.redirect("/users");
};
