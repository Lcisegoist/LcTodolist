import { createContext } from "react";
import type { TodoProps } from "@/type";
import { useContext } from "react";
export const TodoContext = createContext<TodoProps | undefined>(undefined);

export const useTodoContext = () => {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error("useTodoContext must be used within a TodoProvider");
  }
  return context;
}