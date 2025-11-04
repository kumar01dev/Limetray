import { createContext } from "react";
import type  { TodoContextType } from "./TodoContext.tsx";


export const TodoContext = createContext<TodoContextType | undefined>(undefined);