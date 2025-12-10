import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { TodoProps } from "@/type";

export const useTodoStore = create<TodoProps>()(
  persist((set) => ({
    todos: [],
    addTodo: (title, desc) => set((state) => ({ todos: [...state.todos, { id: Date.now().toString(), title, completed: false, desc, createdAt: new Date() }] })),
    removeTodo: (id) => set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
    toggleTodo: (id) => set((state) => ({ todos: state.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo) })),
    updateTodo: (id, title, desc) => set((state) => ({ todos: state.todos.map((todo) => todo.id === id ? { ...todo, title, desc, updatedAt: new Date() } : todo) })),
    clearCompleted: () => set((state) => ({ todos: state.todos.filter((todo) => !todo.completed) })),
  }), {
    name: "zustand-todos",
  })
)