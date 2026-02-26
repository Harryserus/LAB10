import fs from "fs";
import path from "path";

export type Todo = { id: number; name: string };

const filePath = path.join(__dirname, "todos.json");

function readTodos(): Todo[] {
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? (data as Todo[]) : [];
  } catch {
    return [];
  }
}

function writeTodos(todos: Todo[]) {
  fs.writeFileSync(filePath, JSON.stringify(todos, null, 2), "utf-8");
}

export function getTodos(): Todo[] {
  return readTodos();
}

export function addTodo(name: string) {
  const todos = readTodos();
  const maxId = todos.reduce((m, t) => Math.max(m, t.id), 0);
  todos.push({ id: maxId + 1, name });
  writeTodos(todos);
}

export function deleteTodo(id: number) {
  const todos = readTodos().filter((t) => t.id !== id);
  writeTodos(todos);
}