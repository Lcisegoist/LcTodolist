import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { type TodoItem } from "@/type";

interface TodosState {
  todos: TodoItem[];
  state: "idle" | "loading" | "success" | "error";
  error: string | null;
}

const initialState: TodosState = {
  todos: [],
  state: "idle",
  error: null,
};

export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const todos = localStorage.getItem("redux-todos");
  if (todos) {
    const newtodos = JSON.parse(todos, (key, value) =>
      key === "createdAt" || key === "updatedAt" ? new Date(value) : value
    );
    return newtodos;
  }
  return [];
});

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<TodoItem>) => {
      const newTodo: TodoItem = {
        id: Date.now().toString(),
        title: action.payload.title,
        completed: false,
        createdAt: new Date(),
        desc: action.payload.desc,
      };
      state.todos.push(newTodo);
      localStorage.setItem("redux-todos", JSON.stringify(state.todos));
    },
    removeTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      localStorage.setItem("redux-todos", JSON.stringify(state.todos));
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem("redux-todos", JSON.stringify(state.todos));
      }
    },
    updateTodo: (state, action: PayloadAction<TodoItem>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
        todo.desc = action.payload.desc;
        todo.updatedAt = new Date();
        localStorage.setItem("redux-todos", JSON.stringify(state.todos));
      }
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter(item => !item.completed)
      localStorage.setItem("redux-todos", JSON.stringify(state.todos));
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTodos.pending, (state) => {
      state.state = "loading";
    });
    builder.addCase(fetchTodos.fulfilled, (state, action) => {
      state.todos = action.payload;
      state.state = "success";
    });
    builder.addCase(fetchTodos.rejected, (state, action) => {
      state.state = "error";
      state.error = action.error.message || "获取todolist失败";
    });
  },
});

export default todoSlice.reducer;
export const { addTodo, removeTodo, toggleTodo, updateTodo, clearCompleted } =
  todoSlice.actions;
