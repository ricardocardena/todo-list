import { useState } from "react";
import { TodoList } from "./components/todo-list/TodoList";
import { TodoForm } from "./components/todo-form/TodoForm";
import { useTodos } from "../../context/TodoContext";
import { validateTask } from "../../utils/validateTaks";

export const TodoWithContext = () => {
    const { todos, addTodo } = useTodos();
    const [inputValue, setInputValue] = useState("");

    const handleOnSubmit = () => {
        const isTaskValid = validateTask(inputValue, todos);

        if (!isTaskValid) return;
        addTodo(inputValue);
        setInputValue("");
    };

    const handleOnChange: TodoForm["onChange"] = (_, value) => {
        setInputValue(value)
    }

    return <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
        <h1 className="text-3xl font-bold mb-4">Todo List - Context</h1>

        <TodoForm
            inputValue={inputValue}
            onChange={handleOnChange}
            onSubmit={handleOnSubmit}
        />

        <TodoList todos={todos} />
    </div>
}