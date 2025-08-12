import type { Todo } from "../../../../types"
import { FiX } from "react-icons/fi";
import { toggleTodo, deleteTodo } from "../../../../store/todoSlice";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../../../store/store";

export type TodoItemProps = {
    todo: Todo;
}
export const TodoItem = (props: TodoItemProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const { todo } = props

    const handleDelete = (todoId: number) => {
        dispatch(deleteTodo(todoId));
    }
    const handleToggle = (todoId: number) => {
        dispatch(toggleTodo(todoId));
    }

    return <li
        className="flex justify-between items-center bg-white p-3 rounded shadow mb-2"
    >
        <span
            onClick={() => handleToggle(todo.id)}
            className={`flex-1 cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""
                }`}
        >
            {todo.text}
        </span>
        <button
            onClick={() => handleDelete(todo.id)}
            className="text-red-500 hover:text-red-700"
        >
            <FiX />
        </button>
    </li>
}