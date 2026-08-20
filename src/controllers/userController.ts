import { Request, Response } from "express";
import { users, incrementNextId } from "../data/users";

export function getAllUsers(req: Request, res: Response): void {
  res.json(users);
}

export function getUserById(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json(user);
}

export function createUser(req: Request, res: Response): void {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400).json({ error: "name and email are required" });
    return;
  }

  const newUser = { id: incrementNextId(), name, email };
  users.push(newUser);
  res.status(201).json(newUser);
}

export function updateUser(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  const { name, email } = req.body;
  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;

  res.json(user);
}

export function deleteUser(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  users.splice(index, 1);
  res.status(204).send();
}
