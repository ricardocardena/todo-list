import { useState } from "react";
import type { Todo } from "../../types";
import { TodoList } from "./components/todo-list/TodoList";
import type { TodoItemProps } from "./components/todo-list/TodoItem";
import { TodoForm } from "./components/todo-form/TodoForm";
import { validateTask } from "../../utils/validateTaks";

export const SimpleTodo = () => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [inputValue, setInputValue] = useState("");

    const handleOnSubmit = () => {
        const isTaskValid = validateTask(inputValue, todos);

        if (!isTaskValid) return;

        setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
        setInputValue("");
    };

    const handleOnChange: TodoForm["onChange"] = (_, value) => {
        setInputValue(value)
    }

    const handleToggle: TodoItemProps["onToggle"] = (_, id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const handleDelete: TodoItemProps["onDelete"] = (_, id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
        <h1 className="text-3xl font-bold mb-4">Todo List - State</h1>

        <TodoForm
            inputValue={inputValue}
            onChange={handleOnChange}
            onSubmit={handleOnSubmit}
        />

        <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
        />
    </div>
}