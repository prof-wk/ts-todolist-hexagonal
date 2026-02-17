import {Request, Response} from "express";
import {TodoListService} from "../../../core/ports/driving/TodoListService";

export class UpdateTodoListController {
  constructor(
    private readonly todoListService: TodoListService,
  ) {}

  handle = async (req: Request, res: Response) => {
    try {
      const listName = req.params.listName as string;
      const {todoId = "", nextToDoListItem = ""} = req.body;
      await this.todoListService.addOrRemoveTodo(listName, todoId, nextToDoListItem);
      res.redirect(`/${listName}`);
    } catch (e) {
      res.status(404).render("404");
    }
  };
}
