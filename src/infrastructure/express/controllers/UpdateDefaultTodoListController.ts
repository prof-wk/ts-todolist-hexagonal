import {Request, Response} from "express";
import {TodoListService} from "../../../core/ports/driving/TodoListService";

export class UpdateDefaultTodoListController {
  constructor(
    private readonly todoListService: TodoListService,
  ) {}

  handle = async (req: Request, res: Response) => {
    try {
      const {todoId = "", nextToDoListItem = ""} = req.body;
      await this.todoListService.addOrRemoveTodoOnDefaultList(todoId, nextToDoListItem);
      res.redirect("/");
    } catch (e) {
      res.status(404).render("404");
    }
  };
}
