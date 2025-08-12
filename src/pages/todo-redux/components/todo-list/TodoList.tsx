import type { Todo } from "../../../../types"
import { TodoItem } from "./TodoItem"

type TodoListPops = {
    todos: Todo[];
}

export const TodoList = (props: TodoListPops) => {
    const { todos } = props
    return <ul className="mt-6 w-full max-w-md">
        {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} />
        ))}
    </ul>
}