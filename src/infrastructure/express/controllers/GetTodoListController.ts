import {Request, Response} from "express";
import {TodoListService} from "../../../core/ports/driving/TodoListService";

export class GetTodoListController {
  constructor(
    private readonly todoListService: TodoListService,
  ) {}

  handle = async (req: Request, res: Response) => {
    try {
      const listName = req.params.listName as string;
      const todoList = await this.todoListService.getOrCreateList(listName);
      res.render("list", {
        kindOfDay: todoList.listName,
        todoList,
      });
    } catch (e) {
      res.status(404).render("404");
    }
  };
}
