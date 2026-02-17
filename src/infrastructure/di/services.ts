import {TodoListService} from "../../core/ports/driving/TodoListService";
import {TodoListServiceImpl} from "../../core/services/TodoListServiceImpl";
import {getTodoListRepository} from "./repositories";

export const getTodoListService = (): TodoListService => {
  return new TodoListServiceImpl(getTodoListRepository());
};
