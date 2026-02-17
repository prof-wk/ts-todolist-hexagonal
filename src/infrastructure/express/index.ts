import express, {Express} from "express";
import bodyParser from "body-parser";
import path from "path";
import {AboutController} from "./controllers/AboutController";
import {GetTodoListController} from "./controllers/GetTodoListController";
import {UpdateTodoListController} from "./controllers/UpdateTodoListController";
import {GetDefaultTodoListController} from "./controllers/GetDefaultTodoListController";
import {UpdateDefaultTodoListController} from "./controllers/UpdateDefaultTodoListController";
import {getTodoListService} from "../di/services";

export const initializeApp = (port: number | string = 12345): Express => {
  const app = express();

  // apply middlewares
  app.use(bodyParser.urlencoded({extended: true}));
  app.set("views", path.join(__dirname, "..", "ejs", "views"));
  app.set("view engine", "ejs");
  app.use(express.static("public"));

  // register routes
  app.get("/about", new AboutController().handle);

  const todoListService = getTodoListService();

  app.route("/")
    .get(new GetDefaultTodoListController(todoListService).handle)
    .post(new UpdateDefaultTodoListController(todoListService).handle);

  app.route("/:listName")
    .get(new GetTodoListController(todoListService).handle)
    .post(new UpdateTodoListController(todoListService).handle);

  // start server
  app.listen(port, () => console.log(`⚡️[server]: Server is running at http://localhost:${port}`));

  return app;
};
