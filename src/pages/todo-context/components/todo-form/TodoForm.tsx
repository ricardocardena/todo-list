import { Button, Input, type InputProps } from "../../../../components/shared"

export type TodoForm = {
    inputValue?: string;
    onChange: InputProps["onChange"];
    onSubmit: () => void;
}

export const TodoForm = (props: TodoForm) => {
    const { inputValue = "", onChange, onSubmit } = props
    return <div className="flex gap-2 w-full max-w-md">
        <Input
            value={inputValue}
            onChange={onChange}
            onKeyDown={onSubmit}
            placeHolder="Add a new todo..."
        />
        <Button label="Add" onClick={onSubmit} />
    </div>
}