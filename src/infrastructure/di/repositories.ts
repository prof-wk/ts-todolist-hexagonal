import {TodoListRepository} from "../../core/ports/driven/TodoListRepository";
import {MongooseTodoListRepository} from "../mongoose/repositories/MongooseTodoListRepository";

export const getTodoListRepository = (): TodoListRepository => {
  return new MongooseTodoListRepository();
};
