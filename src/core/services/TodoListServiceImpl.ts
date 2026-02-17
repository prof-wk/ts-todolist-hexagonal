import {TodoList} from "../domain/TodoList";
import {TodoListService} from "../ports/driving/TodoListService";
import {TodoListRepository} from "../ports/driven/TodoListRepository";

export class TodoListServiceImpl implements TodoListService {
  static DEFAULT_LIST_NAME: string = "default";

  constructor(
    private readonly repository: TodoListRepository,
  ) {}

  async getDefaultList(): Promise<TodoList> {
    const todoList = await this.repository.findByName(TodoListServiceImpl.DEFAULT_LIST_NAME);
    if (!todoList) {
      throw new Error("Didn't find any list with name index");
    }
    return todoList;
  }

  async getOrCreateList(listName: string): Promise<TodoList> {
    listName = listName.toLowerCase();
    let todoList = await this.repository.findByName(listName);
    if (!todoList) {
      todoList = await this.repository.create(listName);
    }
    return todoList;
  }

  async addOrRemoveTodo(listName: string, todoId?: string, todoText?: string): Promise<void> {
    listName = listName.toLowerCase();
    if (todoText) {
      return this.repository.addTodo(listName, todoText);
    }
    if (todoId) {
      return this.repository.removeTodo(listName, todoId);
    }
  }

  async addOrRemoveTodoOnDefaultList(todoId?: string, todoText?: string): Promise<void> {
    return this.addOrRemoveTodo(TodoListServiceImpl.DEFAULT_LIST_NAME, todoId, todoText);
  }
}
