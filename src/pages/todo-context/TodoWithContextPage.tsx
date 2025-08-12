import { TodoProvider } from "../../context/TodoContext"
import { TodoWithContext } from "./TodoWithContext"

export const TodoWithContextPage = () => {
    return <TodoProvider>
        <TodoWithContext />
    </TodoProvider>
}