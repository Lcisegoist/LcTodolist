import React, { useState } from "react";
import { type TodoItem, type TodoProps } from "@/type";
import { TodoContext } from "./UseContext";

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const addTodo = (title: string, desc: string) => {
    const newTodo: TodoItem = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date(),
      desc,
    };
    setTodos([...todos, newTodo]);
  };
  const removeTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  const updateTodo = (id: string, title: string, desc: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title, desc, updatedAt: new Date() } : todo
      )
    );
  };
  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const value: TodoProps = {
    todos,
    addTodo,
    removeTodo,
    toggleTodo,
    updateTodo,
    clearCompleted,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
