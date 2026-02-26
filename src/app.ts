import express from "express";
import path from "path";
import session from "express-session";

import { requireLogin } from "./middleware/requireLogin";
import { getLoginPage, postLogin, postLogout } from "./controllers/authController";
import { getTodosPage, postAddTodo, postDeleteTodo } from "./controllers/todoController";

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use(express.static(path.join(__dirname, "../public")));

app.use(
  session({
    secret: "replace-with-a-strong-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 },
  })
);

// ---- Thin routes: only call controller functions ----
app.get("/", getLoginPage);
app.post("/login", postLogin);

app.get("/todos", requireLogin, getTodosPage);
app.post("/add", requireLogin, postAddTodo);
app.post("/delete", requireLogin, postDeleteTodo);

app.post("/logout", requireLogin, postLogout);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});