import { Request, Response } from "express";
import { getTodos, addTodo, deleteTodo } from "../data/todoStore";

export function getTodosPage(req: Request, res: Response) {
  res.render("list", {
    listTitle: "Today",
    items: getTodos(),
    username: req.session.username,
  });
}

export function postAddTodo(req: Request, res: Response) {
  const name = (req.body.newItem ?? "").toString().trim();
  if (name) addTodo(name);
  res.redirect("/todos");
}

export function postDeleteTodo(req: Request, res: Response) {
  const id = Number(req.body.checkbox);
  if (!Number.isNaN(id)) deleteTodo(id);
  res.redirect("/todos");
}