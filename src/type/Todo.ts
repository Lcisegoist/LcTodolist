export interface TodoItem {
  id?: string;
  title: string;
  completed?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  desc: string;
}

export interface TodoProps {
  todos: TodoItem[];
  addTodo: (title: string, desc: string) => void;
  removeTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, title: string, desc: string) => void;
  clearCompleted: () => void;
}