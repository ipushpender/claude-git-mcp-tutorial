import { User } from "../types/user";

export let users: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Carol Davis", email: "carol@example.com" },
];

export let nextId = 4;

export function incrementNextId(): number {
  return nextId++;
}
