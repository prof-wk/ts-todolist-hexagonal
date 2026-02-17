import {TodoList} from "../../domain/TodoList";

export interface TodoListService {
  getDefaultList(): Promise<TodoList | null>;
  getOrCreateList(listName: string): Promise<TodoList>;
  addOrRemoveTodo(listName: string, todoId?: string, todoText?: string): Promise<void>;
  addOrRemoveTodoOnDefaultList(todoId?: string, todoText?: string): Promise<void>;
}
