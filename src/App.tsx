import { Route, Routes } from "react-router-dom";
import { SimpleTodo } from "./pages/simple-todo/SimpleTodo";
import MainLayout from "./components/layouts/MainLayout";
import { TodoWithContextPage } from "./pages/todo-context/TodoWithContextPage";
import { TodoWithReduxPage } from "./pages/todo-redux/TodoWithReduxPage";


const App = () => {

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<SimpleTodo />} />
        <Route path="/todo-context" element={<TodoWithContextPage />} />
        <Route path="/todo-redux" element={<TodoWithReduxPage />} />
      </Route>
    </Routes>
  );
}

export default App;