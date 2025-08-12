import type { Todo } from "../../../../types"
import { TodoItem, type TodoItemProps } from "./TodoItem"

type TodoListPops = {
    todos: Todo[];
    onDelete: TodoItemProps["onDelete"];
    onToggle: TodoItemProps["onToggle"]
}

export const TodoList = (props: TodoListPops) => {
    const { todos, onDelete, onToggle } = props
    return <ul className="mt-6 w-full max-w-md">
        {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggle={onToggle} />
        ))}
    </ul>
}