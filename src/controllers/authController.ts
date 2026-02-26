import { Request, Response } from "express";
import { seedUsers } from "../data/seedUsers";

export function getLoginPage(req: Request, res: Response) {
  const q = req.query.q;
  const error =
    q === "invalid"
      ? "Invalid credentials"
      : q === "need-login"
      ? "Please login first"
      : null;

  res.render("index", { error });
}

export function postLogin(req: Request, res: Response) {
  const username = (req.body.username ?? "").toString().trim();
  const password = (req.body.password ?? "").toString().trim();

  const user = seedUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return res.redirect("/?q=invalid");

  req.session.userId = user.id;
  req.session.username = user.username;

  res.redirect("/todos");
}

export function postLogout(req: Request, res: Response) {
  req.session.destroy(() => res.redirect("/"));
}