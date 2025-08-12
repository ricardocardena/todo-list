import type { MouseEvent } from "react";
import type { Todo } from "../../../../types"
import { FiX } from "react-icons/fi";

export type TodoItemProps = {
    todo: Todo;
    onDelete: (event: MouseEvent<HTMLButtonElement>, todoId: number) => void;
    onToggle: (event: MouseEvent<HTMLSpanElement>, todoId: number) => void;
}
export const TodoItem = (props: TodoItemProps) => {
    const { todo, onDelete, onToggle } = props
    return <li
        className="flex justify-between items-center bg-white p-3 rounded shadow mb-2"
    >
        <span
            onClick={(e) => onToggle(e, todo.id)}
            className={`flex-1 cursor-pointer ${todo.completed ? "line-through text-gray-400" : ""
                }`}
        >
            {todo.text}
        </span>
        <button
            onClick={(e) => onDelete(e, todo.id)}
            className="text-red-500 hover:text-red-700"
        >
            <FiX />
        </button>
    </li>
}