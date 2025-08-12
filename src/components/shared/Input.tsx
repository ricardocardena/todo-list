export type InputProps = {
    value: string;
    placeHolder?: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>, value: string) => void;
    onKeyDown?: () => void;
}
export const Input = (props: InputProps) => {
    const { value, placeHolder, onChange, onKeyDown } = props;

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") onKeyDown?.();
    }

    return <input
        type="text"
        value={value}
        onChange={(e) => onChange(e, e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeHolder}
        className="flex-1 border rounded px-3 py-2"
    />
}