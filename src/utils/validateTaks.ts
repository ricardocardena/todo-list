import { toast } from "react-toastify";
import type { Todo } from "../types";

export const validateTask = (value: string, todos?: Todo[]) => {
  if (!value.trim()) return false;
  const inList = todos?.find((todo) => todo.text === value);
  if (inList) {
    toast.error("Task already on list", {
      position: "top-right",
      autoClose: 5000,
      theme: "light",
    });
    return false;
  }
  return true;
};
