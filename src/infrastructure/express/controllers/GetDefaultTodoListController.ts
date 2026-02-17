import {Request, Response} from "express";
import {TodoListService} from "../../../core/ports/driving/TodoListService";
import {getDate} from "../../util/date";

export class GetDefaultTodoListController {
  constructor(
    private readonly todoListService: TodoListService,
  ) {}

  handle = async (req: Request, res: Response) => {
    try {
      const todoList = await this.todoListService.getDefaultList();

      res.render("list", {
        kindOfDay: getDate(),
        todoList,
      });
    } catch (e) {
      res.status(404).render("404");
    }
  };
}
