import { Provider } from "react-redux"
import { store } from "../../store/store"
import { TodoWithRedux } from "./TodoWithRedux"

export const TodoWithReduxPage = () => {
    return <Provider store={store}>
        <TodoWithRedux />
    </Provider>
}