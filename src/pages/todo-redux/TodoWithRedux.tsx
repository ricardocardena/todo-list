import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { type RootState, type AppDispatch } from "../../store/store";
import { addTodo } from "../../store/todoSlice";
import { TodoForm } from "./components/todo-form/TodoForm";
import { TodoList } from "./components/todo-list/TodoList";
import { validateTask } from "../../utils/validateTaks";

export const TodoWithRedux = () => {
    const [inputValue, setInputValue] = useState("");
    const todos = useSelector((state: RootState) => state.todos.todos);
    const dispatch = useDispatch<AppDispatch>();

    const handleOnSubmit = () => {
        const isTaskValid = validateTask(inputValue, todos);

        if (!isTaskValid) return;
        dispatch(addTodo(inputValue));
        setInputValue("");
    };

    const handleOnChange: TodoForm["onChange"] = (_, value) => {
        setInputValue(value)
    }

    return <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
        <h1 className="text-3xl font-bold mb-4">Todo List - Redux</h1>

        <TodoForm
            inputValue={inputValue}
            onChange={handleOnChange}
            onSubmit={handleOnSubmit}
        />

        <TodoList todos={todos} />
    </div>
}